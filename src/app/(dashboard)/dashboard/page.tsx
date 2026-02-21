"use client"

import { useEffect, useState } from "react"
import { SummaryCards } from "@/components/dashboard/SummaryCards"
import { DashboardCharts } from "@/components/dashboard/DashboardCharts"
import { RecentActivity } from "@/components/dashboard/RecentActivity"
import { QuickActions } from "@/components/dashboard/QuickActions"

export default function DashboardPage() {
  interface DashboardStats {
    summary: {
      totalInvoices: number
      totalRevenue: number
      paidInvoices: number
      unpaidInvoices: number
      unpaidAmount: number
      overdueinvoices: number
      thisMonthEarnings: number
      totalClients: number
    }
    charts: {
      monthlyRevenue: { name: string; total: number }[]
      statusBreakdown: { name: string; value: number }[]
    }
    recentActivity: Array<{ _id: string; invoice_no?: string; to?: { name?: string }; total?: number; status?: string }>
  }

  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch('/api/dashboard/stats')
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard stats")
        }
        const data = await response.json()
        setStats(data)
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (isLoading) {
    return <div className="p-8 text-center">Loading dashboard...</div>
  }

  if (!stats) {
    return <div className="p-8 text-center">Failed to load dashboard data.</div>
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>

      <SummaryCards data={stats.summary} />

      <DashboardCharts
        monthlyRevenue={stats.charts.monthlyRevenue}
        statusBreakdown={stats.charts.statusBreakdown}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 lg:col-span-5">
          <RecentActivity recentInvoices={stats.recentActivity} />
        </div>
        <div className="col-span-4 lg:col-span-2">
          <QuickActions />
        </div>
      </div>
    </div>
  )
}
