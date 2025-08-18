import type { LucideIcon } from "lucide-react";

export type HealthMetric = {
  id: 'steps' | 'water' | 'sleep' | 'weight';
  name: string;
  value: number;
  unit: string;
  goal: number;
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
  [key: string]: string | number;
};
