import { Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const goals = [
  { name: "Walk 100km this month", current: 45, target: 100, unit: "km" },
  { name: "Maintain weight under 68kg", current: 68.5, target: 68, unit: "kg", reverse: true },
  { name: "Consistent 8 hours sleep", current: 5, target: 7, unit: "days/week" },
];

export default function GoalTracker() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          <CardTitle>Goal Progress</CardTitle>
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
