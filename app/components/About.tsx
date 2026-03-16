"use client";

import { motion } from "framer-motion";
import { Award, Star } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-rose-400"></div>
            <span className="text-sm font-bold tracking-widest text-rose-500 uppercase">
              Kuhusu Neema
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-zinc-950 tracking-tight max-w-2xl leading-[1.1]">
            Sijasimamia tu mitandao, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-800">
              najenga biashara zenye faida.
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Clean Premium Portrait (Cols 5) */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative aspect-[4/5] w-full max-w-sm rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-zinc-100 mx-auto lg:mx-0"
            >
              <img 
                src="https://pbs.twimg.com/profile_images/1647458413503193090/teKb3ZZr_400x400.jpg" 
                alt="Neema Kaniki" 
                className="w-full h-full object-cover"
              />
              {/* Elegant Gradient Overlay kwa chini pekee */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-zinc-900/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-bold text-xl tracking-tight">Neema Kaniki</p>
                <p className="text-sm font-medium text-rose-200">Social Media Consultant</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Content & Awards Section (Cols 7) */}
          <div className="lg:col-span-7 flex flex-col justify-center h-full">
            
            {/* Maelezo */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="prose prose-lg prose-zinc text-zinc-600 font-light leading-relaxed mb-12"
            >
              <p>
                Kuwa na wafuasi (followers) wengi ni jambo zuri, lakini kubadilisha wafuasi hao kuwa wateja wanaolipa ndio mchezo wenyewe. Kama <strong className="text-zinc-950 font-semibold">Digital Creator na Consultant</strong>, nimesaidia mamia ya wajasiriamali nchini Tanzania na kwingineko kupata matokeo halisi kwenye biashara zao.
              </p>
              <p>
                Nimeunda mkakati maalum wa <strong className="text-zinc-950 font-semibold text-rose-500">Siku 30</strong> ambao unalenga kuongeza muonekano wako mtandaoni (Online Presence) na kudouble mauzo yako, bila kutumia nguvu nyingi kupita kiasi bali kwa kutumia "Smart Strategies".
              </p>
            </motion.div>

            {/* Awards & Recognition Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="border-t border-zinc-100 pt-10"
            >
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-8">
                Tuzo & Utambuzi Kwenye Tasnia
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-8">
                {/* Tuzo ya Kwanza */}
                <div className="flex items-start gap-5 group">
                  <div className="p-3.5 bg-[#FAFAFA] border border-zinc-100 rounded-2xl text-rose-500 group-hover:bg-rose-50 group-hover:border-rose-200 transition-colors shadow-sm">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-zinc-900 mb-1 group-hover:text-rose-600 transition-colors">
                      Best Digital Creator
                    </h4>
                    <p className="text-sm text-zinc-500 flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                      Tanzania Digital Awards
                    </p>
                  </div>
                </div>

                {/* Tuzo ya Pili */}
                <div className="flex items-start gap-5 group">
                  <div className="p-3.5 bg-[#FAFAFA] border border-zinc-100 rounded-2xl text-orange-500 group-hover:bg-orange-50 group-hover:border-orange-200 transition-colors shadow-sm">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-zinc-900 mb-1 group-hover:text-orange-600 transition-colors">
                      Top Media Strategist
                    </h4>
                    <p className="text-sm text-zinc-500 flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                      Women In Tech TZ
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}