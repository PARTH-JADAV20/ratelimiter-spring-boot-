"use client"

import React, { useState } from "react"
import { 
  Search, 
  Filter, 
  Calendar, 
  Download, 
  ChevronLeft, 
  RefreshCw,
  Eye,
  Shield as Github
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { formatDistanceToNow } from "date-fns"
import { toast } from "sonner"

import { api } from "@/lib/api"

export default function LogsPage() {
  const [logs, setLogs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const fetchLogs = async () => {
    try {
      const data = await api.analytics.getLogs()
      setLogs(data)
    } catch (err) {
      toast.error("Failed to load logs")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchLogs()
  }, [])

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.endpoint.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "success" && log.status < 400) ||
                         (statusFilter === "error" && log.status >= 400)
    return matchesSearch && matchesStatus
  })

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-48 bg-white/5 rounded" />
        <div className="h-96 bg-white/5 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Logs</h1>
          <p className="text-muted-foreground">Detailed history of all incoming API requests and their outcomes.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2" onClick={fetchLogs}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  placeholder="Search endpoint..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 border border-white/10">
                <Github className="h-4 w-4" />
              </div>
              <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 p-1">
                <Button 
                  variant={statusFilter === "all" ? "secondary" : "ghost"} 
                  size="sm"
                  onClick={() => setStatusFilter("all")}
                  className="h-8 py-0"
                >
                  All
                </Button>
                <Button 
                  variant={statusFilter === "success" ? "secondary" : "ghost"} 
                  size="sm"
                  onClick={() => setStatusFilter("success")}
                  className="h-8 py-0"
                >
                  Success
                </Button>
                <Button 
                  variant={statusFilter === "error" ? "secondary" : "ghost"} 
                  size="sm"
                  onClick={() => setStatusFilter("error")}
                  className="h-8 py-0"
                >
                  Errors
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                  </TableCell>
                  <TableCell className="font-mono text-xs max-w-[200px] truncate">{log.endpoint}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono text-[10px]">{log.method}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant={log.status < 400 ? "success" : log.status === 429 ? "destructive" : "warning"}
                    >
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground font-mono text-xs">{log.ipAddress || '0.0.0.0'}</TableCell>
                </TableRow>
              ))}
              {filteredLogs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No logs found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
