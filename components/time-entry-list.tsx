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
import { Clock, MoreHorizontal, Edit, Trash2, Copy, Link } from "lucide-react"

interface TimeEntry {
  id: string
  description: string
  project: string
  projectColor: string
  habit?: { name: string; emoji: string }
  duration: number // in minutes
  startTime: string
  endTime: string
  billable: boolean
}

const mockEntries: TimeEntry[] = [
  {
    id: "1",
    description: "Deep work session - feature development",
    project: "Deep Work",
    projectColor: "bg-primary",
    duration: 135,
    startTime: "09:00",
    endTime: "11:15",
    billable: true,
  },
  {
    id: "2",
    description: "Morning workout",
    project: "Exercise",
    projectColor: "bg-secondary",
    habit: { name: "Exercise", emoji: "💪" },
    duration: 45,
    startTime: "07:00",
    endTime: "07:45",
    billable: false,
  },
  {
    id: "3",
    description: "Reading - Atomic Habits",
    project: "Reading",
    projectColor: "bg-accent",
    habit: { name: "Read", emoji: "📚" },
    duration: 62,
    startTime: "12:30",
    endTime: "13:32",
    billable: false,
  },
  {
    id: "4",
    description: "Online course - TypeScript Advanced",
    project: "Learning",
    projectColor: "bg-chart-4",
    duration: 30,
    startTime: "14:00",
    endTime: "14:30",
    billable: false,
  },
]

interface TimeEntryListProps {
  view: "today" | "week"
}

export function TimeEntryList({ view }: TimeEntryListProps) {
  const [entries] = useState(mockEntries)

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours === 0) return `${mins}m`
    return `${hours}h ${mins}m`
  }

  const totalMinutes = entries.reduce((sum, entry) => sum + entry.duration, 0)

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Clock className="w-5 h-5 text-muted-foreground" />
            {view === "today" ? "Today's Entries" : "This Week"}
          </CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold">{formatDuration(totalMinutes)}</p>
            <p className="text-sm text-muted-foreground">total time</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {entries.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between p-4 bg-background border border-border">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              {/* Project Color Indicator */}
              <div className={cn("w-1 h-12 shrink-0", entry.projectColor)} />

              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{entry.description}</p>
                <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                  <span>{entry.project}</span>
                  {entry.habit && (
                    <span className="flex items-center gap-1">
                      <Link className="w-3 h-3" />
                      {entry.habit.emoji} {entry.habit.name}
                    </span>
                  )}
                  {entry.billable && <span className="text-secondary">Billable</span>}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              {/* Time Range */}
              <div className="text-right">
                <p className="font-bold">{formatDuration(entry.duration)}</p>
                <p className="text-sm text-muted-foreground">
                  {entry.startTime} - {entry.endTime}
                </p>
              </div>

              {/* Actions */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="w-4 h-4 mr-2" />
                    Duplicate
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
        ))}
      </CardContent>
    </Card>
  )
}
