"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { Plus, Search, Filter, LayoutGrid, List, CalendarIcon, SlidersHorizontal } from "lucide-react"
import Link from "next/link"
import { HabitsList } from "./habits-list"
import { HabitsGrid } from "./habits-grid"
import { HabitsCalendar } from "./habits-calendar"
import { getUserCategories } from "@/actions/habits"
import type { HabitCategory } from "@/lib/types/habit"

export function HabitsPage() {
  const [view, setView] = useState<"list" | "grid" | "calendar">("list")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [categories, setCategories] = useState<HabitCategory[]>([])

  useEffect(() => {
    getUserCategories().then(setCategories)
  }, [])

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Habits</h1>
          <p className="text-muted-foreground">Track and manage your daily habits</p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/habits/new">
            <Plus className="w-4 h-4" />
            New Habit
          </Link>
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search habits..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex gap-2">
          {/* Category Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Filter className="w-4 h-4" />
                {selectedCategory
                  ? categories.find((c) => c.id === selectedCategory)?.name || "All Categories"
                  : "All Categories"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Categories</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSelectedCategory(null)}>All Categories</DropdownMenuItem>
              {categories.map((cat) => (
                <DropdownMenuItem key={cat.id} onClick={() => setSelectedCategory(cat.id)}>
                  <span className="flex items-center gap-2">
                    {cat.icon && <span>{cat.icon}</span>}
                    {cat.name}
                  </span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* View Toggle */}
          <div className="flex border border-border">
            <Button
              variant={view === "list" ? "default" : "ghost"}
              size="icon"
              onClick={() => setView("list")}
              className="rounded-none"
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={view === "grid" ? "default" : "ghost"}
              size="icon"
              onClick={() => setView("grid")}
              className="rounded-none"
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
            <Button
              variant={view === "calendar" ? "default" : "ghost"}
              size="icon"
              onClick={() => setView("calendar")}
              className="rounded-none"
            >
              <CalendarIcon className="w-4 h-4" />
            </Button>
          </div>

          {/* Advanced Settings */}
          <Button variant="outline" size="icon" className="bg-transparent">
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Mode Tabs */}
      <Tabs defaultValue="today" className="w-full">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="all">All Habits</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="mt-4">
          {view === "list" && <HabitsList filter="today" searchQuery={searchQuery} category={selectedCategory} />}
          {view === "grid" && <HabitsGrid filter="today" searchQuery={searchQuery} category={selectedCategory} />}
          {view === "calendar" && <HabitsCalendar />}
        </TabsContent>

        <TabsContent value="all" className="mt-4">
          {view === "list" && <HabitsList filter="all" searchQuery={searchQuery} category={selectedCategory} />}
          {view === "grid" && <HabitsGrid filter="all" searchQuery={searchQuery} category={selectedCategory} />}
          {view === "calendar" && <HabitsCalendar />}
        </TabsContent>

        <TabsContent value="archived" className="mt-4">
          <div className="text-center py-12 text-muted-foreground">No archived habits</div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
