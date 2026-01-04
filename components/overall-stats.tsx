"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Flame, Target, TrendingUp } from "lucide-react"

const stats = [
  {
    label: "Total Completions",
    value: "1,247",
    subtext: "All time",
    icon: CheckCircle,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    label: "Longest Streak",
    value: "45",
    subtext: "days (Meditation)",
    icon: Flame,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    label: "Avg Completion Rate",
    value: "78%",
    subtext: "Last 30 days",
    icon: TrendingUp,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    label: "Objectives Hit",
    value: "8/12",
    subtext: "This year",
    icon: Target,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
]

export function OverallStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>
              </div>
              <div className={`p-2 ${stat.bgColor}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
