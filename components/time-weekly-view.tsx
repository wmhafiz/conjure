"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const weeklyData = [
  { day: "Mon", hours: 6.5, target: 8 },
  { day: "Tue", hours: 7.2, target: 8 },
  { day: "Wed", hours: 8.1, target: 8 },
  { day: "Thu", hours: 5.5, target: 8 },
  { day: "Fri", hours: 4.2, target: 8 },
  { day: "Sat", hours: 2.0, target: 4 },
  { day: "Sun", hours: 1.5, target: 4 },
]

const projectBreakdown = [
  { name: "Deep Work", hours: 18, percentage: 52, color: "bg-primary" },
  { name: "Exercise", hours: 5.25, percentage: 15, color: "bg-secondary" },
  { name: "Reading", hours: 7, percentage: 20, color: "bg-accent" },
  { name: "Learning", hours: 4.75, percentage: 13, color: "bg-chart-4" },
]

export function TimeWeeklyView() {
  const totalHours = weeklyData.reduce((sum, d) => sum + d.hours, 0)
  const maxHours = Math.max(...weeklyData.map((d) => d.target))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Daily Breakdown Bar Chart */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Daily Breakdown</CardTitle>
            <div className="text-right">
              <p className="text-2xl font-bold">{totalHours.toFixed(1)}h</p>
              <p className="text-sm text-muted-foreground">this week</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-2 h-48">
            {weeklyData.map((day) => {
              const heightPercentage = (day.hours / maxHours) * 100
              const targetPercentage = (day.target / maxHours) * 100
              const isOverTarget = day.hours >= day.target

              return (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="relative w-full h-36 flex items-end">
                    {/* Target line */}
                    <div
                      className="absolute w-full border-t-2 border-dashed border-muted-foreground/30"
                      style={{ bottom: `${targetPercentage}%` }}
                    />
                    {/* Actual bar */}
                    <div
                      className={cn("w-full transition-all", isOverTarget ? "bg-secondary" : "bg-primary")}
                      style={{ height: `${heightPercentage}%` }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">{day.day}</p>
                    <p className="text-sm font-medium">{day.hours}h</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Project Breakdown */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">By Project</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Stacked Bar */}
          <div className="flex h-8 overflow-hidden">
            {projectBreakdown.map((project) => (
              <div
                key={project.name}
                className={cn("h-full", project.color)}
                style={{ width: `${project.percentage}%` }}
                title={`${project.name}: ${project.hours}h`}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="space-y-3">
            {projectBreakdown.map((project) => (
              <div key={project.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={cn("w-3 h-3", project.color)} />
                  <span className="text-sm font-medium">{project.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold">{project.hours}h</span>
                  <span className="text-sm text-muted-foreground ml-2">({project.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
