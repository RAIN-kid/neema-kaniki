"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Kufuatilia scroll ili kubadilisha muonekano wa Navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Books", href: "#books" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Desktop & Tablet Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 flex justify-center ${
          isScrolled ? "py-4" : "py-6"
        }`}
      >
        <div 
          className={`flex items-center justify-between px-6 transition-all duration-500 w-full max-w-5xl mx-auto ${
            isScrolled 
              ? "py-3 bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full" 
              : "py-2 bg-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-1 group">
            <span className="text-2xl font-extrabold tracking-tighter text-stone-900 group-hover:text-stone-700 transition-colors">
              Neema
            </span>
            <span className="text-3xl text-rose-400 leading-none">.</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-stone-600 hover:text-rose-500 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-rose-400 transition-all duration-300 group-hover:w-full rounded-full"></span>
              </Link>
            ))}
          </div>

          {/* Let's Talk CTA (Desktop) */}
          <div className="hidden md:block">
            <Link 
              href="#contact"
              className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-medium text-white bg-stone-900 rounded-full group"
            >
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-rose-500 rounded-full group-hover:w-56 group-hover:h-56"></span>
              <span className="relative text-sm tracking-wide">Let's Talk</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-stone-900"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[60] bg-white/95 md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <div className="flex items-center gap-1">
                <span className="text-xl font-extrabold tracking-tighter text-stone-900">Neema</span>
                <span className="text-3xl text-rose-400 leading-none">.</span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 bg-stone-100 hover:bg-rose-100 transition-colors rounded-full text-stone-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col px-8 pt-10 gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  // UBADILISHO: Text zimepunguzwa ukubwa kuwa text-2xl badala ya text-4xl
                  className="text-2xl font-semibold text-stone-800 hover:text-rose-500 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-auto p-8"
            >
              <Link 
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-4 bg-stone-900 text-white rounded-full text-base font-medium shadow-lg active:scale-95 transition-transform"
              >
                Let's Talk
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}