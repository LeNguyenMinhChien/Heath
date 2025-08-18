
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { HealthMetric } from "@/lib/types";
import { useLanguage } from "@/contexts/language-context";

export default function HealthMetricCard({ name, value, unit, goal, Icon }: HealthMetric) {
    const { t } = useLanguage();
    const progress = Math.min((value / goal) * 100, 100);

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">{unit}</p>
                <div className="mt-4">
                    <Progress value={progress} aria-label={`${name} progress`} />
                    <p className="mt-2 text-xs text-muted-foreground">
                        {t('goal')}: {goal.toLocaleString()} {unit}
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}
