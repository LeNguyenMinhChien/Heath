
"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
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
    heartRate: {
      label: t('metric_chart.heartRate_label'),
      color: "hsl(var(--primary))",
    },
    bloodPressure: {
      label: t('metric_chart.bloodPressure_label'),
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
          <LineChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              stroke="hsl(var(--muted-foreground))"
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              yAxisId="left"
              stroke="hsl(var(--primary))"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="hsl(var(--accent))"
              tickLine={false}
              axisLine={false}
            />
            <ChartTooltip
              cursor={true}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Line yAxisId="left" type="monotone" dataKey="heartRate" stroke="var(--color-heartRate)" strokeWidth={2} dot={true} connectNulls />
            <Line yAxisId="right" type="monotone" dataKey="bloodPressure" stroke="var(--color-bloodPressure)" strokeWidth={2} dot={true} connectNulls />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
