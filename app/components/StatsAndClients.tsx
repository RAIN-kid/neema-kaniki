"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Sparkle, Hexagon, Triangle, CircleDashed, Infinity as InfinityIcon } from "lucide-react";

// Data za Kupamba (Impressive Stats)
const stats = [
  { id: 1, number: "77K+", label: "Instagram Community" },
  { id: 2, number: "30M+", label: "Total Impressions" },
  { id: 3, number: "100+", label: "Brands Transformed" },
  { id: 4, number: "2x", label: "Average Sales ROI" },
];

// Alama za Wateja (Minimalist Fake Logos for Showcase)
const clients = [
  { name: "LUMINAR", icon: <Sparkle className="w-5 h-5" /> },
  { name: "NEXUS", icon: <Hexagon className="w-5 h-5" /> },
  { name: "AURA BEAUTY", icon: <CircleDashed className="w-5 h-5" /> },
  { name: "ZENITH", icon: <Triangle className="w-5 h-5" /> },
  { name: "INFINITY", icon: <InfinityIcon className="w-5 h-5" /> },
];

// Tunarudia logos ili Marquee izunguke bila kukata (Seamless Loop)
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

export default function StatsAndClients() {
  return (
    <section className="py-20 bg-white border-b border-zinc-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        

        {/* 2. Trusted Clients Marquee */}
        <div className="text-center">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-[0.2em] mb-8">
            Brand Zinazoamini Mkakati Wetu
          </p>
          
          <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }} 
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="flex items-center gap-16 md:gap-24 flex-shrink-0 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            >
              {duplicatedClients.map((client, idx) => (
                <div key={idx} className="flex items-center gap-2 text-zinc-800 font-bold text-xl tracking-widest flex-shrink-0">
                  {client.icon}
                  {client.name}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}