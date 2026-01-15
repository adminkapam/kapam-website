"use client";
import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Ponte Hercílio Luz ao amanhecer"
          fill
          priority
          className="object-cover object-center"
          quality={90}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="animate-fade-in-up space-y-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight">
            <span className="block font-bold mb-2">KAPAM</span>
            Gestão Independente
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-100 font-light tracking-wide leading-relaxed">
            Excelência e transparência na gestão de seus recursos.
            Soluções personalizadas para preservar e multiplicar seu patrimônio.
          </p>
          
          <div className="pt-8">
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="group inline-flex items-center gap-2 border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 py-3 rounded-full text-white transition-all hover:scale-105"
            >
              <span className="text-sm font-medium tracking-widest uppercase">Conheça a Kapam</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:translate-y-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
