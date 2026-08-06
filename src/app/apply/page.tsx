"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Send, CheckCircle2 } from "lucide-react";
import MagneticButton from "@/components/magnetic-button";
import { useState } from "react";

import { submitApplication } from "@/actions/apply";

export default function ApplyPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    setError("");

    try {
      const visitorId = localStorage.getItem("onlyvas_visitor_id") || undefined;
      const result = await submitApplication(name, email, visitorId);
      
      if (result.success) {
        setIsSuccess(true);
        setName("");
        setEmail("");
      } else {
        setError(result.error || "Failed to submit application");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen pt-36 pb-24 relative overflow-hidden bg-slate-50/50">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-mesh-bg opacity-30 pointer-events-none z-[0]" />
      <motion.div 
        animate={{ 
          x: [0, -100, 100, 0],
          y: [0, 100, -100, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] right-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-brand-cyan/10 rounded-full blur-[100px] pointer-events-none z-[0]" 
      />

      <div className="max-w-4xl mx-auto w-full px-6 relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan font-bold text-sm mb-6"
          >
            <Sparkles className="w-4 h-4" /> Early Access
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tighter text-brand-navy mb-6"
          >
            Apply to <span className="text-brand-cyan">OnlyVAs</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-navy/60 max-w-2xl mx-auto font-medium"
          >
            Join the early-access list for the chatters and agencies hiring platform built for chatters, VAs and remote support staff.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-md md:text-lg text-brand-navy/50 max-w-2xl mx-auto mt-2"
          >
            Create one profile and get matched with verified agencies that are actively hiring.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] border border-white/60 shadow-[0_40px_80px_-20px_rgba(10,25,49,0.1)] p-8 md:p-12 relative overflow-hidden min-h-[400px] flex flex-col justify-center"
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-10"
              >
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-3xl font-extrabold text-brand-navy mb-4">Application Sent!</h2>
                <p className="text-brand-navy/60 font-medium text-lg">
                  Thanks for applying. We'll be in touch soon.
                </p>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6 w-full" 
                onSubmit={handleSubmit}
              >
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-600 rounded-xl text-sm font-bold text-center">
                    {error}
                  </div>
                )}
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-navy ml-1">Full Name</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe" 
                      className="w-full bg-white/50 border border-brand-navy/10 rounded-2xl px-6 py-4 text-brand-navy outline-none focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 transition-all font-medium disabled:opacity-50"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-brand-navy ml-1">Email Address</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com" 
                      className="w-full bg-white/50 border border-brand-navy/10 rounded-2xl px-6 py-4 text-brand-navy outline-none focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 transition-all font-medium disabled:opacity-50"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <MagneticButton className="w-full">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center h-16 bg-brand-navy text-white rounded-2xl font-bold text-lg gap-2 hover:bg-brand-navy/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Sending..." : "Submit Application"}
                      {!isSubmitting && <Send className="w-5 h-5 ml-2" />}
                    </button>
                  </MagneticButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
