"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ComingSoonPage() {
  return (
    <div className="flex flex-col min-h-screen pt-36 pb-24 items-center justify-center relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 right-0 w-full h-full bg-mesh-bg opacity-30 pointer-events-none z-[0]" />
      <motion.div 
        animate={{
          x: [0, 150, -150, 0],
          y: [0, -150, 100, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] right-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-brand-cyan/20 rounded-full blur-[120px] opacity-80 pointer-events-none z-[0]" 
        style={{ transform: "translate3d(0,0,0)", willChange: "transform" }}
      />
      <motion.div 
        animate={{
          x: [0, -150, 150, 0],
          y: [0, 150, -100, 0],
          scale: [1, 1.3, 0.8, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[20%] left-[5%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-blue-400/30 rounded-full blur-[120px] opacity-70 pointer-events-none z-[0]" 
        style={{ transform: "translate3d(0,0,0)", willChange: "transform" }}
      />
      
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <span className="text-2xl md:text-4xl font-bold text-brand-cyan tracking-widest uppercase mb-4 md:mb-8">Agencies</span>
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-extrabold tracking-tighter text-brand-navy uppercase leading-[0.85]">
          Coming Soon
        </h1>
      </div>
    </div>
  );
}
