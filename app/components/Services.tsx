"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion"; // Hapa ndipo dawa ya ule mstari mwekundu ilipo
import { MoveRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Social Media Management (SMM)",
    description: "Usimamizi kamili wa akaunti zako za Instagram, Facebook, na TikTok. Tunashughulikia kupanga ratiba ya kuposti, kuandika captions, na kufanya engagement ili kukuza followers na wateja.",
    image: "https://entail.mayple.com/en-assets/mayple/socialmediamanagement-1702282769682.jpg",
    cta: "Anza Usimamizi"
  },
  {
    number: "02",
    title: "Content Strategy & Planning",
    description: "Unda maudhui yanayouza (not just likes). Tunakutengenezea mkakati wa Siku 30 wa Content (Ideas, Hook, & CTA) unaolenga kugeuza followers kuwa wateja na kudouble mauzo yako.",
    image: "https://netyoudigital.com/wp-content/uploads/2024/08/happy-seo-planning-campaign-social-media-isolated-flat-illustration.png",
    cta: "Pata Mkakati Wako"
  },
  {
    number: "03",
    title: "1-on-1 Business Consulting",
    description: "Pata ushauri wa kipekee kwa ajili ya biashara yako. Tunakaa pamoja (virtual/physical) kuchambua changamoto zako, kurekebisha branding, na kuweka mifumo ya mauzo.",
    image: "https://images.squarespace-cdn.com/content/v1/622e307577ff8e477e357e78/4266639c-cdcb-4778-bf6a-8209f0565935/social-media-consulting-services-agency-1",
    cta: "Weka Booking Sasa"
  },
   {
    number: "04",
    title: "Digital Products & Books",
    description: "Jifunze kwa muda wako kupitia kozi zetu na vitabu vilivyoandikwa na Neema. Tunatoa mwongozo wa hatua kwa hatua wa jinsi ya kufanikiwa mtandaoni.",
    image: "https://static.scientificamerican.com/sciam/cache/file/1DDFE633-2B85-468D-B28D05ADAE7D1AD8_source.jpg?w=1200",
    cta: "Nunua Vitabu"
  }
];

// TUMEMALIZA TATIZO: Tumeipa type ya 'Variants' waziwazi
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      delay: i * 0.1,
    },
  }),
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32 px-6 overflow-hidden bg-white scroll-margin-top-20">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-20 md:mb-28"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-rose-400"></div>
            <span className="text-sm font-bold tracking-widest text-rose-500 uppercase">
              Huduma Zangu
            </span>
            <div className="h-[1px] w-12 bg-rose-400"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-zinc-950 tracking-tight leading-[1.1] max-w-3xl mx-auto">
            Mbinu za Kimkakati za Kukuza <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
              Brand & Mauzo Yako.
            </span>
          </h2>
        </motion.div>

        {/* Services Alternating List */}
        <div className="space-y-24 md:space-y-32">
          {services.map((service, index) => {
            const isEven = index % 2 === 1; 
            
            return (
              <motion.div
                key={service.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Text Column */}
                <motion.div 
                  variants={itemVariants}
                  custom={index}
                  className={`${isEven ? "md:order-2" : "md:order-1"}`}
                >
                  <div className="relative">
                    <span className="absolute -top-16 -left-10 text-[10rem] font-black text-zinc-50 leading-none z-0">
                      {service.number}
                    </span>
                    
                    <div className="relative z-10">
                      <h3 className="text-3xl font-bold text-zinc-950 tracking-tight mb-5 leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-lg text-zinc-600 font-light leading-relaxed mb-8 max-w-lg">
                        {service.description}
                      </p>
                      <Link 
                        href="#contact"
                        className="group inline-flex items-center gap-2.5 px-6 py-3 border border-zinc-200 rounded-full font-semibold text-zinc-900 hover:border-rose-200 hover:bg-rose-50 transition-all active:scale-95"
                      >
                        {service.cta}
                        <MoveRight className="w-5 h-5 text-rose-400 group-hover:translate-x-1.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>

                {/* Image Column */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`${isEven ? "md:order-1" : "md:order-2"}`}
                >
                  <div className="relative aspect-[5/4] w-full rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-zinc-100 bg-white">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover rounded-[2rem]"
                    />
                  </div>
                </motion.div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}