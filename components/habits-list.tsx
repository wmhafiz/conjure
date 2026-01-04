"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { Check, Flame, MoreHorizontal, Edit, Trash2, Archive, Bell, Plus, Minus } from "lucide-react"
import { HabitDetailModal } from "./habit-detail-modal"

interface Habit {
  id: string
  name: string
  description: string
  emoji: string
  category: string
  type: "binary" | "numeric" | "duration" | "counter" | "progress"
  completed: boolean
  streak: number
  bestStreak: number
  target?: number
  current?: number
  unit?: string
  frequency: string
  tags: string[]
  createdAt: string
}

const mockHabits: Habit[] = [
  {
    id: "1",
    name: "Morning Meditation",
    description: "10 minutes of mindfulness meditation",
    emoji: "🧘",
    category: "Wellness",
    type: "binary",
    completed: true,
    streak: 14,
    bestStreak: 45,
    frequency: "Daily",
    tags: ["morning", "mindfulness"],
    createdAt: "2024-01-01",
  },
  {
    id: "2",
    name: "Exercise",
    description: "Any form of physical activity",
    emoji: "💪",
    category: "Health",
    type: "duration",
    completed: true,
    streak: 7,
    bestStreak: 30,
    target: 30,
    current: 30,
    unit: "min",
    frequency: "Daily",
    tags: ["fitness", "health"],
    createdAt: "2024-01-01",
  },
  {
    id: "3",
    name: "Read",
    description: "Read books or articles",
    emoji: "📚",
    category: "Learning",
    type: "duration",
    completed: false,
    streak: 21,
    bestStreak: 60,
    target: 30,
    current: 15,
    unit: "min",
    frequency: "Daily",
    tags: ["learning", "evening"],
    createdAt: "2024-01-01",
  },
  {
    id: "4",
    name: "Drink Water",
    description: "Stay hydrated throughout the day",
    emoji: "💧",
    category: "Health",
    type: "counter",
    completed: false,
    streak: 5,
    bestStreak: 14,
    target: 8,
    current: 5,
    unit: "glasses",
    frequency: "Daily",
    tags: ["health"],
    createdAt: "2024-01-01",
  },
  {
    id: "5",
    name: "Journal",
    description: "Write daily reflections",
    emoji: "✍️",
    category: "Wellness",
    type: "binary",
    completed: true,
    streak: 10,
    bestStreak: 25,
    frequency: "Daily",
    tags: ["reflection", "evening"],
    createdAt: "2024-01-01",
  },
  {
    id: "6",
    name: "Push-ups",
    description: "Daily push-up challenge",
    emoji: "🔥",
    category: "Health",
    type: "numeric",
    completed: false,
    streak: 3,
    bestStreak: 20,
    target: 100,
    current: 50,
    unit: "",
    frequency: "Daily",
    tags: ["fitness", "challenge"],
    createdAt: "2024-01-01",
  },
  {
    id: "7",
    name: "No Social Media",
    description: "Avoid social media until noon",
    emoji: "📵",
    category: "Productivity",
    type: "binary",
    completed: true,
    streak: 2,
    bestStreak: 10,
    frequency: "Daily",
    tags: ["digital-detox"],
    createdAt: "2024-01-01",
  },
  {
    id: "8",
    name: "Sleep by 11pm",
    description: "Get to bed early for better rest",
    emoji: "😴",
    category: "Health",
    type: "binary",
    completed: false,
    streak: 0,
    bestStreak: 7,
    frequency: "Daily",
    tags: ["sleep", "evening"],
    createdAt: "2024-01-01",
  },
]

interface HabitsListProps {
  filter: "today" | "all"
  searchQuery: string
  category: string | null
}

export function HabitsList({ filter, searchQuery, category }: HabitsListProps) {
  const [habits, setHabits] = useState(mockHabits)
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null)

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch = habit.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !category || habit.category === category
    return matchesSearch && matchesCategory
  })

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
    <>
      <div className="space-y-2">
        {filteredHabits.map((habit) => (
          <Card
            key={habit.id}
            className={cn(
              "bg-card border-border cursor-pointer transition-colors hover:border-muted-foreground",
              habit.completed && "bg-secondary/5 border-secondary/30",
            )}
            onClick={() => setSelectedHabit(habit)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  {/* Emoji and Name */}
                  <span className="text-2xl shrink-0">{habit.emoji}</span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={cn("font-medium", habit.completed && "line-through text-muted-foreground")}>
                        {habit.name}
                      </p>
                      <Badge variant="outline" className="text-xs">
                        {habit.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{habit.description}</p>

                    {/* Progress bar for non-binary habits */}
                    {habit.type !== "binary" && habit.target && (
                      <div className="mt-2 max-w-xs">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>
                            {habit.current}/{habit.target} {habit.unit}
                          </span>
                          <span>{Math.round(((habit.current || 0) / habit.target) * 100)}%</span>
                        </div>
                        <Progress value={((habit.current || 0) / habit.target) * 100} className="h-1.5" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4 shrink-0" onClick={(e) => e.stopPropagation()}>
                  {/* Streak */}
                  {habit.streak > 0 && (
                    <div className="flex items-center gap-1 text-primary">
                      <Flame className="w-4 h-4" />
                      <span className="font-bold">{habit.streak}</span>
                    </div>
                  )}

                  {/* Counter controls */}
                  {habit.type === "counter" && (
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => decrementCounter(habit.id)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => incrementCounter(habit.id)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  )}

                  {/* Complete Button */}
                  <Button
                    variant={habit.completed ? "default" : "outline"}
                    size="icon"
                    className={cn("h-10 w-10", habit.completed && "bg-secondary hover:bg-secondary/90")}
                    onClick={() => toggleHabit(habit.id)}
                  >
                    <Check className="w-5 h-5" />
                  </Button>

                  {/* More Menu */}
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
                        <Bell className="w-4 h-4 mr-2" />
                        Set Reminder
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Archive className="w-4 h-4 mr-2" />
                        Archive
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
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Habit Detail Modal */}
      <HabitDetailModal habit={selectedHabit} onClose={() => setSelectedHabit(null)} />
    </>
  )
}
