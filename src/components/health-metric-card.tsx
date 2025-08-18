
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { HealthMetric } from "@/lib/types";
import { useLanguage } from "@/contexts/language-context";

export default function HealthMetricCard({ name, value, unit, goal, Icon, description }: HealthMetric & { description?: string }) {
    const { t } = useLanguage();
    
    let progress = 0;
    if (typeof value === 'number' && typeof goal === 'number' && goal > 0) {
        progress = Math.min((value / goal) * 100, 100);
    } else if (typeof value === 'string' && typeof goal === 'string') {
        const [systolic, diastolic] = value.split('/').map(Number);
        const [goalSystolic, goalDiastolic] = goal.split('/').map(Number);
        if (!isNaN(systolic) && !isNaN(diastolic) && !isNaN(goalSystolic) && !isNaN(goalDiastolic)) {
            const systolicProgress = (goalSystolic / systolic) * 50;
            const diastolicProgress = (goalDiastolic / diastolic) * 50;
            progress = Math.min(systolicProgress + diastolicProgress, 100);
        }
    }


    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{typeof value === 'number' ? value.toLocaleString() : value} <span className="text-sm text-muted-foreground">{description}</span></div>
                <p className="text-xs text-muted-foreground">{unit}</p>
                { name !== 'BMI' && (
                <div className="mt-4">
                    <Progress value={progress} aria-label={`${name} progress`} />
                    <p className="mt-2 text-xs text-muted-foreground">
                        {t('goal')}: {typeof goal === 'number' ? goal.toLocaleString() : goal} {unit}
                    </p>
                </div>
                )}
            </CardContent>
        </Card>
    )
}
