"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const weightData = [
  { month: "Jan", value: 78 },
  { month: "Feb", value: 77.5 },
  { month: "Mar", value: 77 },
  { month: "Apr", value: 76.5 },
  { month: "May", value: 76 },
  { month: "Jun", value: 75.5 },
  { month: "Jul", value: 75.2 },
]

const stepsData = [
  { day: "Mon", value: 6500 },
  { day: "Tue", value: 7200 },
  { day: "Wed", value: 8000 },
  { day: "Thu", value: 7500 },
  { day: "Fri", value: 8542 },
  { day: "Sat", value: 5200 },
  { day: "Sun", value: 4800 },
]

export function MeasurementCharts() {
  const weightMin = Math.min(...weightData.map((d) => d.value)) - 1
  const weightMax = Math.max(...weightData.map((d) => d.value)) + 1
  const stepsMax = Math.max(...stepsData.map((d) => d.value))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Weight Chart */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              Weight Trend
            </CardTitle>
            <div className="text-right">
              <p className="text-2xl font-bold">75.2 kg</p>
              <p className="text-sm text-secondary">-2.8 kg</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-32 flex items-end gap-2">
            {weightData.map((point, index) => {
              const heightPercentage = ((point.value - weightMin) / (weightMax - weightMin)) * 100

              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end h-24">
                    <div
                      className="w-full bg-primary transition-all"
                      style={{ height: `${heightPercentage}%` }}
                      title={`${point.value} kg`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{point.month}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Steps Chart */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <span className="text-xl">👟</span>
              Daily Steps
            </CardTitle>
            <div className="text-right">
              <p className="text-2xl font-bold">8,542</p>
              <p className="text-sm text-muted-foreground">Goal: 10,000</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-32 flex items-end gap-2">
            {stepsData.map((point, index) => {
              const heightPercentage = (point.value / stepsMax) * 100
              const isGoalMet = point.value >= 8000

              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end h-24 relative">
                    {/* Goal line */}
                    <div
                      className="absolute w-full border-t border-dashed border-secondary"
                      style={{ bottom: `${(8000 / stepsMax) * 100}%` }}
                    />
                    <div
                      className={cn("w-full transition-all", isGoalMet ? "bg-secondary" : "bg-primary/60")}
                      style={{ height: `${heightPercentage}%` }}
                      title={`${point.value.toLocaleString()} steps`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{point.day}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
