"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Download, TrendingUp, Clock, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"

const monthlyTrend = [
  { month: "Jan", hours: 142 },
  { month: "Feb", hours: 156 },
  { month: "Mar", hours: 138 },
  { month: "Apr", hours: 165 },
  { month: "May", hours: 148 },
  { month: "Jun", hours: 172 },
]

const summaryStats = [
  { label: "Total Hours", value: "921h", subtext: "this year", icon: Clock },
  { label: "Avg Daily", value: "4.2h", subtext: "tracked", icon: TrendingUp },
  { label: "Billable", value: "340h", subtext: "$17,000", icon: DollarSign },
]

export function TimeReports() {
  const [dateRange, setDateRange] = useState("month")
  const maxHours = Math.max(...monthlyTrend.map((m) => m.hours))

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-40 bg-transparent">
            <Calendar className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export CSV
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {summaryStats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.subtext}</p>
                </div>
                <div className="p-2 bg-primary/10">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Monthly Trend Chart */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Monthly Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-4 h-48">
            {monthlyTrend.map((month, index) => {
              const heightPercentage = (month.hours / maxHours) * 100
              const isCurrentMonth = index === monthlyTrend.length - 1

              return (
                <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="relative w-full h-36 flex items-end">
                    <div
                      className={cn("w-full transition-all", isCurrentMonth ? "bg-primary" : "bg-primary/40")}
                      style={{ height: `${heightPercentage}%` }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">{month.month}</p>
                    <p className="text-sm font-medium">{month.hours}h</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Breakdown Table */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Detailed Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Project</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Hours</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Entries</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Billable</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary" />
                      Deep Work
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 font-medium">72h</td>
                  <td className="text-right py-3 px-4 text-muted-foreground">45</td>
                  <td className="text-right py-3 px-4 font-medium">72h</td>
                  <td className="text-right py-3 px-4 text-secondary font-medium">$3,600</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-secondary" />
                      Exercise
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 font-medium">21h</td>
                  <td className="text-right py-3 px-4 text-muted-foreground">28</td>
                  <td className="text-right py-3 px-4 font-medium">0h</td>
                  <td className="text-right py-3 px-4 text-muted-foreground">-</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-accent" />
                      Reading
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 font-medium">28h</td>
                  <td className="text-right py-3 px-4 text-muted-foreground">30</td>
                  <td className="text-right py-3 px-4 font-medium">0h</td>
                  <td className="text-right py-3 px-4 text-muted-foreground">-</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-chart-4" />
                      Learning
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 font-medium">19h</td>
                  <td className="text-right py-3 px-4 text-muted-foreground">22</td>
                  <td className="text-right py-3 px-4 font-medium">0h</td>
                  <td className="text-right py-3 px-4 text-muted-foreground">-</td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="bg-muted/20">
                  <td className="py-3 px-4 font-bold">Total</td>
                  <td className="text-right py-3 px-4 font-bold">140h</td>
                  <td className="text-right py-3 px-4 font-bold">125</td>
                  <td className="text-right py-3 px-4 font-bold">72h</td>
                  <td className="text-right py-3 px-4 font-bold text-secondary">$3,600</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
