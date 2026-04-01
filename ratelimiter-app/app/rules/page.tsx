"use client"

import React, { useState } from "react"
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  MoreVertical,
  ShieldCheck,
  ShieldOff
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
import { Modal } from "@/components/ui/modal"
import { toast } from "sonner"

const initialRules = [
  { id: "1", user: "Acme Corp", limit: 5000, window: "1h", status: "active", createdAt: "2024-03-20" },
  { id: "2", user: "Global Tech", limit: 10000, window: "24h", status: "active", createdAt: "2024-03-18" },
  { id: "3", user: "Startup Inc", limit: 100, window: "1m", status: "inactive", createdAt: "2024-03-15" },
  { id: "4", user: "Dev Studio", limit: 2500, window: "1h", status: "active", createdAt: "2024-03-10" },
]

import { api } from "@/lib/api"

export default function RulesPage() {
  const [rules, setRules] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const [newRule, setNewRule] = useState({
    name: "",
    limitCount: 1000,
    timeWindow: 60
  })

  const fetchRules = async () => {
    try {
      const data = await api.rules.getAll()
      setRules(data)
    } catch (err) {
      toast.error("Failed to load rules")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchRules()
  }, [])

  const filteredRules = rules.filter(rule => 
    rule.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleStatus = async (id: number) => {
    try {
      const updated = await api.rules.toggle(id)
      setRules(rules.map(r => r.id === id ? updated : r))
      toast.success("Rule status updated")
    } catch (err) {
      toast.error("Failed to update status")
    }
  }

  const handleDelete = async (id: number) => {
    try {
        await api.rules.delete(id)
        setRules(rules.filter(r => r.id !== id))
        toast.success("Rule deleted")
    } catch (err) {
        toast.error("Failed to delete rule")
    }
  }

  const handleCreate = async () => {
    try {
      const created = await api.rules.create(newRule)
      setRules([...rules, created])
      toast.success("New rule created successfully")
      setIsModalOpen(false)
      setNewRule({ name: "", limitCount: 1000, timeWindow: 60 })
    } catch (err) {
      toast.error("Failed to create rule")
    }
  }

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-48 bg-white/5 rounded" />
        <div className="h-64 bg-white/5 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Rate Limit Rules</h1>
          <p className="text-muted-foreground">Manage and configure API consumption limits.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Rule
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Active Policies</CardTitle>
              <CardDescription>A list of all configured rate limiting policies.</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search rules..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rule Name</TableHead>
                <TableHead>Limit Count</TableHead>
                <TableHead>Time Window</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRules.map((rule) => (
                <TableRow key={rule.id}>
                  <TableCell className="font-medium">{rule.name}</TableCell>
                  <TableCell className="font-mono">{rule.limitCount.toLocaleString()}</TableCell>
                  <TableCell className="text-muted-foreground">{rule.timeWindow}s</TableCell>
                  <TableCell>
                    <Badge 
                      variant={rule.enabled ? "success" : "secondary"}
                    >
                      {rule.enabled ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => toggleStatus(rule.id)}
                        title={rule.enabled ? "Disable" : "Enable"}
                      >
                        {rule.enabled ? <ShieldOff className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(rule.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredRules.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No rules found. Create your first rule to start limiting traffic.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Rule Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Create New Rule"
        description="Define a new rate limit policy for your API."
      >
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Policy Name</label>
            <Input 
                placeholder="e.g. Free Tier" 
                value={newRule.name}
                onChange={(e) => setNewRule({...newRule, name: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Limit Count</label>
              <Input 
                type="number" 
                placeholder="5000" 
                value={newRule.limitCount}
                onChange={(e) => setNewRule({...newRule, limitCount: parseInt(e.target.value)})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Time Window (Seconds)</label>
              <Input 
                type="number" 
                placeholder="60" 
                value={newRule.timeWindow}
                onChange={(e) => setNewRule({...newRule, timeWindow: parseInt(e.target.value)})}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Create Rule</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
