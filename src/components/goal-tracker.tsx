"use client";

import { Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/language-context";

type GoalTrackerProps = {
  bmi: number;
  currentWeight: number;
  height: number | null;
};

export default function GoalTracker({ bmi, currentWeight, height }: GoalTrackerProps) {
  const { t } = useLanguage();

  const getWeightGoal = () => {
    if (!height) {
      return { name: t('goal_tracker.goals.weight_loading'), current: currentWeight, target: currentWeight, unit: t('units.kg'), reverse: false };
    }

    const heightInMeters = height / 100;
    const idealWeightLower = 18.5 * (heightInMeters * heightInMeters);
    const idealWeightUpper = 24.9 * (heightInMeters * heightInMeters);

    let name = t('goal_tracker.goals.weight_maintain');
    let target = idealWeightUpper;
    let reverse = true;

    if (bmi > 0 && bmi < 18.5) {
      name = t('goal_tracker.goals.weight_gain');
      target = idealWeightLower;
      reverse = false;
    } else if (bmi >= 25) {
      name = t('goal_tracker.goals.weight_loss');
      target = idealWeightUpper;
      reverse = true;
    }

    return { name, current: currentWeight, target: parseFloat(target.toFixed(1)), unit: t('units.kg'), reverse };
  };

  const getStepsGoal = () => {
    let target = 10000;
    if (bmi > 0 && bmi >= 25) {
      target = 12000; // More steps for overweight
    } else if (bmi > 0 && bmi < 18.5) {
      target = 8000; // Less intense for underweight
    }
    return { name: t('goal_tracker.goals.steps', {count: target}), current: 7500, target, unit: t('units.steps') };
  };

  const goals = [
    getStepsGoal(),
    getWeightGoal(),
    { name: t('goal_tracker.goals.sleep', {count: 8}), current: 6, target: 8, unit: t('units.hours') },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          <CardTitle>{t('goal_tracker.title')}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.map((goal, index) => {
          let progress = 0;
          if (goal.target > 0) {
             if (goal.reverse) {
                progress = goal.current <= goal.target ? 100 : Math.min(((goal.target / goal.current) * 100), 100) ;
             } else {
                progress = Math.min((goal.current / goal.target) * 100, 100);
             }
          }

          return (
            <div key={index}>
              <div className="flex justify-between items-baseline mb-1">
                <p className="text-sm font-medium">{goal.name}</p>
                <p className="text-xs text-muted-foreground">{`${goal.current.toLocaleString()}/${goal.target.toLocaleString()} ${goal.unit}`}</p>
              </div>
              <Progress value={progress} aria-label={`${goal.name} progress`} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
