import React from "react";
import { motion } from "motion/react";
import { 
  Home, 
  Building2, 
  Sparkles, 
  Truck, 
  Layers, 
  Wind,
  Eye,
  CheckCircle
} from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { ServiceItem, SliderItem } from "../types";

export default function Services() {
  const services: ServiceItem[] = [
    {
      id: "residential",
      title: "Residential Cleaning",
      description: "Complete house cleaning customized for comfortable living spaces.",
      iconName: "home"
    },
    {
      id: "commercial",
      title: "Commercial Cleaning",
      description: "Spotless workspaces, corporate offices, and retail cleaning services.",
      iconName: "commercial"
    },
    {
      id: "deep-cleaning",
      title: "Deep Cleaning",
      description: "Thorough steam-sanitization focusing on heavy grime and invisible dust.",
      iconName: "deep"
    },
    {
      id: "move",
      title: "Move-In / Move-Out",
      description: "A comprehensive preparation clean making moving simple and stress-free.",
      iconName: "move"
    },
    {
      id: "window",
      title: "Window Cleaning",
      description: "Streak-free transparent window washing inside and out.",
      iconName: "window"
    },
    {
      id: "carpet",
      title: "Carpet Cleaning",
      description: "Deep stain removal, fabric refresh, and hot-water soil extraction.",
      iconName: "carpet"
    }
  ];

  const sliders: SliderItem[] = [
    {
      id: "kitchen",
      category: "Kitchen Space",
      title: "Countertops & Sink Area",
      beforeImg: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800",
      afterImg: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
      description: "Removing stubborn grease stains, baked-on food debris, and heavy water marks."
    },
    {
      id: "bathroom",
      category: "Bathroom Space",
      title: "Tiles & Shower Enclosure",
      beforeImg: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800",
      afterImg: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800",
      description: "Dissolving heavy hard-water deposits, bath scum, mold spores, and grime lines."
    },
    {
      id: "carpet-slider",
      category: "Deep Carpet Care",
      title: "Steam-Extracted Rug Fibers",
      beforeImg: "https://images.unsplash.com/photo-1562886877-f12078502f14?auto=format&fit=crop&q=80&w=800",
      afterImg: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      description: "Extracting embedded sand, severe mud splashes, food spills, and dark stains."
    }
  ];

  const renderIcon = (name: string) => {
    switch (name) {
      case "home":
        return <Home className="h-6 w-6 text-sky-600" />;
      case "commercial":
        return <Building2 className="h-6 w-6 text-sky-600" />;
      case "deep":
        return <Sparkles className="h-6 w-6 text-sky-600" />;
      case "move":
        return <Truck className="h-6 w-6 text-sky-600" />;
      case "window":
        return <Wind className="h-6 w-6 text-sky-600" />;
      case "carpet":
        return <Layers className="h-6 w-6 text-sky-600" />;
      default:
        return <Sparkles className="h-6 w-6 text-sky-600" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-600 bg-sky-100/65 px-3 py-1 rounded-full inline-block">
            Our Expertise
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Premium Cleaning Services Built to Impress
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            We use advanced eco-friendly equipment and certified procedures. Let us handle the dust, grease, and grime while you save time.
          </p>
        </div>

        {/* 6 Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
        >
          {services.map((srv) => (
            <motion.div
              key={srv.id}
              variants={itemVariants}
              id={`service-card-${srv.id}`}
              className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs hover:shadow-lg hover:border-sky-200 hover:-translate-y-1 transition-all duration-300 flex flex-col items-start group"
            >
              <div className="rounded-2xl bg-sky-50 p-4 transition-colors duration-300 group-hover:bg-sky-100">
                {renderIcon(srv.iconName)}
              </div>
              <h3 className="mt-5 font-display text-lg font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors">
                {srv.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                {srv.description}
              </p>
              
              <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-sky-600 group-hover:text-sky-700 transition-colors">
                <CheckCircle className="h-4 w-4 text-sky-400" />
                <span>Eco-safe Products</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* See the Difference Slider Row */}
        <div className="border-t border-slate-100 pt-20">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sky-600 mb-2">
                <Eye className="h-5 w-5" />
                <span className="text-sm font-bold tracking-widest uppercase">Interactive Showcase</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                See the Difference
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                CleanUSA delivers amazing results you can physically test! Drag the slider handle on any of the 3 cards below to witness our thorough transformations firsthand.
              </p>
            </div>
            
            <div className="mt-4 lg:mt-0 flex items-center gap-2 text-xs text-sky-600 font-bold bg-sky-50 border border-sky-100 px-4 py-2 rounded-lg self-start">
              <span>Swipe or Drag Handles Left & Right</span>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {sliders.map((slider) => (
              <BeforeAfterSlider key={slider.id} item={slider} />
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
