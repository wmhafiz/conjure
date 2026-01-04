"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Flame, Target, Clock } from "lucide-react"

const kpiData = [
  {
    label: "Habits Completed",
    value: "6/8",
    subtext: "75% today",
    icon: CheckCircle,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    label: "Current Streak",
    value: "14",
    subtext: "days",
    icon: Flame,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Objectives On Track",
    value: "3/4",
    subtext: "75% on track",
    icon: Target,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    label: "Time Tracked",
    value: "4h 32m",
    subtext: "today",
    icon: Clock,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
]

export function KPICards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {kpiData.map((kpi) => (
        <Card key={kpi.label} className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{kpi.label}</p>
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{kpi.subtext}</p>
              </div>
              <div className={`p-2 ${kpi.bgColor}`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
