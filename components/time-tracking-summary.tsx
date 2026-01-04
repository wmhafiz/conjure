"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

const timeEntries = [
  { project: "Deep Work", duration: "2h 15m", color: "bg-primary" },
  { project: "Exercise", duration: "45m", color: "bg-secondary" },
  { project: "Reading", duration: "1h 02m", color: "bg-accent" },
  { project: "Learning", duration: "30m", color: "bg-chart-4" },
]

export function TimeTrackingSummary() {
  const totalTime = "4h 32m"

  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Clock className="w-5 h-5 text-chart-4" />
            Time Today
          </CardTitle>
          <Button size="sm" variant="outline" className="gap-1 bg-transparent">
            <Play className="w-3 h-3" />
            Start
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center py-2">
          <p className="text-3xl font-bold">{totalTime}</p>
          <p className="text-sm text-muted-foreground">tracked today</p>
        </div>

        <div className="space-y-2">
          {timeEntries.map((entry, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-background border border-border">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 ${entry.color}`} />
                <span className="text-sm font-medium">{entry.project}</span>
              </div>
              <span className="text-sm text-muted-foreground">{entry.duration}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
