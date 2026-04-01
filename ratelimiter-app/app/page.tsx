"use client"

import React from "react"
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Users, 
  Activity, 
  ShieldAlert, 
  CheckCircle2,
  MoreHorizontal,
  ExternalLink,
  Zap,
  Clock
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { UsageChart } from "@/components/charts/usage-chart"
import { EndpointChart } from "@/components/charts/endpoint-chart"
import { formatNumber } from "@/lib/utils"
import Link from "next/link"

import { api } from "@/lib/api"
import { formatDistanceToNow } from "date-fns"

export default function DashboardPage() {
  const [data, setData] = React.useState<any>(null)
  const [logs, setLogs] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    async function fetchData() {
      try {
        const [summary, recentLogs] = await Promise.all([
          api.analytics.getSummary(),
          api.analytics.getLogs()
        ])
        setData(summary)
        setLogs(recentLogs.slice(0, 5))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const stats = [
    {
      title: "Total Requests",
      value: data?.totalRequests || 0,
      change: data?.totalTrend || "0%",
      trend: data?.totalTrend?.startsWith("+") ? "up" : "down",
      icon: Zap,
      description: data?.totalTrend?.includes("new") ? "New requests" : "Vs yesterday"
    },
    {
      title: "Blocked Requests",
      value: data?.blockedRequests || 0,
      change: data?.blockedTrend || "0%",
      trend: data?.blockedTrend?.startsWith("+") ? "down" : "up", // + blocked is BAD (Red)
      icon: ShieldAlert,
      description: data?.blockedTrend?.includes("new") ? "New blocked" : "Vs yesterday"
    },
    {
      title: "Success Rate",
      value: data?.successRate || "100%",
      change: data?.successTrend || "0%",
      trend: data?.successTrend?.startsWith("+") ? "up" : "down", // + success is GOOD (Green)
      icon: Activity,
      description: "Service uptime"
    },
    {
      title: "Avg Latency",
      value: data?.avgLatency || "0ms",
      change: data?.latencyTrend || "0%",
      trend: data?.latencyTrend?.startsWith("+") ? "down" : "up", // + latency is BAD (Red)
      icon: Clock,
      description: "Vs yesterday"
    }
  ]

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-20 w-1/3 bg-white/5 rounded-lg" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-white/5 rounded-lg" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-7">
          <div className="lg:col-span-4 h-[400px] bg-white/5 rounded-lg" />
          <div className="lg:col-span-3 h-[400px] bg-white/5 rounded-lg" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
        <p className="text-muted-foreground">Monitor your API performance and rate limit metrics in real-time.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="group overflow-hidden relative">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="rounded-lg bg-white/5 p-2 transition-colors group-hover:bg-primary/10">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">
                {typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}
              </div>
              <div className="mt-1 flex items-center gap-1">
                <span className={stat.trend === "up" ? "text-emerald-500" : "text-rose-500"}>
                  {stat.trend === "up" ? <ArrowUpRight className="inline h-3 w-3" /> : <ArrowDownRight className="inline h-3 w-3" />}
                  {stat.change}
                </span>
                <span className="text-xs text-muted-foreground">{stat.description}</span>
              </div>
            </CardContent>
            {/* Subtle Gradient Hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        {/* Main Chart */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Requests Over Time</CardTitle>
            <CardDescription>Visualizing traffic patterns across all endpoints.</CardDescription>
          </CardHeader>
          <CardContent>
            <UsageChart data={data?.timeSeries} />
          </CardContent>
        </Card>

        {/* Secondary Chart */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Top Endpoints</CardTitle>
            <CardDescription>Most frequently accessed API routes.</CardDescription>
          </CardHeader>
          <CardContent>
            <EndpointChart data={data?.topEndpoints} />
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Real-time log of the latest API requests.</CardDescription>
          </div>
          <Link href="/logs">
            <Button variant="outline" size="sm">View All Logs</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Endpoint</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                    No activity logs found. Start making requests to see data.
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log: any) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs">{log.endpoint}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono text-[10px]">{log.method}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={log.status >= 200 && log.status < 300 ? "success" : log.status === 429 ? "destructive" : "warning"}
                        className="font-mono"
                      >
                        {log.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground font-mono text-xs">{log.ipAddress || '0.0.0.0'}</TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs">
                      {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
