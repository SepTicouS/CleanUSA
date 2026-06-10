import React from "react";
import { motion } from "motion/react";
import { Star, ArrowRight, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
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
    <section 
      id="home" 
      className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-sky-50/40 to-white pt-10 pb-16 md:pt-16 md:pb-24 lg:pt-24 lg:pb-32"
    >
      {/* Background Decorative Ambient Blobs */}
      <div className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl pointer-events-none"></div>
      <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            
            {/* Top Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3.5 py-1.5 text-xs font-semibold text-sky-800 uppercase tracking-wider mb-6"
            >
              <ShieldCheck className="h-4 w-4 text-sky-600 animate-pulse" />
              <span>Certified Professional Cleaning</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-none"
            >
              Spotless Spaces.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-500">
                Happy Places.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
            >
              CleanUSA delivers premium residential and commercial cleaning services across America. Enjoy a pristine, sanitized environment backed by our 100% satisfaction guarantee.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => handleScrollTo("#contact")}
                className="group flex items-center justify-center gap-2 rounded-full bg-sky-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-sky-200/50 hover:bg-sky-500 hover:shadow-xl hover:shadow-sky-300/50 transition-all duration-200 active:scale-98"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={() => handleScrollTo("#services")}
                className="flex items-center justify-center rounded-full border border-slate-200 bg-white/70 backdrop-blur-xs px-8 py-4 text-base font-bold text-slate-800 shadow-xs hover:bg-white hover:border-slate-300 transition-all duration-200 active:scale-98"
              >
                Our Services
              </button>
            </motion.div>

            {/* Social Trust Metrics */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 sm:mt-12 flex flex-wrap items-center gap-6 border-t border-slate-100 pt-8"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="Customer avatar 1" />
                  <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="Customer avatar 2" />
                  <img className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80" alt="Customer avatar 3" />
                </div>
                <div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs font-bold text-slate-800">4.9/5 from 2,500+ Reviews</p>
                </div>
              </div>

              <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-slate-600">Fully Licensed & Insured</span>
              </div>
            </motion.div>

          </div>

          {/* Hero Visual Right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end z-10"
          >
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              {/* Main Premium Clean Image */}
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=600"
                alt="CleanUSA professional cleaner cleaning a beautiful window"
                className="h-full w-full object-cover"
              />
              {/* Highlight card on top of image */}
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/90 backdrop-blur-md p-4 shadow-lg border border-white/20 flex items-center gap-4">
                <div className="rounded-xl bg-sky-100 p-2 text-sky-600">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-extrabold text-sky-600">Our promise</p>
                  <p className="font-display font-extrabold text-slate-800 text-sm">Gleaming Results or It's Free</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
