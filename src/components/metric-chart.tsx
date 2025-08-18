
"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"
import { useLanguage } from "@/contexts/language-context"

type MetricChartProps = {
  data: any[];
};

export default function MetricChart({ data }: MetricChartProps) {
  const { t } = useLanguage();

  const chartConfig = {
    steps: {
      label: t('dashboard.metrics.steps'),
      color: "hsl(var(--primary))",
    },
    water: {
      label: t('metric_chart.water_label'),
      color: "hsl(var(--accent))",
    },
  } satisfies ChartConfig

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('metric_chart.title')}</CardTitle>
        <CardDescription>{t('metric_chart.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="steps" fill="var(--color-steps)" radius={8} />
            <Bar dataKey="water" fill="var(--color-water)" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
