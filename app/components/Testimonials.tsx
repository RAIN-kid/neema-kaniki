"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion"; 

interface Testimonial {
  id: number;
  name: string;
  initials: string; // Tumeongeza initials
  title: string;
  quote: string;
  color: string; // Rangi ya background ya duara
}

const row1: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Kimaro",
    initials: "SK",
    title: "Founder, Glow Beauty",
    quote: "Mkakati wa Siku 30 uliongeza mauzo yetu mara mbili. Sasa tunajua kugeuza followers kuwa wateja.",
    color: "bg-rose-100 text-rose-700"
  },
  {
    id: 2,
    name: "David Masawe",
    initials: "DM",
    title: "CEO, Nexus Tech",
    quote: "Usimamizi wa Neema umetupa muonekano wa kiprofeshenali. Engagement imeongezeka kwa 150%.",
    color: "bg-zinc-100 text-zinc-700"
  },
  {
    id: 3,
    name: "Fatma Juma",
    initials: "FJ",
    title: "Mjasiriamali",
    quote: "Kitabu chake kimenifungua macho. Mbinu zake ni rahisi na zinafanya kazi kweli Tanzania.",
    color: "bg-rose-50 text-rose-600"
  },
  {
    id: 4,
    name: "John Bose",
    initials: "JB",
    title: "Course Student",
    quote: "Kozi bora zaidi niliyowahi kusoma. Napata wateja wapya kila siku kupitia Instagram.",
    color: "bg-zinc-100 text-zinc-700"
  }
];

const row1Testimonials = [...row1, ...row1, ...row1];

const row2: Testimonial[] = [
  {
    id: 5,
    name: "Aisha Bakari",
    initials: "AB",
    title: "Digital Marketer",
    quote: "Ushauri wa 1-on-1 ulirekebisha makosa ya branding. Brand inavutia wateja premium sasa.",
    color: "bg-orange-100 text-orange-700"
  },
  {
    id: 6,
    name: "Benson Mushi",
    initials: "BM",
    title: "E-commerce Owner",
    quote: "Anajua saikolojia ya wateja wa mtandaoni. Content zake zinaleta mauzo moja kwa moja.",
    color: "bg-zinc-100 text-zinc-700"
  },
  {
    id: 7,
    name: "Lillian Swai",
    initials: "LS",
    title: "Author TZ",
    quote: "Nilipangilia content zangu za Siku 30 kwa nusu saa tu baada ya kupata mkakati wake.",
    color: "bg-orange-50 text-orange-600"
  },
  {
    id: 8,
    name: "Said Ally",
    initials: "SA",
    title: "Business Owner",
    quote: "Followers walianza kununua mara baada ya mimi kuanza kutumia captions za Neema.",
    color: "bg-zinc-100 text-zinc-700"
  }
];

const row2Testimonials = [...row2, ...row2, ...row2];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 px-6 overflow-hidden bg-white border-y border-zinc-50 scroll-margin-top-20">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-rose-400"></div>
            <span className="text-sm font-bold tracking-widest text-rose-500 uppercase">
              Shuhuda Halisi
            </span>
            <div className="h-[1px] w-12 bg-rose-400"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-zinc-950 tracking-tight leading-[1.1] max-w-2xl mx-auto">
            Wajasiriamali Wenzako <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
              Wamepata Matokeo.
            </span>
          </h2>
        </motion.div>

        {/* Testimonials Alternating Marquee (Minimalist Initials Cards) */}
        <div className="flex flex-col gap-6 relative">
            
          {/* Mstari wa 1: Kushoto kwenda Kulia smoothly */}
          <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <motion.div 
              animate={{ x: ["0%", "-50%"] }} 
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="flex flex-shrink-0 gap-6"
            >
              {row1Testimonials.map((testimonial, idx) => (
                <div 
                    key={`${testimonial.id}-${idx}`} 
                    className="w-[300px] flex-shrink-0 p-6 bg-white border border-zinc-100 rounded-2xl shadow-sm hover:shadow-md hover:border-rose-100 transition-all duration-300"
                >
                    {/* Header: Initials Circle, Name & Title */}
                    <div className="flex items-center gap-3.5 mb-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg tracking-tight shadow-inner ${testimonial.color}`}>
                            {testimonial.initials}
                        </div>
                        <div>
                            <p className="font-bold text-zinc-950 text-sm">{testimonial.name}</p>
                            <p className="text-xs font-medium text-rose-500">{testimonial.title}</p>
                        </div>
                    </div>
                    {/* Body: Quote Text (text-sm kwa usafi) */}
                    <p className="text-sm text-zinc-600 font-light leading-relaxed italic">
                       "{testimonial.quote}"
                    </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mstari wa 2: Kulia kwenda Kushoto smoothly */}
          <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <motion.div 
              animate={{ x: ["-50%", "0%"] }} 
              transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
              className="flex flex-shrink-0 gap-6"
            >
              {row2Testimonials.map((testimonial, idx) => (
                <div 
                    key={`${testimonial.id}-${idx}`} 
                    className="w-[300px] flex-shrink-0 p-6 bg-white border border-zinc-100 rounded-2xl shadow-sm hover:shadow-md hover:border-orange-100 transition-all duration-300"
                >
                    {/* Header: Initials Circle, Name & Title */}
                    <div className="flex items-center gap-3.5 mb-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg tracking-tight shadow-inner ${testimonial.color}`}>
                            {testimonial.initials}
                        </div>
                        <div>
                            <p className="font-bold text-zinc-950 text-sm">{testimonial.name}</p>
                            <p className="text-xs font-medium text-orange-500">{testimonial.title}</p>
                        </div>
                    </div>
                    {/* Body: Quote Text */}
                    <p className="text-sm text-zinc-600 font-light leading-relaxed italic">
                       "{testimonial.quote}"
                    </p>
                </div>
              ))}
            </motion.div>
          </div>
          
        </div>

      </div>
    </section>
  );
}