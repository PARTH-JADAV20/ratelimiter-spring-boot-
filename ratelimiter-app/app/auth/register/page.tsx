"use client"

import React from "react"
import Link from "next/link"
import { Zap, Shield as Github, ArrowRight, ShieldCheck, Mail, Lock, User, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { api } from "@/lib/api"

export default function RegisterPage() {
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
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tight max-w-md">Start protecting your APIs in minutes.</h2>
            <div className="flex flex-col gap-4">
               {[
                 "Unified Dashboard & Analytics",
                 "Ultra-low latency enforcement",
                 "Multi-region data replication",
                 "Scalable to billions of requests"
               ].map((benefit, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-primary">
                     <ShieldCheck className="h-3.5 w-3.5" />
                   </div>
                   <span className="text-sm font-medium text-zinc-300">{benefit}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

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
        <div className="absolute top-0 left-0 h-64 w-64 bg-primary/5 blur-[100px] -z-10 rounded-full" />
        
        <div className="mx-auto w-full max-w-sm space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight">Create an account</h2>
            <p className="text-muted-foreground">Join 10,000+ developers securing their infra.</p>
          </div>

          <div className="space-y-4">
            <form className="space-y-3" onSubmit={async (e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget as HTMLFormElement);
              const { firstName, lastName, email, password } = Object.fromEntries(formData.entries());
              
              try {
                const response = await api.auth.register({
                  name: `${firstName} ${lastName}`,
                  email,
                  password
                });
                localStorage.setItem('token', response.token);
                localStorage.setItem('user', JSON.stringify(response));
                localStorage.setItem('apiKey', response.apiKey);
                window.location.href = '/';
              } catch (err: any) {
                alert(err.message);
              }
            }}>
              <div className="grid grid-cols-2 gap-3">
                 <div className="space-y-2">
                   <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">First Name</label>
                   <Input 
                      name="firstName"
                      placeholder="Alex" 
                      required
                      className="bg-white/5 border-white/10 ring-offset-zinc-950 focus-visible:ring-primary/50" 
                   />
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Last Name</label>
                   <Input 
                      name="lastName"
                      placeholder="Rivera" 
                      required
                      className="bg-white/5 border-white/10 ring-offset-zinc-950 focus-visible:ring-primary/50" 
                   />
                 </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    name="email"
                    placeholder="name@company.com" 
                    type="email" 
                    required
                    className="pl-10 bg-white/5 border-white/10 ring-offset-zinc-950 focus-visible:ring-primary/50" 
                  />
                </div>
              </div>

              <div className="space-y-2 pb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    name="password"
                    type="password" 
                    placeholder="At least 8 characters"
                    required
                    className="pl-10 bg-white/5 border-white/10 ring-offset-zinc-950 focus-visible:ring-primary/50" 
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-11 mt-4 text-base font-semibold group shadow-[0_0_20px_rgba(var(--primary),0.2)]">
                Create Account
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>

          <p className="text-center text-sm text-muted-foreground px-4">
            By clicking continue, you agree to our{" "}
            <Link href="/terms" className="text-zinc-300 hover:text-white underline">Terms</Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-zinc-300 hover:text-white underline">Privacy Policy</Link>.
          </p>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/login" className="font-semibold text-primary hover:underline underline-offset-4 decoration-primary/30">
              Sign in instead
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
