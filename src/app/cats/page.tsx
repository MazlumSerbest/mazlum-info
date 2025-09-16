"use client";
import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export const description = "An interactive area chart";

const chartData = [
    { date: "2025-05-28", suzi: 4.2, luka: 4.4 },
    { date: "2025-07-25", suzi: 4.7, luka: 5.4 },
    { date: "2025-07-30", suzi: 4.7, luka: 5.4 },
    { date: "2025-08-10", suzi: 4.90, luka: 5.70 },
    { date: "2025-08-16", suzi: 4.75, luka: 5.60 },
    { date: "2025-08-25", suzi: 4.90, luka: 6.05 },
    { date: "2025-09-16", suzi: 4.90, luka: 6.55 },
];

const chartConfig = {
    kilograms: {
        label: "kg",
    },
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
        <div className="flex-1">
            <Card className="pt-0 md:min-w-[600px]">
                <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
                    <div className="grid flex-1 gap-1">
                        <CardTitle>Kedilerin Kiloları</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
                    <ChartContainer
                        config={chartConfig}
                        className="aspect-auto h-[400px] w-full"
                    >
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient
                                    id="fillSuzi"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-suzi)"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-suzi)"
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                                <linearGradient
                                    id="fillLuka"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-luka)"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-luka)"
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                minTickGap={32}
                                tickFormatter={(value) => {
                                    const date = new Date(value);
                                    return date.toLocaleDateString("tr-TR", {
                                        month: "short",
                                        day: "numeric",
                                    });
                                }}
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
                            <Area
                                dataKey="suzi"
                                fill="url(#fillSuzi)"
                                stroke="var(--color-suzi)"
                                stackId="a"
                            />
                            <Area
                                dataKey="luka"
                                fill="url(#fillLuka)"
                                stroke="var(--color-luka)"
                                stackId="a"
                            />
                            <ChartLegend content={<ChartLegendContent />} />
                        </AreaChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    );
}
