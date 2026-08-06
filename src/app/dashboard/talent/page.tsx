"use client";

import { motion } from "framer-motion";
import { Eye, Briefcase, DollarSign, TrendingUp, ArrowRight } from "lucide-react";

export default function TalentDashboard() {
  const stats = [
    { label: "Profile Views", value: "1,248", trend: "+12%", icon: Eye, color: "text-blue-500" },
    { label: "Active Applications", value: "6", trend: "2 new", icon: Briefcase, color: "text-purple-500" },
    { label: "Total Earned", value: "$42,500", trend: "+$4k this mo", icon: DollarSign, color: "text-green-500" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, Alex</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your profile today.</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
          Update Profile
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-110 transition-transform">
              <stat.icon className={`w-16 h-16 ${stat.color}`} />
            </div>
            <div className="relative z-10">
              <div className="text-sm font-medium text-muted-foreground mb-2">{stat.label}</div>
              <div className="text-4xl font-bold text-foreground mb-4">{stat.value}</div>
              <div className="flex items-center text-xs font-medium text-success gap-1">
                <TrendingUp className="w-3 h-3" /> {stat.trend}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applications */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Recent Applications</h2>
            <button className="text-sm text-primary hover:underline">View all</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-dark/50 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Lead Editor</div>
                    <div className="text-sm text-muted-foreground">MrBeast Philanthropy</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-1 rounded bg-yellow-500/10 text-yellow-500 text-xs font-medium border border-yellow-500/20">Under Review</span>
                  <button className="p-2 text-muted-foreground hover:text-foreground transition-colors"><ArrowRight className="w-4 h-4"/></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Strength */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20">
          <h2 className="text-lg font-semibold text-foreground mb-2">Profile Strength</h2>
          <div className="text-3xl font-bold text-primary mb-4">85%</div>
          <div className="w-full h-2 rounded-full bg-black/40 mb-6 overflow-hidden">
            <div className="h-full bg-primary w-[85%]" />
          </div>
          <div className="space-y-3">
            <div className="text-sm font-medium text-foreground mb-2">Tasks to reach 100%:</div>
            <label className="flex items-center gap-3 text-sm text-muted-foreground cursor-pointer">
              <input type="checkbox" className="rounded border-white/20 bg-transparent text-primary focus:ring-primary/50" />
              Add a video introduction
            </label>
            <label className="flex items-center gap-3 text-sm text-muted-foreground cursor-pointer">
              <input type="checkbox" className="rounded border-white/20 bg-transparent text-primary focus:ring-primary/50" />
              Link 2 more portfolio items
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
