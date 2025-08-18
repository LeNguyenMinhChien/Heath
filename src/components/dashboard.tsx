import { Bed, Footprints, GlassWater, Scale } from "lucide-react";
import type { HealthMetric } from "@/lib/types";
import HealthMetricCard from "./health-metric-card";
import MetricChart from "./metric-chart";
import GoalTracker from "./goal-tracker";
import MotivationalPrompt from "./motivational-prompt";
import { LogDataDialog } from "./log-data-dialog";
import { useAuth } from "@/contexts/auth-context";

const metrics: HealthMetric[] = [
  { id: 'steps', name: "Steps", value: 6543, unit: "steps", goal: 10000, Icon: Footprints },
  { id: 'water', name: "Water Intake", value: 1.5, unit: "liters", goal: 2.5, Icon: GlassWater },
  { id: 'sleep', name: "Sleep", value: 7.2, unit: "hours", goal: 8, Icon: Bed },
  { id: 'weight', name: "Weight", value: 68.5, unit: "kg", goal: 65, Icon: Scale },
];

const chartData = [
  { date: "Mon", steps: 8000, water: 2.1 },
  { date: "Tue", steps: 7500, water: 1.8 },
  { date: "Wed", steps: 10200, water: 2.5 },
  { date: "Thu", steps: 9800, water: 2.2 },
  { date: "Fri", steps: 12500, water: 2.8 },
  { date: "Sat", steps: 14000, water: 3.0 },
  { date: "Sun", steps: 6543, water: 1.5 },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-headline">
            Health Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {user?.displayName ?? 'user'}! Here&apos;s your health summary for today.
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
