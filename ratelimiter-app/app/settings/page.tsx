"use client"

import React, { useState, useEffect } from "react"
import { User, Bell, Shield, Key, Moon, Sun, ChevronRight, Save, UserCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

import { useTheme } from "@/components/theme-provider"

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null)
  const { theme, setTheme } = useTheme()
  
  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleSave = () => {
    toast.success("Settings saved", {
      description: "Your profile has been updated successfully.",
    })
  }

  if (!user) return null

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and API configurations.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-[200px_1fr]">
        <aside className="flex flex-col gap-2">
          <Button variant="secondary" className="justify-start gap-2 h-9 p-3">
            <User className="h-4 w-4" />
            Profile
          </Button>
          <Button variant="ghost" className="justify-start gap-2 h-9 p-3 text-muted-foreground hover:text-white">
            <Bell className="h-4 w-4" />
            Notifications
          </Button>
          <Button variant="ghost" className="justify-start gap-2 h-9 p-3 text-muted-foreground hover:text-white">
            <Shield className="h-4 w-4" />
            Security
          </Button>
          <Button variant="ghost" className="justify-start gap-2 h-9 p-3 text-muted-foreground hover:text-white">
            <Key className="h-4 w-4" />
            Billing
          </Button>
        </aside>

        <div className="space-y-6">
          {/* Profile Section */}
          <Card>
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>This information will be displayed on your personal profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-6 pb-4">
                <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center border-4 border-white/5 shadow-xl">
                  <UserCircle className="h-12 w-12 text-zinc-950" />
                </div>
                <div className="space-y-2">
                  <Button variant="outline" size="sm">Change Avatar</Button>
                  <p className="text-xs text-muted-foreground">JPG, GIF or PNG. Max size 2MB.</p>
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input defaultValue={user.name} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input defaultValue={user.email} disabled />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Bio</label>
                <textarea 
                  className="w-full min-h-[100px] rounded-md border border-white/10 bg-white/5 p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                  placeholder="Tell us a little about yourself..."
                />
              </div>
            </CardContent>
            <CardFooter className="border-t border-white/5 bg-white/2 pt-6">
              <Button onClick={handleSave} className="gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>

          {/* Account Plan */}
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Subscription Plan</CardTitle>
                  <CardDescription>You are currently on the Pro plan.</CardDescription>
                </div>
                <Badge className="bg-primary text-primary-foreground">Pro</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Requests per month</span>
                  <span className="font-medium text-white">100k / month</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3" />
                </div>
                <Button variant="outline" className="w-full gap-2">
                  Upgrade Plan
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Theme Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize how LimitLess looks on your device.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-white/5">
                    {theme === 'dark' ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-yellow-500" />}
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-sm font-medium">Theme Mode</span>
                    <p className="text-xs text-muted-foreground">Switch between light and dark mode.</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 p-1 bg-white/5 rounded-full border border-white/10">
                  <Button 
                    variant={theme === 'light' ? 'secondary' : 'ghost'} 
                    size="sm" 
                    className="h-8 w-8 p-0 rounded-full"
                    onClick={() => setTheme('light')}
                  >
                    <Sun className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant={theme === 'dark' ? 'secondary' : 'ghost'} 
                    size="sm" 
                    className="h-8 w-8 p-0 rounded-full"
                    onClick={() => setTheme('dark')}
                  >
                    <Moon className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
