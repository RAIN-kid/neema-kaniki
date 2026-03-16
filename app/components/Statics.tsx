"use client";

import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import { useEffect, useRef } from "react";
import { Sparkle, Hexagon, Triangle, CircleDashed, Infinity as InfinityIcon } from "lucide-react";

// 1. Data za Kupamba (Tumetenganisha namba halisi 'target' na herufi 'suffix')
const stats = [
  { id: 1, target: 77, suffix: "K+", label: "Instagram Community" },
  { id: 2, target: 30, suffix: "M+", label: "Total Impressions" },
  { id: 3, target: 100, suffix: "+", label: "Brands Transformed" },
  { id: 4, target: 2, suffix: "x", label: "Average Sales ROI" },
];

// Alama za Wateja
const clients = [
  { name: "LUMINAR", icon: <Sparkle className="w-5 h-5" /> },
  { name: "NEXUS", icon: <Hexagon className="w-5 h-5" /> },
  { name: "AURA BEAUTY", icon: <CircleDashed className="w-5 h-5" /> },
  { name: "ZENITH", icon: <Triangle className="w-5 h-5" /> },
  { name: "INFINITY", icon: <InfinityIcon className="w-5 h-5" /> },
];

const duplicatedClients = [...clients, ...clients, ...clients];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

// ==========================================
// 2. UCHAWI: Component ya Kuhesabu (Smooth Counter)
// ==========================================
function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 }); // Inaanza kuhesabu ikifika kwenye kioo
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest)); // Inakata desimali

  useEffect(() => {
    if (isInView) {
      // Inapanda kuanzia 0 mpaka target kwa sekunde 2.5 kwa ulaini
      animate(count, target, { duration: 2.5, ease: "easeOut" });
    }
  }, [isInView, target, count]);

  return (
    <span ref={ref} className="inline-flex items-center justify-center">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </span>
  );
}

export default function Statics() {
  return (
    <section className="py-20 bg-white border-b border-zinc-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 1. The Minimal Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-20"
        >
          {stats.map((stat) => (
            <motion.div key={stat.id} variants={itemVariants} className="text-center">
              <h3 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tighter mb-2">
                {/* Hapa ndipo tunatumia ile Counter yetu */}
                <AnimatedNumber target={stat.target} suffix={stat.suffix} />
              </h3>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}