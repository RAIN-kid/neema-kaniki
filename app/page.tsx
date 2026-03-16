"use client";

import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import StatsAndClients from "./components/StatsAndClients";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Statics from "./components/Statics";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="bg-[#FAFAFA] text-stone-900 font-sans selection:bg-rose-200 selection:text-stone-900 overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <StatsAndClients />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Statics />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}