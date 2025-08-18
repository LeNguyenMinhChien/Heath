
"use client";

import { Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/language-context";

export default function GoalTracker() {
  const { t } = useLanguage();

  const goals = [
    { name: t('goal_tracker.goals.walk'), current: 45, target: 100, unit: t('units.km') },
    { name: t('goal_tracker.goals.weight'), current: 68.5, target: 68, unit: t('units.kg'), reverse: true },
    { name: t('goal_tracker.goals.sleep'), current: 5, target: 7, unit: t('units.days_week') },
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
          const progress = goal.reverse
            ? Math.min((goal.target / goal.current) * 100, 100)
            : Math.min((goal.current / goal.target) * 100, 100);

          return (
            <div key={index}>
              <div className="flex justify-between items-baseline mb-1">
                <p className="text-sm font-medium">{goal.name}</p>
                <p className="text-xs text-muted-foreground">{`${goal.current}/${goal.target} ${goal.unit}`}</p>
              </div>
              <Progress value={progress} aria-label={`${goal.name} progress`} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
