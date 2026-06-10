import React from "react";
import { motion } from "motion/react";
import { 
  Users, 
  Leaf, 
  Clock, 
  Heart,
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      id: "pro",
      title: "Trained Professionals",
      description: "Our staff is fully background-checked, vetted, and rigorously trained in modern disinfecting protocols.",
      icon: <Users className="h-6 w-6 text-sky-600" />
    },
    {
      id: "eco",
      title: "Eco-Friendly Products",
      description: "Non-toxic, bio-degradable, and allergen-free formulas safe for your children, pets, and the planet.",
      icon: <Leaf className="h-6 w-6 text-sky-600" />
    },
    {
      id: "sched",
      title: "Flexible Scheduling",
      description: "Book custom times that fit your specific routine — whether daily, weekly, bi-weekly, or single-session.",
      icon: <Clock className="h-6 w-6 text-sky-600" />
    },
    {
      id: "sat",
      title: "100% Satisfaction Guarantee",
      description: "If you are not absolutely thrilled, tell us within 24 hours, and we'll re-clean the area entirely for free.",
      icon: <Heart className="h-6 w-6 text-sky-600" />
    }
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100/65 px-3 py-1 rounded-full inline-block">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Setting the Gold Standard in Nationwide Cleaning
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Every home tells a story. We make sure yours is clean, hygienic, and perfectly ordered so you can focus on what matters most.
          </p>
        </div>

        {/* Benefits Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-start p-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-600 mb-5 shadow-xs">
                {benefit.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Single Large Side-By-Side Split Screen Image */}
        <div className="mt-16 bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-100">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h3 className="font-display text-2xl font-black text-slate-800">
              The CleanUSA Standard
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Compare a typical living room's recovery. Side-by-side visual demonstration of our deep-detailing work.
            </p>
          </div>

          {/* S-B-S Split Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
            
            {/* Dirty Before */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-slate-200/60 aspect-[16/10] bg-slate-100 group shadow-lg transition-all duration-300 hover:shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
                alt="Living room in disarray prior to professional thorough cleaning"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102 brightness-[0.75] contrast-[0.9] saturate-[0.85] sepia-[0.1]"
              />
              <div className="absolute top-4 left-4 z-10 bg-slate-900/95 backdrop-blur-md px-3.5 py-2 text-xs font-black tracking-widest text-slate-150 uppercase rounded-lg shadow-md border border-white/10">
                BEFORE
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-5">
                <p className="text-xs text-slate-100 font-bold uppercase tracking-wider">cluttered countertops, calcium deposits, and dust collection</p>
              </div>
            </div>

            {/* Clean After */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-sky-450 aspect-[16/10] bg-sky-50 group shadow-xl shadow-sky-100/40 transition-all duration-300 hover:shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
                alt="Living room following professional pristine detailing and sanitizing"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102 brightness-[1.05] contrast-[1.05] saturate-[1.1]"
              />
              <div className="absolute top-4 right-4 z-10 bg-emerald-600/95 backdrop-blur-md px-3.5 py-2 text-xs font-black tracking-widest text-white uppercase rounded-lg shadow-md border border-white/10">
                AFTER CLEANING
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                <p className="text-xs text-white font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-sky-400 animate-pulse" />
                  <span>Sanitized, polished, refreshed and crystal-clear</span>
                </p>
              </div>
            </div>

          </div>

          {/* Big Bold Trust Caption */}
          <div className="mt-10 text-center animate-pulse">
            <p className="font-display text-xl sm:text-2xl font-extrabold text-sky-600 tracking-tight flex items-center justify-center gap-2">
              <span>"This is what we do, every single time."</span>
            </p>
            <p className="mt-2 text-xs text-slate-400 font-medium">No detail left unchecked, no compromises made.</p>
          </div>

        </div>

      </div>
    </section>
  );
}
