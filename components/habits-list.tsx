"use client"

import { useEffect, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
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
import { Check, Flame, MoreHorizontal, Edit, Trash2, Archive, Bell, Plus, Minus, Loader2 } from "lucide-react"
import { HabitDetailModal } from "./habit-detail-modal"
import { getHabitsForToday } from "@/actions/habits"
import { completeHabit, uncompleteHabit, incrementHabitCounter, setHabitValue } from "@/actions/completions"
import { archiveHabit, deleteHabit } from "@/actions/habits"
import type { CompletionType } from "@/drizzle/schema/habits"

interface HabitDisplay {
  id: string
  name: string
  description: string | null
  emoji: string
  category: string | null
  completionType: CompletionType
  todayCompleted: boolean
  todayValue: number | null
  targetValue: number | null
  unit: string | null
  tags: string[]
  // Streak info would be added via streak queries
  currentStreak?: number
  bestStreak?: number
}

interface HabitsListProps {
  filter: "today" | "all"
  searchQuery: string
  category: string | null
}

export function HabitsList({ filter, searchQuery, category }: HabitsListProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [habits, setHabits] = useState<HabitDisplay[]>([])
  const [selectedHabit, setSelectedHabit] = useState<HabitDisplay | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHabits()
  }, [filter, searchQuery, category])

  const loadHabits = () => {
    setLoading(true)
    startTransition(async () => {
      const filters: { search?: string; category?: string | null } = {}
      if (searchQuery) filters.search = searchQuery
      if (category) filters.category = category

      const data = await getHabitsForToday(undefined, filters)
      setHabits(data as HabitDisplay[])
      setLoading(false)
    })
  }

  const filteredHabits = habits.filter((habit) => {
    const matchesSearch = !searchQuery || habit.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !category || habit.category === category
    return matchesSearch && matchesCategory
  })

  const toggleHabit = async (id: string, completed: boolean) => {
    startTransition(async () => {
      try {
        if (completed) {
          await uncompleteHabit(id)
        } else {
          await completeHabit(id)
        }
        // Reload habits to update UI
        loadHabits()
      } catch (error) {
        console.error("Failed to toggle habit:", error)
      }
    })
  }

  const incrementCounter = async (id: string, currentValue: number | null) => {
    startTransition(async () => {
      try {
        await incrementHabitCounter(id, 1)
        loadHabits()
      } catch (error) {
        console.error("Failed to increment counter:", error)
      }
    })
  }

  const decrementCounter = async (id: string, currentValue: number | null) => {
    startTransition(async () => {
      try {
        if (currentValue && currentValue > 0) {
          await setHabitValue(id, currentValue - 1)
          loadHabits()
        }
      } catch (error) {
        console.error("Failed to decrement counter:", error)
      }
    })
  }

  const handleArchive = async (id: string) => {
    startTransition(async () => {
      try {
        await archiveHabit(id)
        loadHabits()
      } catch (error) {
        console.error("Failed to archive habit:", error)
      }
    })
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this habit? This cannot be undone.")) {
      return
    }
    startTransition(async () => {
      try {
        await deleteHabit(id)
        loadHabits()
      } catch (error) {
        console.error("Failed to delete habit:", error)
      }
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (filteredHabits.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          {searchQuery || category
            ? "No habits found matching your filters."
            : "No habits yet. Create your first habit to get started!"}
        </p>
      </div>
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
              habit.todayCompleted && "bg-secondary/5 border-secondary/30",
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
                      <p className={cn("font-medium", habit.todayCompleted && "line-through text-muted-foreground")}>
                        {habit.name}
                      </p>
                      {habit.category && (
                        <Badge variant="outline" className="text-xs">
                          {habit.category}
                        </Badge>
                      )}
                      {habit.currentStreak !== undefined && habit.currentStreak > 0 && (
                        <div className="flex items-center gap-1 text-primary">
                          <Flame className="w-3 h-3" />
                          <span className="text-xs font-bold">{habit.currentStreak}</span>
                        </div>
                      )}
                    </div>
                    {habit.description && (
                      <p className="text-sm text-muted-foreground truncate">{habit.description}</p>
                    )}

                    {/* Progress bar for non-binary habits with target */}
                    {habit.completionType !== "binary" &&
                        habit.completionType !== "text" &&
                        habit.targetValue && (
                      <div className="mt-2 max-w-xs">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>
                            {habit.todayValue || 0}/{habit.targetValue} {habit.unit || ""}
                          </span>
                          <span>
                            {Math.round(((habit.todayValue || 0) / habit.targetValue) * 100)}%
                          </span>
                        </div>
                        <Progress value={((habit.todayValue || 0) / habit.targetValue) * 100} className="h-1.5" />
                      </div>
                    )}

                    {/* Tags */}
                    {habit.tags && habit.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {habit.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4 shrink-0" onClick={(e) => e.stopPropagation()}>
                  {/* Counter controls for counter type */}
                  {habit.completionType === "counter" && (
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => decrementCounter(habit.id, habit.todayValue)}
                        disabled={isPending}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-sm font-medium w-8 text-center">
                        {habit.todayValue || 0}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => incrementCounter(habit.id, habit.todayValue)}
                        disabled={isPending}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  )}

                  {/* Complete Button - not for text type */}
                  {habit.completionType !== "text" && (
                    <Button
                      variant={habit.todayCompleted ? "default" : "outline"}
                      size="icon"
                      className={cn("h-10 w-10", habit.todayCompleted && "bg-secondary hover:bg-secondary/90")}
                      onClick={() => toggleHabit(habit.id, habit.todayCompleted)}
                      disabled={isPending}
                    >
                      <Check className="w-5 h-5" />
                    </Button>
                  )}

                  {/* More Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" disabled={isPending}>
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => router.push(`/habits/${habit.id}/edit`)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Bell className="w-4 h-4 mr-2" />
                        Set Reminder
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleArchive(habit.id)}>
                        <Archive className="w-4 h-4 mr-2" />
                        Archive
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(habit.id)}
                      >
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
      <HabitDetailModal
        habit={selectedHabit}
        onClose={() => setSelectedHabit(null)}
        onUpdate={loadHabits}
      />
    </>
  )
}
