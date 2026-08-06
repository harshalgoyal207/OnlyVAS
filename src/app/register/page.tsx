"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, UserCircle, Building2 } from "lucide-react";
import { useState } from "react";

export default function RegisterPage() {
  const [accountType, setAccountType] = useState<'talent' | 'employer' | null>(null);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background py-20 px-6">
      <div className="absolute inset-0 bg-mesh opacity-50 z-0" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl relative z-10 glass p-8 md:p-12 rounded-[32px] border border-white/10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <Link href="/" className="text-2xl font-bold tracking-tighter block mb-2">OnlyVAs</Link>
          <h1 className="text-3xl font-semibold text-foreground">Create an account</h1>
          <p className="text-muted-foreground text-sm mt-2">Join the premium network for the creator economy</p>
        </div>

        <div className="mb-8">
          <label className="text-xs font-medium text-muted-foreground mb-3 block uppercase tracking-wider text-center">I want to...</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => setAccountType('talent')}
              className={`p-6 rounded-2xl border transition-all text-left group ${accountType === 'talent' ? 'bg-primary/10 border-primary shadow-glow' : 'glass border-white/10 hover:border-primary/50'}`}
            >
              <UserCircle className={`w-8 h-8 mb-4 ${accountType === 'talent' ? 'text-primary' : 'text-muted-foreground group-hover:text-primary transition-colors'}`} />
              <h3 className="font-semibold text-foreground mb-1">Find Work</h3>
              <p className="text-sm text-muted-foreground">Create a portfolio and apply to premium roles.</p>
            </button>
            <button 
              onClick={() => setAccountType('employer')}
              className={`p-6 rounded-2xl border transition-all text-left group ${accountType === 'employer' ? 'bg-accent/10 border-accent shadow-glow' : 'glass border-white/10 hover:border-accent/50'}`}
            >
              <Building2 className={`w-8 h-8 mb-4 ${accountType === 'employer' ? 'text-accent' : 'text-muted-foreground group-hover:text-accent transition-colors'}`} />
              <h3 className="font-semibold text-foreground mb-1">Hire Talent</h3>
              <p className="text-sm text-muted-foreground">Post jobs and recruit elite creators.</p>
            </button>
          </div>
        </div>

        <form className={`space-y-4 transition-all duration-500 ${accountType ? 'opacity-100 block' : 'opacity-50 pointer-events-none grayscale'}`}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block uppercase tracking-wider">First Name</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-foreground focus:ring-2 focus:ring-primary/50 outline-none" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block uppercase tracking-wider">Last Name</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-foreground focus:ring-2 focus:ring-primary/50 outline-none" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block uppercase tracking-wider">Email</label>
            <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-foreground focus:ring-2 focus:ring-primary/50 outline-none" />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block uppercase tracking-wider">Password</label>
            <input type="password" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-foreground focus:ring-2 focus:ring-primary/50 outline-none" />
          </div>
          
          <Link href={`/onboarding/${accountType || 'talent'}`} className="block mt-6">
            <button type="button" disabled={!accountType} className={`w-full relative px-6 py-4 text-white rounded-xl group overflow-hidden transition-all ${accountType ? 'bg-primary' : 'bg-muted'}`}>
              <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
                Create Account
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </Link>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Already have an account? <Link href="/login" className="text-primary hover:underline font-medium">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
