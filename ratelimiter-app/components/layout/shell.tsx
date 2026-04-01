"use client"

import React from "react"
import { Sidebar } from "./sidebar"
import { Navbar } from "./navbar"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isReady, setIsReady] = React.useState(false)
  const isAuthPage = pathname.startsWith("/auth")

  React.useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token && !isAuthPage) {
      window.location.href = '/auth/login'
    } else {
      setIsReady(true)
    }
  }, [isAuthPage])

  if (!isReady) return null

  if (isAuthPage) {
    return (
      <div className="min-h-screen w-full bg-background font-sans text-foreground overflow-y-auto">
        {children}
      </div>
    )
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background font-sans text-foreground">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
