"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface Objective {
  id: string
  title: string
  progress: number
  startDate: string
  endDate: string
  status: string
}

const mockObjectives: Objective[] = [
  { id: "4", title: "Save $10,000", progress: 82, startDate: "Jan 1", endDate: "Mar 31", status: "on-track" },
  { id: "1", title: "Run 500km", progress: 68, startDate: "Jan 1", endDate: "Dec 31", status: "on-track" },
  { id: "2", title: "Read 24 books", progress: 45, startDate: "Jan 1", endDate: "Dec 31", status: "off-track" },
  { id: "3", title: "Learn Spanish B1", progress: 30, startDate: "Jan 1", endDate: "Jun 30", status: "in-progress" },
  { id: "5", title: "Complete Marathon", progress: 0, startDate: "Mar 1", endDate: "Oct 31", status: "not-started" },
]

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-secondary"
    case "on-track":
      return "bg-secondary"
    case "off-track":
      return "bg-destructive"
    case "in-progress":
      return "bg-accent"
    default:
      return "bg-muted"
  }
}

export function ObjectivesTimeline() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Timeline View</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Month Headers */}
        <div className="flex mb-4 pl-48">
          {months.map((month) => (
            <div key={month} className="flex-1 text-center text-sm text-muted-foreground">
              {month}
            </div>
          ))}
        </div>

        {/* Timeline Rows */}
        <div className="space-y-4">
          {mockObjectives.map((objective) => {
            // Calculate position based on dates (simplified)
            const startMonth = months.indexOf(objective.startDate.split(" ")[0])
            const endMonth = months.indexOf(objective.endDate.split(" ")[0])
            const width = ((endMonth - startMonth + 1) / 12) * 100
            const left = (startMonth / 12) * 100

            return (
              <div key={objective.id} className="flex items-center gap-4">
                {/* Objective Title */}
                <Link
                  href={`/objectives/${objective.id}`}
                  className="w-44 shrink-0 hover:text-primary transition-colors"
                >
                  <p className="font-medium truncate">{objective.title}</p>
                  <p className="text-xs text-muted-foreground">{objective.progress}% complete</p>
                </Link>

                {/* Timeline Bar */}
                <div className="flex-1 relative h-8 bg-muted/30">
                  <div
                    className={cn("absolute h-full flex items-center justify-center", getStatusColor(objective.status))}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  >
                    <span className="text-xs font-medium text-primary-foreground px-2 truncate">{objective.title}</span>
                  </div>
                  {/* Progress indicator within the bar */}
                  <div
                    className="absolute h-full bg-white/20"
                    style={{
                      left: `${left}%`,
                      width: `${(width * objective.progress) / 100}%`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-6 pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-secondary" />
            <span className="text-xs text-muted-foreground">On Track</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-destructive" />
            <span className="text-xs text-muted-foreground">Off Track</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-accent" />
            <span className="text-xs text-muted-foreground">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-muted" />
            <span className="text-xs text-muted-foreground">Not Started</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
