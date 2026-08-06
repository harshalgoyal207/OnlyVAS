"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, Handshake } from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      title: "Create your profile",
      description: "Sign up and build a stunning portfolio that highlights your best work and unique skills.",
      icon: UserPlus,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20"
    },
    {
      title: "Discover opportunities",
      description: "Browse premium job listings from top creators and agencies, or let our AI match you with perfect roles.",
      icon: Search,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20"
    },
    {
      title: "Connect & collaborate",
      description: "Message directly, securely manage contracts, and build long-term working relationships.",
      icon: Handshake,
      color: "text-green-500",
      bg: "bg-green-500/10",
      border: "border-green-500/20"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-32 pb-16 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay z-0" />

      <section className="max-w-4xl mx-auto w-full relative z-10">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
          >
            How it <span className="text-gradient">works</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground text-xl max-w-2xl mx-auto"
          >
            A streamlined process designed for the modern creator economy.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent -translate-x-1/2 md:block hidden" />

          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full relative">
                  <div className="aspect-square md:aspect-video rounded-3xl glass border border-white/10 relative overflow-hidden group shadow-2xl flex items-center justify-center">
                     <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-black/20`} />
                     <step.icon className={`w-32 h-32 ${step.color} opacity-50 group-hover:scale-110 transition-transform duration-700`} />
                  </div>
                </div>

                <div className="absolute left-10 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full glass border border-primary/30 z-20 shadow-glow hidden md:flex">
                  <span className="font-bold text-foreground">{index + 1}</span>
                </div>

                <div className={`flex-1 w-full md:text-${index % 2 !== 0 ? 'right' : 'left'}`}>
                  <div className={`inline-flex p-3 rounded-2xl ${step.bg} ${step.border} border mb-6`}>
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">{step.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
