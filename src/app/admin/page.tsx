"use client";

import { motion } from "framer-motion";
import { Users, Briefcase, DollarSign, Activity, ArrowUpRight } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Users", value: "54,231", trend: "+12.5%", icon: Users, color: "text-blue-500" },
    { label: "Active Jobs", value: "1,429", trend: "+5.2%", icon: Briefcase, color: "text-purple-500" },
    { label: "MRR", value: "$124,500", trend: "+18.1%", icon: DollarSign, color: "text-green-500" },
    { label: "Platform Activity", value: "98.2%", trend: "Stable", icon: Activity, color: "text-accent" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Admin Overview</h1>
        <p className="text-muted-foreground mt-1">Platform metrics and system health.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-dark/60 border border-white/10 backdrop-blur-md"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-success bg-success/10 px-2 py-1 rounded">
                <ArrowUpRight className="w-3 h-3" /> {stat.trend}
              </span>
            </div>
            <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-dark/60 border border-white/10 backdrop-blur-md">
          <h2 className="text-lg font-semibold text-foreground mb-6">Recent Signups</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                    U
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">user_{i}@example.com</div>
                    <div className="text-xs text-muted-foreground">Joined 2 mins ago</div>
                  </div>
                </div>
                <div className="text-xs font-medium px-2 py-1 rounded bg-white/10 text-muted-foreground">
                  Talent
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-dark/60 border border-white/10 backdrop-blur-md">
          <h2 className="text-lg font-semibold text-foreground mb-6">System Status</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">API Latency</span>
                <span className="text-success font-medium">42ms</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/5">
                <div className="h-full bg-success w-[15%] rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Database Load</span>
                <span className="text-yellow-500 font-medium">68%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/5">
                <div className="h-full bg-yellow-500 w-[68%] rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Storage Capacity</span>
                <span className="text-primary font-medium">32%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/5">
                <div className="h-full bg-primary w-[32%] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
