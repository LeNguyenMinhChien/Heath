
"use client";

import { Bed, Footprints, GlassWater, Scale } from "lucide-react";
import type { HealthMetric } from "@/lib/types";
import HealthMetricCard from "./health-metric-card";
import MetricChart from "./metric-chart";
import GoalTracker from "./goal-tracker";
import MotivationalPrompt from "./motivational-prompt";
import { LogDataDialog } from "./log-data-dialog";
import { useAuth } from "@/contexts/auth-context";
import { useLanguage } from "@/contexts/language-context";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, orderBy, onSnapshot, limit } from "firebase/firestore";

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [metricsData, setMetricsData] = useState<Partial<Record<HealthMetric['id'], number>>>({});
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    // This query fetches the most recent document for the user to display in the metric cards.
    const latestMetricQuery = query(
      collection(db, "health-metrics"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc"),
      limit(1)
    );

    const unsubscribeMetrics = onSnapshot(latestMetricQuery, (snapshot) => {
      if (!snapshot.empty) {
        const latestData = snapshot.docs[0].data();
        setMetricsData({
            steps: latestData.steps,
            water: latestData.water,
            sleep: latestData.sleep,
            weight: latestData.weight,
        });
      } else {
        setMetricsData({});
      }
    });

    // This query fetches all documents from the last 7 days for the chart.
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const chartQuery = query(
        collection(db, "health-metrics"),
        where("userId", "==", user.uid),
        where("createdAt", ">=", sevenDaysAgo),
        orderBy("createdAt", "asc")
    );

    const unsubscribeChart = onSnapshot(chartQuery, (snapshot) => {
        const weeklyData = snapshot.docs.map(doc => {
            const data = doc.data();
            const date = (data.createdAt.toDate() as Date);
            return {
                date: date.toLocaleDateString(t('locale_code'), { weekday: 'short' }),
                steps: data.steps || 0,
                water: data.water || 0,
            };
        });
        
        const aggregatedData = Array.from({ length: 7 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            return d.toLocaleDateString(t('locale_code'), { weekday: 'short' });
        }).reverse().map(day => {
            const dayData = weeklyData.filter(d => d.date === day);
            const entryCount = dayData.length;
            if (entryCount > 0) {
              return {
                  date: day,
                  steps: Math.round(dayData.reduce((sum, d) => sum + d.steps, 0) / entryCount),
                  water: parseFloat(dayData.reduce((sum, d) => sum + d.water, 0).toFixed(1)),
              };
            }
            return {
                date: day,
                steps: null,
                water: null,
            };
        });
        
        if (aggregatedData.every(d => d.steps === null && d.water === null)) {
            setChartData([
                { date: t('days.mon'), steps: 0, water: 0 },
                { date: t('days.tue'), steps: 0, water: 0 },
                { date: t('days.wed'), steps: 0, water: 0 },
                { date: t('days.thu'), steps: 0, water: 0 },
                { date: t('days.fri'), steps: 0, water: 0 },
                { date: t('days.sat'), steps: 0, water: 0 },
                { date: t('days.sun'), steps: 0, water: 0 },
            ]);
        } else {
            setChartData(aggregatedData);
        }
    });

    return () => {
      unsubscribeMetrics();
      unsubscribeChart();
    };
  }, [user, t]);

  const metrics: HealthMetric[] = [
    { id: 'steps', name: t('dashboard.metrics.steps'), value: metricsData.steps ?? 0, unit: t('units.steps'), goal: 10000, Icon: Footprints },
    { id: 'water', name: t('dashboard.metrics.water'), value: metricsData.water ?? 0, unit: t('units.liters'), goal: 2.5, Icon: GlassWater },
    { id: 'sleep', name: t('dashboard.metrics.sleep'), value: metricsData.sleep ?? 0, unit: t('units.hours'), goal: 8, Icon: Bed },
    { id: 'weight', name: t('dashboard.metrics.weight'), value: metricsData.weight ?? 0, unit: t('units.kg'), goal: 65, Icon: Scale },
  ];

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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <HealthMetricCard key={metric.id} {...metric} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MetricChart data={chartData} />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <GoalTracker />
          <MotivationalPrompt />
        </div>
      </div>
    </div>
  );
}
