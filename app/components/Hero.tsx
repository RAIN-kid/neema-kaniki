"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, MessageCircle, Instagram, Twitter, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 px-6 overflow-hidden bg-[#FAFAFA]">
      
      {/* Background Orbs za mbali */}
      <div className="absolute top-20 right-[-10%] w-[400px] h-[400px] bg-rose-50 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative">
        
        {/* Upande wa Kushoto: Content (Cols 7) - HAUBADILIKI */}
        <motion.div 
          className="lg:col-span-7 z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-rose-100 shadow-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wider text-rose-600 uppercase">
              Digital Creator • Mwandishi
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.1] text-zinc-950 mb-6"
          >
            Kuza Uwepo Wako Mtandaoni & <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400 relative">
              Double Mauzo
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-200" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0, 50 5 T 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </span>
            .
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="text-xl text-zinc-600 leading-relaxed mb-10 max-w-2xl font-light"
          >
            Mkakati madhubuti wa siku 30 wa kugeuza followers kuwa wateja na kukuza brand yako kidijitali nchini Tanzania.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-row items-center gap-3 sm:gap-4">
            <Link 
              href="#contact"
              className="flex items-center justify-center gap-2.5 bg-zinc-950 text-white px-6 py-3.5 sm:px-8 sm:py-4 rounded-full font-bold hover:bg-zinc-800 transition-all shadow-xl active:scale-95 whitespace-nowrap text-sm sm:text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Anza Sasa
            </Link>
            <Link 
              href="#books"
              className="group flex items-center justify-center gap-2 text-zinc-800 font-semibold px-6 py-3.5 whitespace-nowrap text-sm sm:text-base rounded-full hover:bg-zinc-100 transition-colors"
            >
              Angalia Vitabu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Upande wa Kulia: Imesukwa Upya Kuzingatia Maoni Yako (Cols 5) */}
        <div className="lg:col-span-5 relative flex items-end justify-center h-[450px] lg:h-[600px] mt-12 lg:mt-0 w-full">
          
          {/* Giant Typography Background (Watermark ya Kifahari inayosimama tuli) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none select-none">
            <h2 className="text-[7rem] md:text-[9rem] font-black text-zinc-100 leading-none tracking-tighter opacity-80">
              GROWTH
            </h2>
          </div>

          {/* Rangi Rangi (Mng'ao Mwororo Nyuma ya Picha) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[380px] h-[280px] md:h-[380px] bg-gradient-to-tr from-rose-200 via-orange-100 to-rose-50 rounded-full blur-[80px] -z-10 opacity-60 pointer-events-none" />

          {/* Social Media Icons Zikizunguka Picha (Floating smoothly) */}
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-1/4 left-0 md:-left-4 p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white z-20"
          >
            <Instagram className="w-6 h-6 text-rose-500" />
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }} 
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/3 right-0 md:-right-6 p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white z-20"
          >
            <Twitter className="w-6 h-6 text-sky-500" />
          </motion.div>

          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-1/3 left-4 md:-left-6 p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white z-20"
          >
            <Linkedin className="w-6 h-6 text-blue-600" />
          </motion.div>

          {/* Picha Iliyokatwa (Cutout Image) */}
          <img 
            src="../images/kaniki-hero.png" 
            alt="Neema Kaniki Cutout" 
            className="relative z-10 w-auto h-[95%] object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.15)]"
          />

          {/* UCHAWI: Gradient ya chini inayoyeyusha picha ili kuondoa mkatiko mbaya */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA]/90 to-transparent z-15 pointer-events-none" />

          {/* Static Glass Badge */}
          <div className="absolute bottom-8 right-0 sm:-right-4 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-white z-20">
            <p className="text-xl font-black text-zinc-900 leading-none">77K+</p>
            <p className="text-sm font-semibold text-rose-500 uppercase tracking-widest mt-1">Community</p>
          </div>

        </div>
      </div>
    </section>
  );
}