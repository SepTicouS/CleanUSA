import React, { useState, useEffect } from "react";
import { Menu, X, Sparkles, PhoneCall } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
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

  return (
    <header 
      id="main-navbar"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 shadow-md py-3 backdrop-blur-md border-b border-sky-100" 
          : "bg-white/80 py-5 backdrop-blur-xs border-b border-slate-100"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-2 group focus:outline-hidden"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-400 to-sky-600 text-white shadow-md shadow-sky-200 transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-5.5 w-5.5 animate-pulse" />
            </div>
            <span className="font-display text-2xl font-black tracking-tight text-slate-900">
              Clean<span className="text-sky-500">USA</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors duration-200 relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Header Action */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+18005550199" 
              className="flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-sky-600 transition-colors"
            >
              <PhoneCall className="h-4 w-4 text-sky-500" />
              <span>(800) 555-0199</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="rounded-full bg-sky-600 px-5 py-2 text-sm font-bold text-white shadow-xs hover:bg-sky-500 hover:shadow-md transition-all duration-200 active:scale-95"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-50 hover:text-sky-600 focus:outline-hidden"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[60px] z-40 bg-slate-950/20 backdrop-blur-xs md:hidden" onClick={() => setIsOpen(false)}>
          <div 
            className="w-full bg-white border-b border-sky-100 py-6 px-4 animate-slide-down shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="rounded-lg px-4 py-2.5 text-base font-semibold text-slate-800 hover:bg-sky-50 hover:text-sky-600 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
              <hr className="border-slate-100 my-2" />
              <div className="flex flex-col gap-3 px-4 pt-2">
                <a 
                  href="tel:+18005550199" 
                  className="flex items-center gap-3 text-base font-bold text-slate-700"
                >
                  <PhoneCall className="h-5 w-5 text-sky-500" />
                  <span>Call (800) 555-0199</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "#contact")}
                  className="mt-2 w-full text-center rounded-full bg-sky-600 py-3 text-sm font-bold text-white shadow-xs hover:bg-sky-500 transition-all duration-200"
                >
                  Contact Us
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
