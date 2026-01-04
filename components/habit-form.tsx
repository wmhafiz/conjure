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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { Plus, X, Loader2 } from "lucide-react"
import { createHabit } from "@/actions/habits"
import type { CompletionType } from "@/drizzle/schema/habits"
import type { HabitCategory } from "@/lib/types/habit"

const completionTypes: Array<{
  value: CompletionType
  label: string
  description: string
}> = [
  { value: "binary", label: "Yes/No", description: "Simple completion tracking" },
  { value: "numeric", label: "Numeric", description: "Track a specific number (e.g., 100 push-ups)" },
  { value: "duration", label: "Duration", description: "Track time spent (e.g., 30 minutes)" },
  { value: "counter", label: "Counter", description: "Count occurrences (e.g., 8 glasses of water)" },
  { value: "progress", label: "Progress", description: "Track percentage progress (0-100%)" },
  { value: "text", label: "Text", description: "Free-form notes or journal entries" },
]

const frequencies = [
  { value: "daily", label: "Every day" },
  { value: "weekdays", label: "Weekdays only" },
  { value: "weekends", label: "Weekends only" },
  { value: "custom", label: "Custom days" },
  { value: "interval", label: "Every X days" },
]

const emojis = ["🧘", "💪", "📚", "✍️", "💧", "🔥", "📵", "😴", "🏃", "🎯", "💡", "🎨", "🎵", "🍎", "💰", "❤️"]

interface HabitFormProps {
  categories?: HabitCategory[]
}

export function HabitForm({ categories = [] }: HabitFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    emoji: "🎯",
    category: "",
    completionType: "binary" as CompletionType,
    target: "",
    unit: "",
    frequency: "daily",
    customDays: [] as string[],
    tags: [] as string[],
    reminders: false,
    reminderTime: "09:00",
  })

  const [newTag, setNewTag] = useState("")

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  const toggleDay = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      customDays: prev.customDays.includes(day) ? prev.customDays.filter((d) => d !== day) : [...prev.customDays, day],
    }))
  }

  const addTag = () => {
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, newTag] }))
      setNewTag("")
    }
  }

  const removeTag = (tag: string) => {
    setFormData((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      await createHabit({
        name: formData.name,
        description: formData.description || undefined,
        emoji: formData.emoji,
        categoryId: formData.category || undefined,
        color: undefined,
        completionType: formData.completionType,
        targetValue: formData.target ? Number.parseInt(formData.target, 10) || undefined : undefined,
        unit: formData.unit || undefined,
        frequencyConfig: {
          type: formData.frequency as "daily" | "weekdays" | "weekends" | "custom" | "interval",
        },
        tags: formData.tags,
      })

      router.push("/habits")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create habit")
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Emoji Picker */}
          <div className="space-y-2">
            <Label>Icon</Label>
            <div className="flex flex-wrap gap-2">
              {emojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, emoji }))}
                  className={cn(
                    "w-10 h-10 text-xl flex items-center justify-center border transition-colors",
                    formData.emoji === emoji
                      ? "bg-primary border-primary"
                      : "bg-background border-border hover:bg-muted",
                  )}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Habit Name</Label>
            <Input
              id="name"
              placeholder="e.g., Morning Meditation"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              placeholder="Add notes or instructions for this habit..."
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              rows={3}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
            >
              <SelectTrigger className="bg-transparent">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    <span className="flex items-center gap-2">
                    {cat.icon && <span>{cat.icon}</span>}
                    {cat.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Completion Type */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Completion Type</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs
            value={formData.completionType}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, completionType: value as CompletionType }))}
          >
            <TabsList className="flex flex-wrap h-auto bg-card border border-border">
              {completionTypes.map((type) => (
                <TabsTrigger key={type.value} value={type.value} className="flex-1">
                  {type.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {completionTypes.map((type) => (
              <TabsContent key={type.value} value={type.value} className="mt-4">
                <p className="text-sm text-muted-foreground mb-4">{type.description}</p>

                {type.value !== "binary" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="target">Target</Label>
                      <Input
                        id="target"
                        type="number"
                        placeholder={type.value === "duration" ? "30" : "100"}
                        value={formData.target}
                        onChange={(e) => setFormData((prev) => ({ ...prev, target: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unit">Unit</Label>
                      <Input
                        id="unit"
                        placeholder={type.value === "duration" ? "minutes" : ""}
                        value={formData.unit}
                        onChange={(e) => setFormData((prev) => ({ ...prev, unit: e.target.value }))}
                      />
                    </div>
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Frequency */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Frequency</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select
            value={formData.frequency}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, frequency: value }))}
          >
            <SelectTrigger className="bg-transparent">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {frequencies.map((freq) => (
                <SelectItem key={freq.value} value={freq.value}>
                  {freq.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {formData.frequency === "custom" && (
            <div className="flex gap-2">
              {daysOfWeek.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={cn(
                    "flex-1 py-2 text-sm font-medium border transition-colors",
                    formData.customDays.includes(day)
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-background border-border hover:bg-muted",
                  )}
                >
                  {day}
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tags */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Tags</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input placeholder="Add a tag..." value={newTag} onChange={(e) => setNewTag(e.target.value)} />
            <Button type="button" onClick={addTag} variant="outline" className="bg-transparent">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-secondary/20 text-secondary text-sm"
                >
                  {tag}
                  <button type="button" onClick={() => removeTag(tag)} className="hover:text-destructive">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Reminders */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Reminders</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Enable Reminders</p>
              <p className="text-sm text-muted-foreground">Get notified to complete this habit</p>
            </div>
            <Switch
              checked={formData.reminders}
              onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, reminders: checked }))}
            />
          </div>

          {formData.reminders && (
            <div className="space-y-2">
              <Label htmlFor="reminderTime">Reminder Time</Label>
              <Input
                id="reminderTime"
                type="time"
                value={formData.reminderTime}
                onChange={(e) => setFormData((prev) => ({ ...prev, reminderTime: e.target.value }))}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submit */}
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}
      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1 bg-transparent" disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Creating...
            </>
          ) : (
            "Create Habit"
          )}
        </Button>
      </div>
    </form>
  )
}
