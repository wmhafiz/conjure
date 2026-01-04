"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

const categories = ["Fitness", "Learning", "Finance", "Career", "Health", "Relationships", "Personal", "Other"]
const priorities = ["high", "medium", "low"]

const availableHabits = [
  { id: "1", name: "Morning Run", emoji: "🏃" },
  { id: "2", name: "Evening Walk", emoji: "🚶" },
  { id: "3", name: "Read 30 min", emoji: "📚" },
  { id: "4", name: "Duolingo", emoji: "🦉" },
  { id: "5", name: "Track Expenses", emoji: "💰" },
]

export function ObjectiveForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "medium",
    targetValue: "",
    targetUnit: "",
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
    linkedHabits: [] as string[],
  })

  const toggleHabit = (habitId: string) => {
    setFormData((prev) => ({
      ...prev,
      linkedHabits: prev.linkedHabits.includes(habitId)
        ? prev.linkedHabits.filter((id) => id !== habitId)
        : [...prev.linkedHabits, habitId],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/objectives")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Objective Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="e.g., Run 500km this year"
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your objective and why it matters..."
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              rows={3}
            />
          </div>

          {/* Category & Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
              >
                <SelectTrigger className="bg-transparent">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value }))}
              >
                <SelectTrigger className="bg-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((p) => (
                    <SelectItem key={p} value={p} className="capitalize">
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Target */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Target</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="targetValue">Target Value</Label>
              <Input
                id="targetValue"
                type="number"
                placeholder="500"
                value={formData.targetValue}
                onChange={(e) => setFormData((prev) => ({ ...prev, targetValue: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="targetUnit">Unit</Label>
              <Input
                id="targetUnit"
                placeholder="km, books, $, etc."
                value={formData.targetUnit}
                onChange={(e) => setFormData((prev) => ({ ...prev, targetUnit: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">Target Date</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Link Habits */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Link Habits</CardTitle>
          <p className="text-sm text-muted-foreground">Select habits that contribute to this objective</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {availableHabits.map((habit) => (
            <div
              key={habit.id}
              className={cn(
                "flex items-center justify-between p-3 border cursor-pointer transition-colors",
                formData.linkedHabits.includes(habit.id)
                  ? "bg-primary/10 border-primary/30"
                  : "bg-background border-border hover:bg-muted",
              )}
              onClick={() => toggleHabit(habit.id)}
            >
              <div className="flex items-center gap-3">
                <Checkbox checked={formData.linkedHabits.includes(habit.id)} />
                <span className="text-xl">{habit.emoji}</span>
                <span className="font-medium">{habit.name}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1 bg-transparent">
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Create Objective
        </Button>
      </div>
    </form>
  )
}
