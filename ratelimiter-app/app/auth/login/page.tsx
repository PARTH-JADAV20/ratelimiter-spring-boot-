"use client"

import React from "react"
import Link from "next/link"
import { Zap, Shield as Github, ArrowRight, ShieldCheck, Mail, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { api } from "@/lib/api"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full overflow-hidden">
      {/* Left Side: Branding / Illustration */}
      <div className="relative hidden w-1/2 flex-col bg-zinc-950 p-12 text-white lg:flex border-r border-white/5 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05),transparent)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
        
        <Link href="/" className="relative z-20 flex items-center gap-2 text-2xl font-bold tracking-tight">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Zap className="h-6 w-6 text-primary-foreground" />
          </div>
          LimitLess
        </Link>
        
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-4">
            <p className="text-3xl font-medium leading-tight tracking-tight max-w-md">
              "The most intuitive rate limiting and analytics engine I've ever integrated."
            </p>
            <footer className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-purple-500 border border-white/10" />
              <div>
                <p className="font-semibold">Sarah Jenkins</p>
                <p className="text-sm text-muted-foreground italic">CTO @ InnovateFlow</p>
              </div>
            </footer>
          </blockquote>
        </div>

        {/* Decorative Grid Bubbles */}
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none">
           <div className="grid grid-cols-6 gap-8">
             {[...Array(36)].map((_, i) => (
               <div key={i} className="h-1 w-1 rounded-full bg-white" />
             ))}
           </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="flex w-full flex-col justify-center bg-zinc-950 p-6 lg:w-1/2 lg:p-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 h-64 w-64 bg-primary/5 blur-[100px] -z-10 rounded-full" />
        <div className="absolute bottom-0 left-0 h-96 w-96 bg-purple-500/5 blur-[120px] -z-10 rounded-full" />
        
        <div className="mx-auto w-full max-w-sm space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
            <p className="text-muted-foreground">Enter your credentials to access your dashboard.</p>
          </div>

          <div className="space-y-4">
            <Button variant="outline" className="w-full gap-2 h-11 border-white/10 bg-white/5 hover:bg-white/10 transition-all">
              <Github className="h-5 w-5" />
              Continue with GitHub
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/5" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-zinc-950 px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <form className="space-y-4" onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget as HTMLFormElement);
              const data = Object.fromEntries(formData.entries());
              
              try {
                const response = await api.auth.login(data);
                localStorage.setItem('token', response.token);
                localStorage.setItem('user', JSON.stringify(response));
                localStorage.setItem('apiKey', response.apiKey);
                window.location.href = '/';
              } catch (err: any) {
                alert(err.message);
              }
            }}>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    name="email"
                    placeholder="name@example.com" 
                    type="email" 
                    required
                    className="pl-10 h-11 bg-white/5 border-white/10 ring-offset-zinc-950 focus-visible:ring-primary/50" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium leading-none" htmlFor="password">Password</label>
                  <Link href="/auth/forgot" className="text-xs text-primary hover:underline">Forgot password?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    name="password"
                    type="password" 
                    placeholder="••••••••"
                    required
                    className="pl-10 h-11 bg-white/5 border-white/10 ring-offset-zinc-950 focus-visible:ring-primary/50" 
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-11 mt-2 text-base font-semibold group shadow-[0_0_20px_rgba(var(--primary),0.2)]">
                Sign In
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/auth/register" className="font-semibold text-primary hover:underline underline-offset-4 decoration-primary/30 hover:decoration-primary/100 transition-all">
              Create an account
            </Link>
          </p>

          <div className="flex items-center justify-center gap-2 pt-4 opacity-50">
             <ShieldCheck className="h-4 w-4" />
             <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Secure Enterprise Encryption</span>
          </div>
        </div>
      </div>
    </div>
  )
}
