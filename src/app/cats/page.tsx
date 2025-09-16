"use client";
import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
    { date: "2024-01-15", suzi: 0, luka: 0 },
    { date: "2024-11-23", suzi: 3, luka: 0 },
    { date: "2025-05-28", suzi: 4.2, luka: 4.4 },
    { date: "2025-07-25", suzi: 4.7, luka: 5.4 },
    { date: "2025-07-30", suzi: 4.7, luka: 5.4 },
    { date: "2025-08-10", suzi: 4.9, luka: 5.7 },
    { date: "2025-08-16", suzi: 4.75, luka: 5.6 },
    { date: "2025-08-25", suzi: 4.9, luka: 6.05 },
    { date: "2025-09-16", suzi: 4.9, luka: 6.55 },
];

const chartConfig = {
    suzi: {
        label: "Suzi",
        color: "#fb64b6",
    },
    luka: {
        label: "Luka",
        color: "#00c951",
    },
} satisfies ChartConfig;

export default function ChartAreaInteractive() {
    return (
        <div className="flex-1 p-0 w-full md:w-[600px]">
            <Card className="pt-0">
                <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
                    <div className="grid flex-1 gap-1">
                        <CardTitle>Kedilerin Kiloları (KG)</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="px-0 pt-4 sm:px-2 sm:pt-6">
                    <ChartContainer
                        config={chartConfig}
                        className="aspect-auto h-[400px] w-full -ml-4"
                    >
                        <LineChart
                            accessibilityLayer
                            data={chartData}
                            margin={{
                                left: 12,
                                right: 12,
                            }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => {
                                  const date = new Date(value)
                                  return date.toLocaleDateString("tr-TR", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })
                                }}
                            />
                            <YAxis
                                unit="kg"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                            />
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        labelFormatter={(value) => {
                                            return new Date(
                                                value,
                                            ).toLocaleDateString("tr-TR", {
                                                month: "short",
                                                day: "numeric",
                                            });
                                        }}
                                        indicator="dot"
                                    />
                                }
                            />
                            <Line
                                dataKey="suzi"
                                unit="kg"
                                type="monotone"
                                stroke="var(--color-suzi)"
                                strokeWidth={2}
                                dot={false}
                            />
                            <Line
                                dataKey="luka"
                                unit="kg"
                                type="monotone"
                                stroke="var(--color-luka)"
                                strokeWidth={2}
                                dot={false}
                            />
                            <ChartLegend content={<ChartLegendContent />} />
                        </LineChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    );
}
