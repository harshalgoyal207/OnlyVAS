"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Github, Disc as Discord } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-mesh opacity-50 z-0" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10 glass p-8 md:p-10 rounded-[32px] border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold tracking-tighter block mb-2">OnlyVAs</Link>
          <h1 className="text-2xl font-semibold text-foreground">Welcome back</h1>
          <p className="text-muted-foreground text-sm mt-2">Enter your details to access your account</p>
        </div>

        <form className="space-y-4 mb-6">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block uppercase tracking-wider">Email</label>
            <input 
              type="email" 
              placeholder="name@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Password</label>
              <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
            </div>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
            />
          </div>
          
          <button type="button" className="w-full relative px-6 py-4 mt-2 text-white rounded-xl group overflow-hidden bg-primary hover:bg-primary/90 transition-colors">
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              Sign In
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </form>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-dark px-2 text-muted-foreground rounded-full">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium">
            <Github className="w-4 h-4" /> Github
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#5865F2]/10 border border-[#5865F2]/20 hover:bg-[#5865F2]/20 transition-colors text-sm font-medium text-[#5865F2]">
            <Discord className="w-4 h-4" /> Discord
          </button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account? <Link href="/register" className="text-primary hover:underline font-medium">Sign up</Link>
        </p>
      </motion.div>
    </div>
  );
}
