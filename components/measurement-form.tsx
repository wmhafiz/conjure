"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

const categories = ["Body", "Health", "Fitness", "Wellness", "Custom"]
const measurementTypes = [
  { value: "number", label: "Numeric", description: "Any number value" },
  { value: "scale", label: "Scale (1-10)", description: "Rating scale" },
  { value: "text", label: "Text", description: "Notes or descriptions" },
  { value: "binary", label: "Yes/No", description: "Boolean value" },
]

const emojis = ["⚖️", "❤️", "👟", "😴", "🙂", "📊", "💪", "🧠", "🍎", "💤", "🩺", "🏃"]

export function MeasurementForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    emoji: "📊",
    category: "",
    type: "number",
    unit: "",
    goal: "",
    goalDirection: "down",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/measurements")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Measurement Details</CardTitle>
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
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="e.g., Weight, Blood Pressure, Mood"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              required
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
        </CardContent>
      </Card>

      {/* Measurement Type */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Type & Unit</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Type Selection */}
          <div className="grid grid-cols-2 gap-3">
            {measurementTypes.map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, type: type.value }))}
                className={cn(
                  "p-4 border text-left transition-colors",
                  formData.type === type.value
                    ? "bg-primary/10 border-primary"
                    : "bg-background border-border hover:bg-muted",
                )}
              >
                <p className="font-medium">{type.label}</p>
                <p className="text-sm text-muted-foreground">{type.description}</p>
              </button>
            ))}
          </div>

          {/* Unit (for numeric types) */}
          {formData.type === "number" && (
            <div className="space-y-2">
              <Label htmlFor="unit">Unit</Label>
              <Input
                id="unit"
                placeholder="e.g., kg, lbs, %, steps"
                value={formData.unit}
                onChange={(e) => setFormData((prev) => ({ ...prev, unit: e.target.value }))}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Goal (Optional) */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Goal (Optional)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="goal">Target Value</Label>
              <Input
                id="goal"
                placeholder="e.g., 70"
                value={formData.goal}
                onChange={(e) => setFormData((prev) => ({ ...prev, goal: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Goal Direction</Label>
              <Select
                value={formData.goalDirection}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, goalDirection: value }))}
              >
                <SelectTrigger className="bg-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="down">Lower is better</SelectItem>
                  <SelectItem value="up">Higher is better</SelectItem>
                  <SelectItem value="maintain">Maintain value</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1 bg-transparent">
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          Create Measurement
        </Button>
      </div>
    </form>
  )
}
