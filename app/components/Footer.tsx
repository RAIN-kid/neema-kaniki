"use client";

import { Instagram, Linkedin, Twitter, Mail, MapPin, ArrowUpRight, ArrowUp } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  // Function ya kurudi juu kiulaini (Smooth scroll to top)
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-zinc-400 pt-20 pb-10 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Footer Grid (Simple but Full of Content) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand Story (Maneno yajae hapa) */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <Link href="#home" className="flex items-center gap-1 group w-fit">
              <span className="text-3xl font-extrabold tracking-tighter text-white group-hover:text-rose-100 transition-colors">
                Neema
              </span>
              <span className="text-4xl text-rose-400 leading-none">.</span>
            </Link>
            <p className="text-sm font-light leading-relaxed text-zinc-500">
              Kama Digital Creator na Mwandishi, dhamira yangu ni kusaidia wajasiriamali na biashara nchini Tanzania kukuza uwepo wao mtandaoni na kudouble mauzo kupitia mikakati thabiti ya siku 30 inayofanya kazi.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-6 lg:pl-8">
            <h4 className="text-white font-semibold tracking-wide uppercase text-sm">Gundua</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              <li><Link href="#about" className="hover:text-rose-400 transition-colors">Kuhusu Neema</Link></li>
              <li><Link href="#services" className="hover:text-rose-400 transition-colors">Huduma Zetu</Link></li>
              <li><Link href="#testimonials" className="hover:text-rose-400 transition-colors">Shuhuda za Wateja</Link></li>
              <li><Link href="#books" className="hover:text-rose-400 transition-colors">Vitabu & Digital Products</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact & Location */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-semibold tracking-wide uppercase text-sm">Mawasiliano</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-zinc-600 shrink-0" />
                <span>Dar es Salaam,<br/>Tanzania</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-zinc-600 shrink-0" />
                <a href="mailto:hello@neemakaniki.com" className="hover:text-rose-400 transition-colors">hello@neemakaniki.com</a>
              </li>
              <li className="flex flex-col mt-2">
                <span className="text-xs text-zinc-600 uppercase font-semibold mb-1">Muda wa Kazi</span>
                <span>Jumatatu - Ijumaa (9AM - 5PM)</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media (Zimeshiba na zipo wazi) */}
          <div className="flex flex-col gap-6">
            <h4 className="text-white font-semibold tracking-wide uppercase text-sm">Ungana Nami</h4>
            <div className="flex flex-col gap-3">
              <a href="https://www.instagram.com/neema_kaniki/" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-3 rounded-xl bg-zinc-900/50 hover:bg-rose-500 hover:text-white border border-zinc-800 hover:border-rose-400 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5" />
                  <span className="text-sm font-medium">Instagram</span>
                </div>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
              </a>
              
              <a href="#" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-3 rounded-xl bg-zinc-900/50 hover:bg-blue-600 hover:text-white border border-zinc-800 hover:border-blue-500 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm font-medium">LinkedIn</span>
                </div>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
              </a>

              <a href="#" target="_blank" rel="noreferrer" className="group flex items-center justify-between p-3 rounded-xl bg-zinc-900/50 hover:bg-zinc-800 hover:text-white border border-zinc-800 hover:border-zinc-600 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <Twitter className="w-5 h-5" />
                  <span className="text-sm font-medium">Twitter / X</span>
                </div>
                <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 border-t border-zinc-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-medium tracking-widest uppercase text-zinc-600">
            © {new Date().getFullYear()} Neema Kaniki. Haki zote zimehifadhiwa.
          </p>
          
          <div className="flex items-center gap-6">
            <span className="text-xs text-zinc-600 font-light hidden md:block">
              Designed & Developed by <strong className="text-zinc-400">Rain James</strong>
            </span>
            <button 
              onClick={scrollToTop}
              className="p-3 bg-zinc-900 hover:bg-rose-500 hover:text-white text-zinc-400 rounded-full transition-all duration-300 shadow-lg"
              aria-label="Rudi Juu"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}