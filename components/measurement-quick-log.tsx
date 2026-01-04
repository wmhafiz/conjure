"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface MeasurementQuickLogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const measurementTypes = [
  { id: "1", name: "Weight", emoji: "⚖️", unit: "kg", type: "number" },
  { id: "2", name: "Blood Pressure", emoji: "❤️", unit: "mmHg", type: "text" },
  { id: "3", name: "Daily Steps", emoji: "👟", unit: "steps", type: "number" },
  { id: "4", name: "Sleep Quality", emoji: "😴", unit: "/10", type: "scale" },
  { id: "5", name: "Mood", emoji: "🙂", unit: "/10", type: "scale" },
  { id: "6", name: "Body Fat", emoji: "📊", unit: "%", type: "number" },
]

export function MeasurementQuickLog({ open, onOpenChange }: MeasurementQuickLogProps) {
  const [selectedType, setSelectedType] = useState("")
  const [value, setValue] = useState("")
  const [scaleValue, setScaleValue] = useState(5)

  const selectedMeasurement = measurementTypes.find((m) => m.id === selectedType)

  const handleSubmit = () => {
    // In real app, save measurement
    onOpenChange(false)
    setSelectedType("")
    setValue("")
    setScaleValue(5)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Quick Log Measurement</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Measurement Type Selection */}
          <div className="space-y-2">
            <Label>Measurement Type</Label>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="bg-transparent">
                <SelectValue placeholder="Select measurement" />
              </SelectTrigger>
              <SelectContent>
                {measurementTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id}>
                    <span className="flex items-center gap-2">
                      {type.emoji} {type.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Value Input */}
          {selectedMeasurement && (
            <div className="space-y-2">
              <Label>Value</Label>
              {selectedMeasurement.type === "scale" ? (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setScaleValue(num)}
                        className={cn(
                          "w-8 h-8 text-sm font-medium border transition-colors",
                          scaleValue === num
                            ? "bg-primary border-primary text-primary-foreground"
                            : "bg-background border-border hover:bg-muted",
                        )}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <p className="text-center text-2xl font-bold">{scaleValue}/10</p>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    type={selectedMeasurement.type === "number" ? "number" : "text"}
                    placeholder={`Enter ${selectedMeasurement.name.toLowerCase()}`}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="flex-1"
                  />
                  <span className="flex items-center px-3 bg-muted text-muted-foreground text-sm">
                    {selectedMeasurement.unit}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Quick Select for common values */}
          {selectedMeasurement && selectedMeasurement.type === "number" && (
            <div className="flex gap-2 flex-wrap">
              {selectedMeasurement.name === "Daily Steps" && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setValue("5000")}
                    className={cn("bg-transparent", value === "5000" && "bg-primary text-primary-foreground")}
                  >
                    5,000
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setValue("8000")}
                    className={cn("bg-transparent", value === "8000" && "bg-primary text-primary-foreground")}
                  >
                    8,000
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setValue("10000")}
                    className={cn("bg-transparent", value === "10000" && "bg-primary text-primary-foreground")}
                  >
                    10,000
                  </Button>
                </>
              )}
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1" disabled={!selectedType}>
              Log Measurement
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
