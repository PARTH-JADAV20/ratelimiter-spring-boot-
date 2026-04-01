"use client"

import React from "react"
import { Bell, Search, User, Key as KeyIcon, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

import { useRouter } from "next/navigation"

export function Navbar() {
  const [user, setUser] = React.useState<any>(null)
  const router = useRouter()

  React.useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    router.push('/auth/login')
  }

  return (
    <header className="relative z-50 flex h-16 items-center justify-between border-b border-border bg-background/50 px-8 backdrop-blur-xl">
      <div className="flex w-full max-w-sm items-center space-x-2">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search API endpoints..." 
            className="pl-10 bg-muted/50 border-border focus:bg-muted transition-all text-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-sm font-medium">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-foreground">System Live</span>
        </div>

        <Button variant="ghost" size="icon" className="relative hover:bg-muted">
          <Bell className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-primary" />
        </Button>

        <div className="h-8 w-[1px] bg-border" />

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end mr-1">
            <span className="text-xs font-semibold text-foreground">{user?.name || "Guest"}</span>
            <span className="text-[10px] text-muted-foreground">Pro Plan</span>
          </div>
          <div className="relative group cursor-pointer">
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center border-2 border-border shadow-lg group-hover:scale-105 transition-all">
              <User className="h-5 w-5 text-primary-foreground" />
            </div>
            
            {/* Improved Dropdown Overlay with Hover Bridge */}
            <div className="absolute right-0 top-full pt-1 z-[999] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
              {/* Bridge to keep menu open while moving mouse */}
              <div className="absolute -top-4 right-0 h-4 w-32" />
              
              <div className="w-52 overflow-hidden rounded-xl border border-border bg-popover shadow-2xl backdrop-blur-xl">
                <div className="bg-muted p-3 pointer-events-none border-b border-border">
                  <p className="text-xs font-medium text-foreground truncate">{user?.name}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{user?.email}</p>
                </div>
                <div className="p-1.5">
                  <button 
                    onClick={() => router.push('/settings')}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <User className="h-4 w-4" />
                    Profile Settings
                  </button>
                  <button 
                    onClick={() => router.push('/keys')}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <KeyIcon className="h-4 w-4" />
                    API Management
                  </button>
                  <div className="my-1 border-t border-border" />
                  <button 
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
