"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion"; 
import { MessageCircle, Sparkles } from "lucide-react";
import Link from "next/link";

// Animation Variants (TS Safe)
const textVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

export default function FinalCTA() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 px-6 overflow-hidden bg-[#FAFAFA]">
      
      {/* Background Madoido ya Kifahari */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-rose-50/70 via-transparent to-transparent -z-10" />
      <div className="absolute top-1/2 right-[-10%] w-[350px] h-[350px] bg-orange-50 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto z-10">
        
        {/* Picha Kuu (Kushoto) na Content (Kulia) */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative p-10 md:p-16 bg-white border border-zinc-100 rounded-[3rem] shadow-[0_25px_60px_rgb(0,0,0,0.06)] overflow-hidden">
            
            {/* Background Sparkles inayosimama tuli */}
            <div className="absolute top-10 right-10 text-orange-200 opacity-70">
                <Sparkles size={48} strokeWidth={1} />
            </div>

            {/* Left Column: Picha ya Neema (Cool Cutout, Perfect kwa Simu) */}
            <motion.div 
              className="lg:col-span-5 relative flex items-center justify-center lg:justify-start"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1 }}
            >
              {/* Fremu ya Picha (Borderless, Floating Cutout Vibe) */}
              <div className="relative w-full max-w-sm aspect-[4/5] p-2 overflow-hidden flex items-end justify-center rounded-[2rem] bg-[#FFFDFB]">
                {/* Weka picha ya Neema hapa iliyokatwa background (Transparent PNG) */}
                <img 
                  src="../images/kaniki-hero.png" 
                  alt="Neema Kaniki" 
                  className="w-auto h-[95%] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
                  // Kumbuka: PNG ni lazima kwa muonekano huu!
                />
              </div>
            </motion.div>

            {/* Right Column: Content & CTA (Cols 7) */}
            <motion.div 
              className="lg:col-span-7 z-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={{
                visible: {
                  transition: { staggerChildren: 0.2 },
                },
              }}
            >
              {/* Badge */}
              <motion.div variants={textVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-100 mb-6">
                <span className="text-xs font-semibold tracking-wider text-rose-600 uppercase">
                  Anza Safari Yako
                </span>
              </motion.div>
              
              {/* Headline */}
              <motion.h2 
                variants={textVariants}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[1.1] text-zinc-950 mb-6"
              >
                Uko Tayari Kudouble <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400 opacity-95 relative">
                  Mauzo Yako
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-200" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 25 0, 50 5 T 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </span>
                ?
              </motion.h2>
              
              {/* Subheadline */}
              <motion.p 
                variants={textVariants}
                className="text-xl text-zinc-600 leading-relaxed mb-10 max-w-2xl font-light"
              >
                Wasiliana nami sasa tupange mkakati maalum wa Siku 30 kwa ajili ya brand yako. Acha likes, comments na shares zigeuke kuwa mauzo halisi.
              </motion.p>
              
              {/* Final WhatsApp CTA */}
              <motion.div variants={textVariants}>
                <Link 
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 bg-zinc-950 text-white px-10 py-5 rounded-full font-bold hover:bg-zinc-800 transition-all shadow-xl active:scale-95 whitespace-nowrap text-lg"
                >
                  <MessageCircle className="w-6 h-6" />
                  Ongea na Neema WhatsApp
                </Link>
              </motion.div>
            </motion.div>

        </div>
      </div>
    </section>
  );
}