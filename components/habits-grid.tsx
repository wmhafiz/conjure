"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { Check, Flame } from "lucide-react"

interface Habit {
  id: string
  name: string
  emoji: string
  category: string
  type: "binary" | "numeric" | "duration" | "counter" | "progress"
  completed: boolean
  streak: number
  target?: number
  current?: number
  unit?: string
}

const mockHabits: Habit[] = [
  {
    id: "1",
    name: "Morning Meditation",
    emoji: "🧘",
    category: "Wellness",
    type: "binary",
    completed: true,
    streak: 14,
  },
  {
    id: "2",
    name: "Exercise",
    emoji: "💪",
    category: "Health",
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
    category: "Learning",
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
    category: "Health",
    type: "counter",
    completed: false,
    streak: 5,
    target: 8,
    current: 5,
    unit: "glasses",
  },
  { id: "5", name: "Journal", emoji: "✍️", category: "Wellness", type: "binary", completed: true, streak: 10 },
  {
    id: "6",
    name: "Push-ups",
    emoji: "🔥",
    category: "Health",
    type: "numeric",
    completed: false,
    streak: 3,
    target: 100,
    current: 50,
  },
  {
    id: "7",
    name: "No Social Media",
    emoji: "📵",
    category: "Productivity",
    type: "binary",
    completed: true,
    streak: 2,
  },
  { id: "8", name: "Sleep by 11pm", emoji: "😴", category: "Health", type: "binary", completed: false, streak: 0 },
]

interface HabitsGridProps {
  filter: "today" | "all"
  searchQuery: string
  category: string | null
}

export function HabitsGrid({ filter, searchQuery, category }: HabitsGridProps) {
  const [habits, setHabits] = useState(mockHabits)

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch = habit.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !category || habit.category === category
    return matchesSearch && matchesCategory
  })

  const toggleHabit = (id: string) => {
    setHabits(habits.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)))
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredHabits.map((habit) => (
        <Card
          key={habit.id}
          className={cn(
            "bg-card border-border cursor-pointer transition-all hover:border-muted-foreground",
            habit.completed && "bg-secondary/5 border-secondary/30",
          )}
          onClick={() => toggleHabit(habit.id)}
        >
          <CardContent className="p-4 flex flex-col items-center text-center">
            <span className="text-4xl mb-2">{habit.emoji}</span>
            <p className={cn("font-medium text-sm mb-1", habit.completed && "line-through text-muted-foreground")}>
              {habit.name}
            </p>

            {/* Streak */}
            {habit.streak > 0 && (
              <div className="flex items-center gap-1 text-primary text-sm mb-2">
                <Flame className="w-3 h-3" />
                <span className="font-bold">{habit.streak}</span>
              </div>
            )}

            {/* Progress */}
            {habit.type !== "binary" && habit.target && (
              <div className="w-full mb-2">
                <Progress value={((habit.current || 0) / habit.target) * 100} className="h-1.5" />
                <p className="text-xs text-muted-foreground mt-1">
                  {habit.current}/{habit.target} {habit.unit}
                </p>
              </div>
            )}

            {/* Status indicator */}
            <div
              className={cn(
                "w-8 h-8 flex items-center justify-center border",
                habit.completed ? "bg-secondary border-secondary text-secondary-foreground" : "border-border",
              )}
            >
              {habit.completed && <Check className="w-4 h-4" />}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
