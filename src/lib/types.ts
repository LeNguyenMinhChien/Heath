import type { LucideIcon } from "lucide-react";

export type HealthMetric = {
  id: 'heartRate' | 'bloodPressure' | 'height' | 'weight' | 'bmi';
  name: string;
  value: number | string;
  unit: string;
  goal: number | string;
  Icon: LucideIcon;
};

export type Goal = {
  id: string;
  name: string;
  current: number;
  target: number;
  unit: string;
};

export type ChartData = {
  date: string;
  [key: string]: string | number | null;
};
