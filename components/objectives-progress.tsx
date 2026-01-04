"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Target, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"

const objectives = [
  { name: "Run 500km this year", progress: 68, trend: "up", daysLeft: 120 },
  { name: "Read 24 books", progress: 45, trend: "down", daysLeft: 120 },
  { name: "Learn Spanish B1", progress: 30, trend: "neutral", daysLeft: 180 },
  { name: "Save $10,000", progress: 82, trend: "up", daysLeft: 90 },
]

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="w-4 h-4 text-secondary" />
    case "down":
      return <TrendingDown className="w-4 h-4 text-destructive" />
    default:
      return <Minus className="w-4 h-4 text-muted-foreground" />
  }
}

export function ObjectivesProgress() {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Target className="w-5 h-5 text-accent" />
          Objectives
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {objectives.map((obj, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium truncate max-w-[180px]">{obj.name}</span>
              <div className="flex items-center gap-2">
                {getTrendIcon(obj.trend)}
                <span className="text-sm font-bold">{obj.progress}%</span>
              </div>
            </div>
            <Progress
              value={obj.progress}
              className={cn(
                "h-2",
                obj.trend === "up" && "[&>div]:bg-secondary",
                obj.trend === "down" && "[&>div]:bg-destructive",
              )}
            />
            <p className="text-xs text-muted-foreground">{obj.daysLeft} days remaining</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
