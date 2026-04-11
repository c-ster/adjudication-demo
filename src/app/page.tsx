"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, hsl(216 100% 22%) 0%, hsl(220 25% 8%) 60%, hsl(220 25% 8%) 100%)" }}
    >
      {/* Background grid — NPSF aqua tint */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(195 90% 50% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(195 90% 50% / 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow — gold hero accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(51_100%_50%_/_0.04)_0%,transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6 max-w-2xl"
      >
        {/* NPSF Vertical Logo — reversed for dark bg */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mx-auto mb-8"
        >
          <Image
            src="/npsf-logo-v-rev.png"
            alt="Naval Postgraduate School Foundation"
            width={180}
            height={200}
            className="h-36 w-auto mx-auto"
            priority
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight"
        >
          Adjudication War Gaming
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-lg text-slate-300 mb-2"
        >
          Interactive Multi-Domain Decision Support System
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="inline-block px-5 py-1.5 rounded-full border border-nps-gold/30 bg-nps-gold/10 mb-10"
        >
          <span className="text-sm font-mono text-nps-gold tracking-wider">
            OPERATION PACIFIC SHIELD
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Link
            href="/demo"
            className="inline-flex items-center gap-3 px-8 py-4 bg-nps-gold hover:bg-yellow-400 text-nps-navy font-semibold rounded-brand transition-all duration-300 shadow-nps-md hover:shadow-nps-lg text-lg"
            style={{ transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)" }}
          >
            Enter Briefing
            <svg
              className="w-5 h-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-8 text-xs text-slate-500"
        >
          South China Sea &mdash; Contested Maritime + Ground Operations
        </motion.p>
      </motion.div>
    </div>
  );
}
