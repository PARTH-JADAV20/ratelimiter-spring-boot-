"use client"

import React, { useState } from "react"
import { 
  Key, 
  Copy, 
  RefreshCw, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  Shield as Github
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Modal } from "@/components/ui/modal"
import { toast } from "sonner"

import { api } from "@/lib/api"

export default function KeysPage() {
  const [showKey, setShowKey] = useState(false)
  const [apiKey, setApiKey] = useState("")
  const [stats, setStats] = useState<any>(null)
  const [isRegenModalOpen, setIsRegenModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      const [summary] = await Promise.all([
        api.analytics.getSummary()
      ])
      setStats(summary)
      const key = localStorage.getItem('apiKey') || ""
      setApiKey(key)
    } catch (err) {
      toast.error("Failed to load data")
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    fetchData()
  }, [])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey)
    toast.success("API key copied to clipboard", {
      description: "Keep it safe and secret.",
    })
  }

  const regenerateKey = async () => {
    try {
      const newKey = await api.auth.regenerateKey()
      setApiKey(newKey)
      localStorage.setItem('apiKey', newKey)
      toast.success("API key regenerated", {
        description: "Your previous key is now invalid.",
      })
    } catch (err) {
      toast.error("Failed to regenerate key")
    } finally {
      setIsRegenModalOpen(false)
    }
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Management</h1>
        <p className="text-muted-foreground">Manage your access keys and integration settings.</p>
      </div>

      <div className="grid gap-6">
        {/* Main API Key Card */}
        <Card className="overflow-hidden border-primary/20 bg-primary/5">
          <CardHeader className="flex flex-row items-center border-b border-white/5 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 mr-4">
              <Key className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle>Production API Key</CardTitle>
              <CardDescription>This key grants full access to your API resources.</CardDescription>
            </div>
            <div className="ml-auto">
              <Badge variant="success">Active</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Input 
                    type={showKey ? "text" : "password"} 
                    value={apiKey} 
                    readOnly
                    className="pr-12 font-mono text-sm tracking-wider"
                  />
                  <button 
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-white transition-colors"
                  >
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <Button variant="outline" onClick={copyToClipboard} className="gap-2">
                  <Copy className="h-4 w-4" />
                  Copy
                </Button>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="h-3 w-3 text-emerald-500" />
                <span>Last used 2 minutes ago from 192.168.1.1</span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-white/5 border-t border-white/5 px-6 py-4">
            <div className="flex w-full items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Updated on March 28, 2024
              </p>
              <Button 
                variant="destructive" 
                size="sm" 
                className="gap-2"
                onClick={() => setIsRegenModalOpen(true)}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Regenerate Key
              </Button>
            </div>
          </CardFooter>
        </Card>

        {/* Usage Limits Card */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Current Plan Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Monthly Requests</span>
                  <span className="font-medium text-white">{stats?.totalRequests || 0} / 100,000</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                  <div 
                    className="h-full bg-primary" 
                    style={{ width: `${Math.min(((stats?.totalRequests || 0) / 100000) * 100, 100)}%` }} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Rate Limit Hits</span>
                  <span className="font-medium text-white">{stats?.blockedRequests || 0}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                  <div 
                    className="h-full bg-purple-500" 
                    style={{ width: `${Math.min(((stats?.blockedRequests || 0) / 1000) * 100, 100)}%` }} 
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-white/5 pt-4">
              <Button variant="ghost" size="sm" className="w-full gap-2">
                Manage Billing <ExternalLink className="h-3 w-3" />
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Integration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/5 p-3 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 border border-white/10">
                  <Github className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Next.js Example</p>
                  <p className="text-xs text-muted-foreground">Copy pre-configured starter kit.</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/5 p-3 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 border border-white/10">
                  <div className="text-[10px] font-bold text-emerald-500">API</div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Documentation</p>
                  <p className="text-xs text-muted-foreground">Full API reference and guides.</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Regenerate Confirmation Modal */}
      <Modal
        isOpen={isRegenModalOpen}
        onClose={() => setIsRegenModalOpen(false)}
        title="Regenerate API Key?"
        description="This action will instantly revoke your current API key. Any applications using this key will immediately lose access."
      >
        <div className="space-y-4 pt-4">
          <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 flex gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
            <p className="text-sm text-destructive font-medium leading-tight">
              You cannot undo this action. Your previous key will be permanently disabled.
            </p>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setIsRegenModalOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={regenerateKey}>I understand, regenerate key</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
