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
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const projects = [
  { id: "1", name: "Deep Work", color: "bg-primary" },
  { id: "2", name: "Exercise", color: "bg-secondary" },
  { id: "3", name: "Reading", color: "bg-accent" },
  { id: "4", name: "Learning", color: "bg-chart-4" },
]

const habits = [
  { id: "1", name: "Morning Meditation", emoji: "🧘" },
  { id: "2", name: "Exercise", emoji: "💪" },
  { id: "3", name: "Read", emoji: "📚" },
  { id: "4", name: "Journal", emoji: "✍️" },
]

export function TimeEntryForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    description: "",
    project: "",
    habit: "",
    date: new Date().toISOString().split("T")[0],
    startTime: "",
    endTime: "",
    duration: "",
    billable: false,
    notes: "",
  })

  const [entryMode, setEntryMode] = useState<"duration" | "range">("duration")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/time")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Time Entry Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="What did you work on?"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              required
            />
          </div>

          {/* Project */}
          <div className="space-y-2">
            <Label>Project</Label>
            <Select
              value={formData.project}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, project: value }))}
            >
              <SelectTrigger className="bg-transparent">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    <div className="flex items-center gap-2">
                      <div className={cn("w-3 h-3", project.color)} />
                      {project.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Linked Habit */}
          <div className="space-y-2">
            <Label>Link to Habit (optional)</Label>
            <Select
              value={formData.habit}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, habit: value }))}
            >
              <SelectTrigger className="bg-transparent">
                <SelectValue placeholder="Link to a habit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No linked habit</SelectItem>
                {habits.map((habit) => (
                  <SelectItem key={habit.id} value={habit.id}>
                    {habit.emoji} {habit.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Time Entry */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Time</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Entry Mode Toggle */}
          <div className="flex gap-2">
            <Button
              type="button"
              variant={entryMode === "duration" ? "default" : "outline"}
              onClick={() => setEntryMode("duration")}
              className={entryMode !== "duration" ? "bg-transparent" : ""}
            >
              Enter Duration
            </Button>
            <Button
              type="button"
              variant={entryMode === "range" ? "default" : "outline"}
              onClick={() => setEntryMode("range")}
              className={entryMode !== "range" ? "bg-transparent" : ""}
            >
              Enter Time Range
            </Button>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
            />
          </div>

          {entryMode === "duration" ? (
            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <div className="flex gap-2">
                <Input
                  id="duration"
                  type="text"
                  placeholder="2h 30m or 150"
                  value={formData.duration}
                  onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                />
                <Select defaultValue="minutes">
                  <SelectTrigger className="w-32 bg-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minutes">Minutes</SelectItem>
                    <SelectItem value="hours">Hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData((prev) => ({ ...prev, startTime: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData((prev) => ({ ...prev, endTime: e.target.value }))}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional Options */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Additional Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Billable Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Billable</p>
              <p className="text-sm text-muted-foreground">Mark this time as billable</p>
            </div>
            <Switch
              checked={formData.billable}
              onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, billable: checked }))}
            />
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any additional notes..."
              value={formData.notes}
              onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1 bg-transparent">
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Save Entry
        </Button>
      </div>
    </form>
  )
}
