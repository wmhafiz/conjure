"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Check, Flame, Plus, Minus } from "lucide-react"

interface Habit {
  id: string
  name: string
  emoji: string
  type: "binary" | "numeric" | "duration" | "counter"
  completed: boolean
  streak: number
  target?: number
  current?: number
  unit?: string
}

const mockHabits: Habit[] = [
  { id: "1", name: "Morning Meditation", emoji: "🧘", type: "binary", completed: true, streak: 14 },
  {
    id: "2",
    name: "Exercise",
    emoji: "💪",
    type: "duration",
    completed: true,
    streak: 7,
    target: 30,
    current: 30,
    unit: "min",
  },
  {
    id: "3",
    name: "Read",
    emoji: "📚",
    type: "duration",
    completed: false,
    streak: 21,
    target: 30,
    current: 15,
    unit: "min",
  },
  {
    id: "4",
    name: "Drink Water",
    emoji: "💧",
    type: "counter",
    completed: false,
    streak: 5,
    target: 8,
    current: 5,
    unit: "glasses",
  },
  { id: "5", name: "Journal", emoji: "✍️", type: "binary", completed: true, streak: 10 },
  {
    id: "6",
    name: "Push-ups",
    emoji: "🔥",
    type: "numeric",
    completed: false,
    streak: 3,
    target: 100,
    current: 50,
    unit: "",
  },
  { id: "7", name: "No Social Media", emoji: "📵", type: "binary", completed: true, streak: 2 },
  { id: "8", name: "Sleep by 11pm", emoji: "😴", type: "binary", completed: false, streak: 0 },
]

export function TodayHabits() {
  const [habits, setHabits] = useState(mockHabits)
  const completedCount = habits.filter((h) => h.completed).length
  const progress = (completedCount / habits.length) * 100

  const toggleHabit = (id: string) => {
    setHabits(habits.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)))
  }

  const incrementCounter = (id: string) => {
    setHabits(
      habits.map((h) => {
        if (h.id === id && h.current !== undefined && h.target !== undefined) {
          const newCurrent = Math.min(h.current + 1, h.target)
          return { ...h, current: newCurrent, completed: newCurrent >= h.target }
        }
        return h
      }),
    )
  }

  const decrementCounter = (id: string) => {
    setHabits(
      habits.map((h) => {
        if (h.id === id && h.current !== undefined) {
          const newCurrent = Math.max(h.current - 1, 0)
          return { ...h, current: newCurrent, completed: false }
        }
        return h
      }),
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Today's Habits</CardTitle>
          <span className="text-sm text-muted-foreground">
            {completedCount}/{habits.length} completed
          </span>
        </div>
        <Progress value={progress} className="h-2 mt-2" />
      </CardHeader>
      <CardContent className="space-y-2">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className={cn(
              "flex items-center justify-between p-3 border border-border transition-colors",
              habit.completed ? "bg-secondary/10 border-secondary/30" : "bg-background",
            )}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{habit.emoji}</span>
              <div>
                <p className={cn("font-medium", habit.completed && "line-through text-muted-foreground")}>
                  {habit.name}
                </p>
                {habit.streak > 0 && (
                  <div className="flex items-center gap-1 text-xs text-primary">
                    <Flame className="w-3 h-3" />
                    <span>{habit.streak} day streak</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Progress for non-binary habits */}
              {habit.type !== "binary" && habit.target && (
                <span className="text-sm text-muted-foreground mr-2">
                  {habit.current}/{habit.target} {habit.unit}
                </span>
              )}

              {/* Counter controls */}
              {habit.type === "counter" && (
                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 bg-transparent"
                    onClick={() => decrementCounter(habit.id)}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 bg-transparent"
                    onClick={() => incrementCounter(habit.id)}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
              )}

              {/* Completion button */}
              <Button
                variant={habit.completed ? "default" : "outline"}
                size="icon"
                className={cn("h-8 w-8", habit.completed && "bg-secondary hover:bg-secondary/90")}
                onClick={() => toggleHabit(habit.id)}
              >
                <Check className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
