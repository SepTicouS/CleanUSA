import React from "react";
import { Sparkles, Facebook, Instagram, Twitter, Linkedin, Heart, HelpCircle, ShieldAlert } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pointer-events-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start pb-12 border-b border-slate-800">
          
          {/* Column 1: Info */}
          <div className="md:col-span-5 space-y-4">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, "#home")}
              className="flex items-center gap-2 group focus:outline-hidden"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-black tracking-tight text-white">
                Clean<span className="text-sky-400">USA</span>
              </span>
            </a>
            
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              CleanUSA is a carbon-neutral residential and commercial sanitation company. Dedicated to refreshing your environment using certified and vetted green cleaners.
            </p>

            <span className="block font-display italic text-sm text-sky-400 font-semibold">
              "Spotless Spaces. Happy Places."
            </span>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-extrabold tracking-widest text-slate-100 uppercase">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-sky-400 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social & Vetting */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-extrabold tracking-widest text-slate-100 uppercase">
              Follow Our Clean Journey
            </h4>
            
            <div className="flex items-center gap-4">
              <a href="#_" className="h-9 w-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400" aria-label="Facebook">
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a href="#_" className="h-9 w-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400" aria-label="Instagram">
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a href="#_" className="h-9 w-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400" aria-label="Twitter">
                <Twitter className="h-4.5 w-4.5" />
              </a>
              <a href="#_" className="h-9 w-9 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400" aria-label="Linkedin">
                <Linkedin className="h-4.5 w-4.5" />
              </a>
            </div>

            <div className="pt-2">
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span>All Operators Background Verified</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} CleanUSA Inc. All rights reserved nationwide.</p>
          <div className="flex items-center gap-2 text-slate-500 font-medium hover:text-slate-400 transition-colors">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            <span>in America</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
