import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased overflow-x-hidden">
      {/* 1. Sticky Navigation Bar */}
      <Navbar />

      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Services Section & Before/After Drag Sliders */}
        <Services />

        {/* 4. Why Choose Us Section & Large Split Image Showcase */}
        <WhyChooseUs />

        {/* 5. Customer Testimonials */}
        <Testimonials />

        {/* 6. Call-to-Action Strip & 7. Contact Info with Quote Form */}
        <Contact />
      </main>

      {/* 8. Professional Brand Footer */}
      <Footer />
    </div>
  );
}
