"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import logoImg from "../../assests/logo.png";
import MagneticButton from "./magnetic-button";

export function BrandLogo({ 
  imageOnly = false,
  width = 140,
  height = 40,
  className = "h-8"
}: { 
  imageOnly?: boolean;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Image 
        src={logoImg} 
        alt="OnlyVAs Logo" 
        width={width} 
        height={height} 
        className={`object-contain w-auto ${className}`}
        priority
      />
      {!imageOnly && (
        <span className="font-extrabold text-2xl tracking-tighter">
          <span className="text-brand-navy">Only</span>
          <span className="text-brand-cyan">VAS</span>
        </span>
      )}
    </div>
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Jobs", href: "/jobs" },
    { name: "Talent", href: "/talent" },
    { name: "Agencies", href: "/agencies" },
    { name: "Pricing", href: "/pricing" },
    { name: "Apply", href: "/apply" },
  ];

  return (
    <>
      {/* Floating Oval Header */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] w-[92%] max-w-5xl">
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex items-center justify-between px-6 h-16 w-full bg-white/70 backdrop-blur-2xl border border-white rounded-full shadow-[0_8px_32px_rgba(10,25,49,0.08)]"
        >
          <div className="flex items-center gap-10">
            <Link href="/">
              <BrandLogo />
            </Link>
          </div>

          <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 text-sm font-semibold text-brand-navy/60">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-brand-cyan transition-colors">
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
            <Link href="/apply" className="hidden md:block text-sm font-semibold text-brand-navy/60 hover:text-brand-cyan transition-colors px-4">
              Log in
            </Link>
            <Link href="/apply" className="hidden md:block">
              <MagneticButton>
                <div className="px-6 py-2.5 text-sm font-bold bg-brand-navy text-white rounded-full hover:bg-brand-navy/90 transition-colors shadow-lg hover:shadow-xl">
                  Sign up
                </div>
              </MagneticButton>
            </Link>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-brand-navy"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </motion.header>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[55] bg-white/95 backdrop-blur-3xl pt-32 px-8 flex flex-col md:hidden"
          >
            <nav className="flex flex-col gap-8 text-3xl font-bold text-brand-navy">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-brand-cyan transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px w-full bg-black/10 my-4" />
              <Link 
                href="/apply" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-brand-cyan transition-colors"
              >
                Log in
              </Link>
              <Link 
                href="/apply" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-cyan"
              >
                Sign up
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
