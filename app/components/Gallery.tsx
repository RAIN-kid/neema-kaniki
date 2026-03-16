"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion"; 
import { Expand, Layers } from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const images: GalleryImage[] = [
  { id: 1, src: "https://pbs.twimg.com/media/Glp9lRQWgAAaREF?format=jpg&name=large", alt: "Instagram Strategy", category: "SMM" },
  { id: 2, src: "../images/kaniki-1.png", alt: "Planner Flat Lay", category: "Content" },
  { id: 3, src: "../images/kaniki-2.png", alt: "Business Meeting", category: "Consulting" },
  { id: 4, src: "../images/kaniki-3.png", alt: "Book Cover 3D", category: "Books" },
  { id: 5, src: "https://pbs.twimg.com/media/GlTNb31WoAEZPke?format=jpg&name=large", alt: "Analytics Graph", category: "ROI" },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Logic: Automatic Shuffle kila baada ya sekunde 3.5
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Kazi maalum ya kuhesabu nafasi ya kila kadi kwenye simu (The 3D Stack Logic)
  const getMobileCardStyles = (index: number, active: number, total: number) => {
    const diff = (index - active + total) % total;

    // Kadi iko mbele kabisa (Active)
    if (diff === 0) return { scale: 1, y: 0, zIndex: 30, opacity: 1 };
    // Kadi inayofuata nyuma (Next 1)
    if (diff === 1) return { scale: 0.92, y: 24, zIndex: 20, opacity: 0.8 };
    // Kadi ya tatu nyuma (Next 2)
    if (diff === 2) return { scale: 0.84, y: 48, zIndex: 10, opacity: 0.5 };
    // Kadi inayoondoka (Ime-swipe juu)
    if (diff === total - 1) return { scale: 1.05, y: -50, opacity: 0, zIndex: 40 };
    
    // Kadi zingine zote zilizojificha nyuma kabisa
    return { scale: 0.8, y: 60, zIndex: 0, opacity: 0 };
  };

  return (
    <section id="gallery" className="relative py-24 lg:py-32 px-6 overflow-hidden bg-white border-b border-zinc-50 scroll-margin-top-20">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-10 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-orange-300"></div>
            <span className="text-sm font-bold tracking-widest text-orange-500 uppercase flex items-center gap-2">
              <Layers className="w-4 h-4" /> Showcase
            </span>
            <div className="h-[1px] w-12 bg-orange-300"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl mx-auto">
            Hapa Ndipo Mkakati <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
              Unakutana na Ubunifu.
            </span>
          </h2>
        </motion.div>

        {/* =========================================
            1. MOBILE DESIGN (The Infinity Card Stack)
            Inaonekana kwenye simu pekee (block md:hidden)
            Haichukui scroll space! Inatumia urefu wa 400px tu.
        ============================================= */}
        <div className="md:hidden relative h-[420px] w-full flex justify-center mt-8">
          {images.map((img, index) => {
            const styles = getMobileCardStyles(index, activeIndex, images.length);
            
            return (
              <motion.div
                key={img.id}
                initial={false}
                animate={{
                  scale: styles.scale,
                  y: styles.y,
                  zIndex: styles.zIndex,
                  opacity: styles.opacity,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="absolute top-0 w-[85%] max-w-[320px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-zinc-100 bg-white cursor-pointer"
                onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)} // Ukigusa inapita
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover"
                />
                {/* Overlay ya Majina */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-zinc-950/80 to-transparent">
                  <p className="text-xs font-bold text-rose-300 uppercase tracking-widest mb-1">{img.category}</p>
                  <p className="text-lg font-bold text-white leading-tight">{img.alt}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =========================================
            2. DESKTOP DESIGN (The Magic Bento Grid)
            Inaonekana kwenye PC pekee (hidden md:grid)
        ============================================= */}
        <div className="hidden md:grid grid-cols-4 gap-6 auto-rows-[220px] relative">
          <AnimatePresence>
            {images.map((img, index) => {
              // Kwenye desktop, picha inayofanana na activeIndex ndio inakuwa kubwa
              const isFeatured = index === activeIndex;
              
              return (
                <motion.div
                  key={img.id}
                  layout 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  onClick={() => setActiveIndex(index)} 
                  className={`relative rounded-[2rem] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.03)] border border-zinc-100 bg-white cursor-pointer group transition-all duration-300 ${
                    isFeatured ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
                  }`}
                >
                    <img 
                      src={img.src} 
                      alt={img.alt} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <div className="flex items-center gap-3">
                            <Expand className="w-5 h-5 text-white" />
                            <div>
                              <p className="text-[10px] font-bold text-rose-300 uppercase tracking-widest">{img.category}</p>
                              <p className="text-sm font-semibold text-white">{img.alt}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}