import React from "react";
import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { TestimonialItem } from "../types";

export default function Testimonials() {
  const reviews: TestimonialItem[] = [
    {
      id: "rev1",
      name: "Sarah Jenkins",
      role: "Homeowner in Austin, TX",
      rating: 5,
      text: "CleanUSA has completely changed my weekends! I used to spend hours scrubbing, but now their team comes inside, does a deep sterile clean, and leaves everything smelling like freshly squeezed lavender. Incredible!",
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    },
    {
      id: "rev2",
      name: "Michael Chen",
      role: "Office Admin at Apex Tech",
      rating: 5,
      text: "We hired CleanUSA for our headquarters and couldn't be more pleased. They clean overnight, and our staff walks into a pristine, sanitized workspace every single morning. Their attention to detail on glass partitions is stunning.",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    },
    {
      id: "rev3",
      name: "Emily Rodriguez",
      role: "Property Manager",
      rating: 5,
      text: "For move-out cleaning, they are my absolute go-to. Renters frequently leave apartments in a messy slate, but CleanUSA restores everything so beautifully that the unit looks completely brand new for the next showing.",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=150&h=150&q=80"
    }
  ];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-50/45 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100/65 px-3 py-1 rounded-full inline-block">
            Customer Success
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Loved by Thousands of Home & Business Owners
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Don't just take our word for it. Here is what real clients say about the professional quality and trustworthiness of CleanUSA.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              id={`testimonial-card-${rev.id}`}
              className="relative flex flex-col justify-between rounded-3xl bg-white border border-slate-100 p-8 shadow-xs hover:shadow-lg transition-all duration-300 group select-none"
            >
              {/* Quote Icon Background ornament */}
              <div className="absolute top-6 right-8 text-sky-100 group-hover:text-sky-200 transition-colors pointer-events-none">
                <Quote className="h-10 w-10 fill-current" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex items-center gap-0.5 mb-5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Content text */}
                <p className="text-slate-600 text-sm leading-relaxed italic relative z-10">
                  "{rev.text}"
                </p>
              </div>

              {/* Profile details */}
              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center gap-4">
                <img 
                  src={rev.avatarUrl} 
                  alt={rev.name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-sky-100 ring-2 ring-sky-50 shadow-xs" 
                />
                <div>
                  <h4 className="font-display font-extrabold text-slate-900 text-sm leading-tight">
                    {rev.name}
                  </h4>
                  {rev.role && (
                    <p className="text-[11px] font-semibold text-slate-400 mt-0.5">
                      {rev.role}
                    </p>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <div className="rounded-2xl bg-white border border-slate-100 px-6 py-4 flex flex-col sm:flex-row items-center gap-4 shadow-3xs max-w-lg text-center sm:text-left">
            <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <span className="font-semibold text-sm font-display">G</span>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Verified Client Satisfaction Index</p>
              <p className="text-xs text-slate-400 mt-0.5">Our score remains consistently at 99.4% based on 15,400+ satisfaction surveys.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
