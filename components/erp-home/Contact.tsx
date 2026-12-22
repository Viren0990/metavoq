'use client';

import React from 'react';
import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <section id="contact" className="relative w-full bg-[#FDFAF3] -mt-12 z-40 py-24 px-6 md:px-12 shadow-[0_-50px_100px_rgba(0,0,0,0.1)] scroll-mt-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
        
        {/* LEFT SIDE */}
        <div className="flex-1 space-y-8">
           <div>
            <p className="text-[#80601F] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Get Started
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1C1813] leading-tight">
              Ready to <span className="text-[#80601F]">Transform</span> Your Jewelry Business?
            </h2>
          </div>
          <p className="text-[#665E52] leading-relaxed">
            Book a personalized demo with our experts.
          </p>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div className="flex-1 bg-[#F6F0E3] p-8 md:p-12 rounded-3xl border border-[#D6B373]/10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}