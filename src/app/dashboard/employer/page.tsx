"use client";

import { motion } from "framer-motion";
import { Users, FileText, CheckCircle, Clock, MoreHorizontal } from "lucide-react";
import Link from "next/link";

export default function EmployerDashboard() {
  const stats = [
    { label: "Active Jobs", value: "3", icon: FileText, color: "text-blue-500" },
    { label: "Total Candidates", value: "128", icon: Users, color: "text-purple-500" },
    { label: "Hired", value: "12", icon: CheckCircle, color: "text-green-500" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Company Overview</h1>
          <p className="text-muted-foreground mt-1">Manage your active job postings and candidate pipeline.</p>
        </div>
        <Link href="/dashboard/employer/post-job">
          <button className="px-4 py-2 rounded-lg bg-accent text-dark text-sm font-bold hover:bg-accent/90 transition-colors shadow-glow">
            Post New Job
          </button>
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden group hover:border-white/20 transition-colors"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
              <stat.icon className={`w-16 h-16 ${stat.color}`} />
            </div>
            <div className="relative z-10">
              <div className="text-sm font-medium text-muted-foreground mb-2">{stat.label}</div>
              <div className="text-4xl font-bold text-foreground mb-4">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Active Jobs Table */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">Active Postings</h2>
          <button className="text-sm text-accent hover:underline">View all</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-sm text-muted-foreground">
                <th className="pb-3 font-medium">Job Title</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Candidates</th>
                <th className="pb-3 font-medium">Posted</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { title: "Lead Chatter", status: "Active", candidates: 45, date: "2 days ago" },
                { title: "Customer Support VA", status: "Active", candidates: 82, date: "1 week ago" },
                { title: "Virtual Assistant", status: "Paused", candidates: 1, date: "2 weeks ago" },
              ].map((job, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                  <td className="py-4 font-medium text-foreground">{job.title}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${job.status === 'Active' ? 'bg-success/10 text-success border-success/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <Link href="/dashboard/pipeline" className="hover:text-accent flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" /> {job.candidates}
                    </Link>
                  </td>
                  <td className="py-4 text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" /> {job.date}
                  </td>
                  <td className="py-4 text-right">
                    <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/10">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
