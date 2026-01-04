"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface Objective {
  id: string
  title: string
  progress: number
  daysLeft: number
  priority: "high" | "medium" | "low"
  linkedHabits: { emoji: string }[]
}

const columns = [
  {
    id: "not-started",
    title: "Not Started",
    color: "bg-muted",
    objectives: [
      {
        id: "5",
        title: "Complete Marathon",
        progress: 0,
        daysLeft: 200,
        priority: "medium" as const,
        linkedHabits: [{ emoji: "🏃" }],
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "bg-accent",
    objectives: [
      {
        id: "3",
        title: "Learn Spanish B1",
        progress: 30,
        daysLeft: 180,
        priority: "medium" as const,
        linkedHabits: [{ emoji: "🦉" }, { emoji: "🎧" }],
      },
    ],
  },
  {
    id: "on-track",
    title: "On Track",
    color: "bg-secondary",
    objectives: [
      {
        id: "1",
        title: "Run 500km",
        progress: 68,
        daysLeft: 120,
        priority: "high" as const,
        linkedHabits: [{ emoji: "🏃" }, { emoji: "🚶" }],
      },
      {
        id: "4",
        title: "Save $10,000",
        progress: 82,
        daysLeft: 90,
        priority: "high" as const,
        linkedHabits: [{ emoji: "💰" }],
      },
    ],
  },
  {
    id: "off-track",
    title: "Off Track",
    color: "bg-destructive",
    objectives: [
      {
        id: "2",
        title: "Read 24 books",
        progress: 45,
        daysLeft: 120,
        priority: "medium" as const,
        linkedHabits: [{ emoji: "📚" }],
      },
    ],
  },
  {
    id: "completed",
    title: "Completed",
    color: "bg-primary",
    objectives: [],
  },
]

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "border-l-primary"
    case "medium":
      return "border-l-chart-4"
    default:
      return "border-l-muted-foreground"
  }
}

export function ObjectivesKanban() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((column) => (
        <div key={column.id} className="flex-shrink-0 w-72">
          {/* Column Header */}
          <div className="flex items-center gap-2 mb-3">
            <div className={cn("w-3 h-3", column.color)} />
            <h3 className="font-semibold">{column.title}</h3>
            <Badge variant="outline" className="ml-auto">
              {column.objectives.length}
            </Badge>
          </div>

          {/* Column Content */}
          <div className="space-y-3">
            {column.objectives.map((objective) => (
              <Link key={objective.id} href={`/objectives/${objective.id}`}>
                <Card
                  className={cn(
                    "bg-card border-border border-l-4 hover:border-muted-foreground transition-colors cursor-pointer",
                    getPriorityColor(objective.priority),
                  )}
                >
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">{objective.title}</h4>

                    {/* Progress */}
                    <div className="mb-3">
                      <Progress value={objective.progress} className="h-1.5" />
                      <p className="text-xs text-muted-foreground mt-1">{objective.progress}% complete</p>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-1">
                        {objective.linkedHabits.map((habit, index) => (
                          <span key={index} className="text-sm">
                            {habit.emoji}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>{objective.daysLeft}d</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}

            {column.objectives.length === 0 && (
              <div className="p-4 border border-dashed border-border text-center text-sm text-muted-foreground">
                No objectives
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
