"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

// Generate mock completion data for the heatmap
const generateCompletionData = () => {
  const data: Record<string, number> = {}
  const today = new Date()

  for (let i = 0; i < 365; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split("T")[0]
    // Random completion percentage (0-100)
    data[dateStr] = Math.random() > 0.2 ? Math.floor(Math.random() * 100) : 0
  }

  return data
}

const completionData = generateCompletionData()

const habits = [
  { id: "1", name: "Morning Meditation", emoji: "🧘" },
  { id: "2", name: "Exercise", emoji: "💪" },
  { id: "3", name: "Read", emoji: "📚" },
  { id: "4", name: "Journal", emoji: "✍️" },
]

const getColorForCompletion = (percentage: number) => {
  if (percentage === 0) return "bg-muted"
  if (percentage < 25) return "bg-primary/20"
  if (percentage < 50) return "bg-primary/40"
  if (percentage < 75) return "bg-primary/60"
  return "bg-primary"
}

export function HabitsCalendar() {
  const [selectedHabit, setSelectedHabit] = useState<string>("all")
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add the days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
      days.push({
        day,
        date: dateStr,
        completion: completionData[dateStr] || 0,
      })
    }

    return days
  }

  const days = getDaysInMonth(currentMonth)

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  // Generate last 52 weeks for the GitHub-style heatmap
  const generateWeeks = () => {
    const weeks = []
    const today = new Date()

    for (let week = 51; week >= 0; week--) {
      const weekDays = []
      for (let day = 0; day < 7; day++) {
        const date = new Date(today)
        date.setDate(date.getDate() - week * 7 - (6 - day))
        const dateStr = date.toISOString().split("T")[0]
        weekDays.push({
          date: dateStr,
          completion: completionData[dateStr] || 0,
        })
      }
      weeks.push(weekDays)
    }

    return weeks
  }

  const weeks = generateWeeks()

  return (
    <div className="space-y-6">
      {/* GitHub-style Contribution Graph */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Completion Heatmap</CardTitle>
            <Select value={selectedHabit} onValueChange={setSelectedHabit}>
              <SelectTrigger className="w-48 bg-transparent">
                <SelectValue placeholder="Select habit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Habits</SelectItem>
                {habits.map((habit) => (
                  <SelectItem key={habit.id} value={habit.id}>
                    {habit.emoji} {habit.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={cn("w-3 h-3", getColorForCompletion(day.completion))}
                      title={`${day.date}: ${day.completion}%`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-2 mt-4">
            <span className="text-xs text-muted-foreground">Less</span>
            <div className="w-3 h-3 bg-muted" />
            <div className="w-3 h-3 bg-primary/20" />
            <div className="w-3 h-3 bg-primary/40" />
            <div className="w-3 h-3 bg-primary/60" />
            <div className="w-3 h-3 bg-primary" />
            <span className="text-xs text-muted-foreground">More</span>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Calendar View */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </CardTitle>
            <div className="flex gap-1">
              <Button variant="outline" size="icon" onClick={prevMonth} className="bg-transparent">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={nextMonth} className="bg-transparent">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Days of week header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-center text-xs text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => (
              <div
                key={index}
                className={cn(
                  "aspect-square flex items-center justify-center text-sm border",
                  day ? getColorForCompletion(day.completion) : "bg-transparent border-transparent",
                  day?.completion === 100 && "text-primary-foreground font-bold",
                )}
              >
                {day?.day}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
