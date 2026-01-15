"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "INÍCIO", id: "hero" },
    { name: "SOBRE", id: "about" },
    { name: "SERVIÇOS", id: "services" },
    { name: "DOCUMENTOS", href: "/documentos-institucionais", external: true },
    { name: "CONTATO", id: "footer" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <Link href="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="flex items-center gap-3 group cursor-pointer">
               {/* Wordmark */}
               <span className={`text-2xl font-bold tracking-widest transition-colors duration-300 ${
                 isScrolled ? "text-kapam" : "text-white"
               }`}>
                KAPAM
              </span>
              {/* Spiral/Fan Icon Placeholder */}
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                 isScrolled ? "border-kapam text-kapam" : "border-white text-white"
              }`}>
                 <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
              </div>
            </div>
          </Link>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            link.external ? (
              <Link
                key={link.name}
                href={link.href!}
                className={`text-sm font-medium tracking-wide transition-colors hover:opacity-75 ${
                  isScrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {link.name}
              </Link>
            ) : (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id!)}
                className={`text-sm font-medium tracking-wide transition-colors hover:opacity-75 ${
                  isScrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {link.name}
              </button>
            )
          ))}
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden p-2 text-current"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? "bg-gray-800" : "bg-white"} ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? "bg-gray-800" : "bg-white"} ${mobileMenuOpen ? "opacity-0" : ""}`}></div>
          <div className={`w-6 h-0.5 transition-all ${isScrolled ? "bg-gray-800" : "bg-white"} ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></div>
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 shadow-xl md:hidden flex flex-col items-center space-y-6 animate-accordion-down">
          {navLinks.map((link) => (
             link.external ? (
              <Link
                key={link.name}
                href={link.href!}
                className="text-gray-800 font-medium tracking-wide text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ) : (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id!)}
                className="text-gray-800 font-medium tracking-wide text-lg"
              >
                {link.name}
              </button>
            )
          ))}
        </div>
      )}
    </nav>
  );
}
