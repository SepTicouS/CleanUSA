import React from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock
} from "lucide-react";

export default function Contact() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100" id="contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100/65 px-3 py-1  rounded-full inline-block">
            Get In Touch
          </span>
          <h2 className="mt-4 font-display text-4xl font-black text-slate-900 tracking-tight">
            Let Our Team Help You Today
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500 leading-relaxed">
            Have questions about our eco-friendly chemical-free sanitizers, commercial coverage, or customized deep cleaning? 
            Reach out directly via phone or email, or drop by our office. We are happy and ready to help!
          </p>
        </div>

        {/* 4-Column Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Phone Card */}
          <a 
            href="tel:+18005550199" 
            className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-slate-150/80 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-100/35 transition-all duration-300 group"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 group-hover:bg-sky-100 group-hover:scale-105 transition-all duration-300 mb-5">
              <Phone className="h-6 w-6" />
            </div>
            <p className="text-[11px] uppercase font-bold tracking-widest text-slate-400">Call Us</p>
            <p className="font-display font-bold text-slate-800 text-lg mt-2 hover:text-sky-600 transition-colors">(800) 555-0199</p>
            <p className="text-xs text-slate-400 mt-1.5 font-medium">Response within 2 minutes</p>
          </a>

          {/* Email Card */}
          <a 
            href="mailto:support@cleanusa.example.com" 
            className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-slate-150/80 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-100/35 transition-all duration-300 group"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 group-hover:bg-sky-100 group-hover:scale-105 transition-all duration-300 mb-5">
              <Mail className="h-6 w-6" />
            </div>
            <p className="text-[11px] uppercase font-bold tracking-widest text-slate-400">Our Email</p>
            <p className="font-display font-medium text-slate-850 text-sm mt-2 break-all px-1 hover:text-sky-600 transition-colors">
              support@cleanusa.example.com
            </p>
            <p className="text-xs text-slate-400 mt-1.5 font-medium">Checked 24/7 by dispatch</p>
          </a>

          {/* Hours Card */}
          <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-slate-150/80">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-500 mb-5">
              <Clock className="h-6 w-6" />
            </div>
            <p className="text-[11px] uppercase font-bold tracking-widest text-slate-400">Operating Hours</p>
            <p className="font-display font-semibold text-slate-800 text-sm mt-2">Mon – Sat: 7:00 AM – 8:00 PM</p>
            <p className="text-xs text-slate-400 mt-1.5 font-medium">Closed on Sunday</p>
          </div>

          {/* Location Card */}
          <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white border border-slate-150/80">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-500 mb-5">
              <MapPin className="h-6 w-6" />
            </div>
            <p className="text-[11px] uppercase font-bold tracking-widest text-slate-400">Our Address</p>
            <p className="font-semibold text-slate-800 text-sm mt-2">100 Broadway, New York, NY 10005</p>
            <p className="text-xs text-slate-400 mt-1.5 font-medium">Serving all metropolitan regions</p>
          </div>

        </div>

      </div>
    </section>
  );
}
