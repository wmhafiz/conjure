"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { MoreHorizontal, Edit, Trash2, TrendingUp, TrendingDown, Minus, Plus, ChevronRight } from "lucide-react"
import { MeasurementDetailModal } from "./measurement-detail-modal"

interface Measurement {
  id: string
  name: string
  emoji: string
  type: "weight" | "numeric" | "scale" | "binary" | "text"
  unit: string
  category: string
  latestValue: string | number
  previousValue: string | number
  trend: "up" | "down" | "neutral"
  trendGood: boolean
  lastUpdated: string
  history: { date: string; value: number }[]
}

const mockMeasurements: Measurement[] = [
  {
    id: "1",
    name: "Weight",
    emoji: "⚖️",
    type: "weight",
    unit: "kg",
    category: "Body",
    latestValue: 75.2,
    previousValue: 75.8,
    trend: "down",
    trendGood: true,
    lastUpdated: "Today",
    history: [
      { date: "Jan", value: 78 },
      { date: "Feb", value: 77.5 },
      { date: "Mar", value: 77 },
      { date: "Apr", value: 76.5 },
      { date: "May", value: 76 },
      { date: "Jun", value: 75.5 },
      { date: "Jul", value: 75.2 },
    ],
  },
  {
    id: "2",
    name: "Blood Pressure",
    emoji: "❤️",
    type: "numeric",
    unit: "mmHg",
    category: "Health",
    latestValue: "120/80",
    previousValue: "125/85",
    trend: "down",
    trendGood: true,
    lastUpdated: "Yesterday",
    history: [
      { date: "Mon", value: 125 },
      { date: "Tue", value: 122 },
      { date: "Wed", value: 120 },
      { date: "Thu", value: 118 },
      { date: "Fri", value: 120 },
    ],
  },
  {
    id: "3",
    name: "Daily Steps",
    emoji: "👟",
    type: "numeric",
    unit: "steps",
    category: "Fitness",
    latestValue: 8542,
    previousValue: 7200,
    trend: "up",
    trendGood: true,
    lastUpdated: "Today",
    history: [
      { date: "Mon", value: 6500 },
      { date: "Tue", value: 7200 },
      { date: "Wed", value: 8000 },
      { date: "Thu", value: 7500 },
      { date: "Fri", value: 8542 },
    ],
  },
  {
    id: "4",
    name: "Sleep Quality",
    emoji: "😴",
    type: "scale",
    unit: "/10",
    category: "Health",
    latestValue: 7,
    previousValue: 6,
    trend: "up",
    trendGood: true,
    lastUpdated: "Today",
    history: [
      { date: "Mon", value: 5 },
      { date: "Tue", value: 6 },
      { date: "Wed", value: 6 },
      { date: "Thu", value: 7 },
      { date: "Fri", value: 7 },
    ],
  },
  {
    id: "5",
    name: "Mood",
    emoji: "🙂",
    type: "scale",
    unit: "/10",
    category: "Wellness",
    latestValue: 8,
    previousValue: 7,
    trend: "up",
    trendGood: true,
    lastUpdated: "Today",
    history: [
      { date: "Mon", value: 6 },
      { date: "Tue", value: 7 },
      { date: "Wed", value: 7 },
      { date: "Thu", value: 8 },
      { date: "Fri", value: 8 },
    ],
  },
  {
    id: "6",
    name: "Body Fat",
    emoji: "📊",
    type: "numeric",
    unit: "%",
    category: "Body",
    latestValue: 18.5,
    previousValue: 19.2,
    trend: "down",
    trendGood: true,
    lastUpdated: "3 days ago",
    history: [
      { date: "Jan", value: 22 },
      { date: "Feb", value: 21 },
      { date: "Mar", value: 20 },
      { date: "Apr", value: 19.5 },
      { date: "May", value: 19 },
      { date: "Jun", value: 18.5 },
    ],
  },
]

const getTrendIcon = (trend: string, trendGood: boolean) => {
  const colorClass = trendGood ? "text-secondary" : "text-destructive"
  switch (trend) {
    case "up":
      return <TrendingUp className={cn("w-4 h-4", colorClass)} />
    case "down":
      return <TrendingDown className={cn("w-4 h-4", colorClass)} />
    default:
      return <Minus className="w-4 h-4 text-muted-foreground" />
  }
}

// Simple sparkline component
function Sparkline({ data, color = "stroke-primary" }: { data: number[]; color?: string }) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const width = 80
  const height = 24
  const padding = 2

  const points = data
    .map((value, index) => {
      const x = padding + (index / (data.length - 1)) * (width - 2 * padding)
      const y = height - padding - ((value - min) / range) * (height - 2 * padding)
      return `${x},${y}`
    })
    .join(" ")

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline fill="none" stroke="currentColor" strokeWidth="2" points={points} className={color} />
    </svg>
  )
}

export function MeasurementsList() {
  const [selectedMeasurement, setSelectedMeasurement] = useState<Measurement | null>(null)

  const categories = [...new Set(mockMeasurements.map((m) => m.category))]

  return (
    <>
      {categories.map((category) => (
        <Card key={category} className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold">{category}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {mockMeasurements
              .filter((m) => m.category === category)
              .map((measurement) => (
                <div
                  key={measurement.id}
                  className="flex items-center justify-between p-4 bg-background border border-border hover:border-muted-foreground transition-colors cursor-pointer"
                  onClick={() => setSelectedMeasurement(measurement)}
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <span className="text-2xl">{measurement.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">{measurement.name}</p>
                      <p className="text-sm text-muted-foreground">Last updated: {measurement.lastUpdated}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    {/* Sparkline */}
                    <div className="hidden md:block">
                      <Sparkline data={measurement.history.map((h) => h.value)} />
                    </div>

                    {/* Current Value */}
                    <div className="text-right min-w-[80px]">
                      <div className="flex items-center justify-end gap-2">
                        <p className="text-xl font-bold">
                          {measurement.latestValue}
                          <span className="text-sm font-normal text-muted-foreground ml-1">{measurement.unit}</span>
                        </p>
                        {getTrendIcon(measurement.trend, measurement.trendGood)}
                      </div>
                    </div>

                    {/* Quick Add & More */}
                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                      <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                        <Plus className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <ChevronRight className="w-4 h-4 mr-2" />
                            View History
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      ))}

      <MeasurementDetailModal measurement={selectedMeasurement} onClose={() => setSelectedMeasurement(null)} />
    </>
  )
}
