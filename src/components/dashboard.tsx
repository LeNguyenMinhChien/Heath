
"use client";

import { HeartPulse, Scale, Activity, Calculator, User } from "lucide-react";
import type { HealthMetric } from "@/lib/types";
import HealthMetricCard from "./health-metric-card";
import MetricChart from "./metric-chart";
import GoalTracker from "./goal-tracker";
import PersonalizedPrompt from "./personalized-prompt";
import { LogDataDialog } from "./log-data-dialog";
import { useAuth } from "@/contexts/auth-context";
import { useLanguage } from "@/contexts/language-context";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, orderBy, onSnapshot, Timestamp, doc } from "firebase/firestore";

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [metricsData, setMetricsData] = useState<Partial<Record<HealthMetric['id'], number | string>>>({});
  const [chartData, setChartData] = useState<any[]>([]);
  const [userInfo, setUserInfo] = useState<{height: number | null, gender: string | null}>({ height: null, gender: null });

  useEffect(() => {
    if (!user) return;

    const userDocRef = doc(db, "users", user.uid);
    const unsubUser = onSnapshot(userDocRef, (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setUserInfo({ height: data.height, gender: data.gender });
      }
    });

    return () => unsubUser();
  }, [user]);

  useEffect(() => {
    if (!user || userInfo.height === null) {
      setChartData([
        { date: t('days.mon'), heartRate: 0, bloodPressure: 0 },
        { date: t('days.tue'), heartRate: 0, bloodPressure: 0 },
        { date: t('days.wed'), heartRate: 0, bloodPressure: 0 },
        { date: t('days.thu'), heartRate: 0, bloodPressure: 0 },
        { date: t('days.fri'), heartRate: 0, bloodPressure: 0 },
        { date: t('days.sat'), heartRate: 0, bloodPressure: 0 },
        { date: t('days.sun'), heartRate: 0, bloodPressure: 0 },
      ]);
      return;
    };

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const q = query(
        collection(db, "health-metrics"),
        where("userId", "==", user.uid),
        where("createdAt", ">=", Timestamp.fromDate(sevenDaysAgo)),
        orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
        if (snapshot.empty) {
            setMetricsData({});
            return;
        }

        const docs = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        
        const latestData = docs[0];
        const latestMetrics: Partial<Record<HealthMetric['id'], number | string>> = {
            heartRate: latestData.heartRate,
            bloodPressure: latestData.bloodPressure,
            weight: latestData.weight,
        };
        
        if (userInfo.height && latestData.weight) {
            const heightInMeters = userInfo.height / 100;
            const bmi = latestData.weight / (heightInMeters * heightInMeters);
            latestMetrics.bmi = bmi.toFixed(1);
        } else {
            latestMetrics.bmi = '0';
        }

        setMetricsData(latestMetrics);

        const weeklyData = docs.map(data => {
            const date = (data.createdAt as Timestamp).toDate();
            const bloodPressureSystolic = data.bloodPressure ? parseInt(data.bloodPressure.split('/')[0], 10) : 0;
            return {
                date: date.toLocaleDateString(t('locale_code'), { weekday: 'short' }),
                heartRate: data.heartRate || 0,
                bloodPressure: bloodPressureSystolic,
            };
        });
        
        const aggregatedData = Array.from({ length: 7 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            return d.toLocaleDateString(t('locale_code'), { weekday: 'short' });
        }).reverse().map(day => {
            const dayData = weeklyData.filter(d => d.date === day);
            if (dayData.length > 0) {
              return {
                  date: day,
                  heartRate: Math.round(dayData.reduce((sum, d) => sum + (d.heartRate || 0), 0) / dayData.length),
                  bloodPressure: Math.round(dayData.reduce((sum, d) => sum + (d.bloodPressure || 0), 0) / dayData.length),
              };
            }
            return {
                date: day,
                heartRate: null,
                bloodPressure: null,
            };
        });
        
        setChartData(aggregatedData);
    });

    return () => unsubscribe();
  }, [user, userInfo.height, t]);
  
  let bmiCategory = "";
  let bmiValue = 0;
  if(typeof metricsData.bmi === 'string') {
    bmiValue = parseFloat(metricsData.bmi);
  } else if(typeof metricsData.bmi === 'number') {
    bmiValue = metricsData.bmi;
  }

  if (bmiValue > 0) {
    if (bmiValue < 18.5) {
      bmiCategory = `(${t('bmi.underweight')})`;
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      bmiCategory = `(${t('bmi.normal')})`;
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      bmiCategory = `(${t('bmi.overweight')})`;
    } else {
      bmiCategory = `(${t('bmi.obese')})`;
    }
  }


  const metrics: HealthMetric[] = [
    { id: 'heartRate', name: t('dashboard.metrics.heartRate'), value: metricsData.heartRate ?? 0, unit: t('units.bpm'), goal: 75, Icon: HeartPulse },
    { id: 'bloodPressure', name: t('dashboard.metrics.bloodPressure'), value: metricsData.bloodPressure ?? '0/0', unit: t('units.mmHg'), goal: '120/80', Icon: Activity },
    { id: 'weight', name: t('dashboard.metrics.weight'), value: metricsData.weight ?? 0, unit: t('units.kg'), goal: 65, Icon: Scale },
    { id: 'height', name: t('dashboard.metrics.height'), value: userInfo.height ?? 0, unit: t('units.cm'), goal: 175, Icon: User },
  ];

  const bmiMetric: HealthMetric = {
    id: 'bmi',
    name: t('dashboard.metrics.bmi'),
    value: `${metricsData.bmi ?? 0}`,
    unit: t('units.bmiUnit'),
    goal: '18.5-24.9',
    Icon: Calculator,
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-headline">
            {t('dashboard.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('dashboard.welcome')} {user?.displayName ?? t('dashboard.user')}! {t('dashboard.summary')}
          </p>
        </div>
        <LogDataDialog />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {metrics.map((metric) => (
          <HealthMetricCard key={metric.id} {...metric} />
        ))}
        <HealthMetricCard {...bmiMetric} description={bmiCategory}/>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MetricChart data={chartData} />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <GoalTracker 
            bmi={bmiValue} 
            currentWeight={typeof metricsData.weight === 'number' ? metricsData.weight : 0}
            height={userInfo.height}
          />
          <PersonalizedPrompt 
            bmi={bmiValue}
            gender={userInfo.gender}
            weight={typeof metricsData.weight === 'number' ? metricsData.weight : 0}
            height={userInfo.height}
          />
        </div>
      </div>
    </div>
  );
}
