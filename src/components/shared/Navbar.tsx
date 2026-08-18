"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Read saved preference; default = dark
  const [isDark, setIsDark] = useState(true);

  // On mount, read from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("mm-theme");
    if (saved === "light") setIsDark(false);
  }, []);

  // Apply theme whenever isDark changes
  useEffect(() => {
    const body = document.body;

    if (isDark) {
      body.style.transition = "filter 0.4s ease";
      body.style.filter = "";
      body.style.backgroundColor = "";
      // Restore images
      document.querySelectorAll<HTMLElement>("img, video, iframe, canvas").forEach((el) => {
        el.style.filter = "";
      });
      localStorage.setItem("mm-theme", "dark");
    } else {
      body.style.transition = "filter 0.4s ease";
      // Invert page (dark → light), hue-rotate keeps real colors
      body.style.filter = "invert(1) hue-rotate(180deg)";
      // Counter-invert media so photos stay natural
      document.querySelectorAll<HTMLElement>("img, video, iframe, canvas").forEach((el) => {
        el.style.filter = "invert(1) hue-rotate(180deg)";
      });
      localStorage.setItem("mm-theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0C]/80 backdrop-blur-md border-b border-[#1E1E24]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#0066FF] flex items-center justify-center text-black font-extrabold text-xl shadow-[0_0_15px_rgba(0,229,255,0.4)]">
            MM
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-white tracking-wide">
              MM <span className="text-xs text-[#A1A1AA] font-normal">digital solution tech</span>
            </span>
            <span className="text-[9px] text-[#00E5FF] tracking-wider uppercase">
              Your Technology Partner
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]">
          <Link href="#services" className="hover:text-white transition-colors">Services</Link>
          <Link href="#solutions" className="hover:text-white transition-colors">AI Solutions</Link>
          <Link href="#portfolio" className="hover:text-white transition-colors">Case Studies</Link>
          <Link href="#founder" className="hover:text-white transition-colors text-cyan-300 font-semibold flex items-center gap-1">
            Founder
          </Link>
          <Link href="#about" className="hover:text-white transition-colors">Company</Link>
          <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">

          {/* Dark / Light Toggle */}
          <button
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="relative flex items-center gap-2 rounded-full border border-[#2A2A3E] bg-[#111118] px-3.5 py-2 text-xs font-semibold text-[#A1A1AA] hover:border-[#00E5FF]/60 hover:text-white transition-all duration-300 group select-none"
          >
            <span
              className="flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            >
              {isDark
                ? <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                : <Moon className="h-3.5 w-3.5 text-[#8B5CF6]" />
              }
            </span>
            <span>{isDark ? "Light" : "Dark"}</span>
          </button>

          <Link
            href="#contact"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-black transition-all hover:bg-[#E4E4E7] hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            Talk to Experts
          </Link>
        </div>

        {/* Mobile: theme + hamburger */}
        <div className="sm:hidden flex items-center gap-2">
          <button
            id="theme-toggle-mobile"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-full border border-[#2A2A3E] bg-[#111118] text-[#A1A1AA] hover:border-[#00E5FF]/60 transition-all"
          >
            {isDark
              ? <Sun className="h-4 w-4 text-[#F59E0B]" />
              : <Moon className="h-4 w-4 text-[#8B5CF6]" />
            }
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#A1A1AA] hover:text-white p-2"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#0A0A0C] border-b border-[#1E1E24] px-4 pt-4 pb-6 space-y-4 text-center">
          <Link href="#services" className="block text-white py-2">Services</Link>
          <Link href="#solutions" className="block text-white py-2">AI Solutions</Link>
          <Link href="#portfolio" className="block text-white py-2">Case Studies</Link>
          <Link href="#founder" className="block text-cyan-300 font-semibold py-2">Founder &amp; CEO</Link>
          <Link href="#about" className="block text-white py-2">Company</Link>
          <Link href="#contact" className="block text-white py-2">Contact</Link>
          <Link
            href="#contact"
            className="inline-block w-full rounded-full bg-white py-3 text-sm font-bold text-black"
          >
            Talk to Experts
          </Link>
        </div>
      )}
    </header>
  );
}
