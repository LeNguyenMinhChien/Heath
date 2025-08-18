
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

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const metrics: HealthMetric[] = [
    { id: 'steps', name: t('dashboard.metrics.steps'), value: 6543, unit: t('units.steps'), goal: 10000, Icon: Footprints },
    { id: 'water', name: t('dashboard.metrics.water'), value: 1.5, unit: t('units.liters'), goal: 2.5, Icon: GlassWater },
    { id: 'sleep', name: t('dashboard.metrics.sleep'), value: 7.2, unit: t('units.hours'), goal: 8, Icon: Bed },
    { id: 'weight', name: t('dashboard.metrics.weight'), value: 68.5, unit: t('units.kg'), goal: 65, Icon: Scale },
  ];

  const chartData = [
    { date: t('days.mon'), steps: 8000, water: 2.1 },
    { date: t('days.tue'), steps: 7500, water: 1.8 },
    { date: t('days.wed'), steps: 10200, water: 2.5 },
    { date: t('days.thu'), steps: 9800, water: 2.2 },
    { date: t('days.fri'), steps: 12500, water: 2.8 },
    { date: t('days.sat'), steps: 14000, water: 3.0 },
    { date: t('days.sun'), steps: 6543, water: 1.5 },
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
