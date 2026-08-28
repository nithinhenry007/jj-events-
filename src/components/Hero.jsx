import React from 'react';
import { Sparkles, MessageCircle, Crown, MapPin, Phone } from 'lucide-react';
import { soundManager } from '../utils/audio';

export default function Hero({ onOpenConcierge }) {
  const primaryPhone = '+91 99496 26201';
  const secondaryPhone = '+91 99631 41707';

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-onyx-950">
      
      {/* Full-Cover Background Image of Grand Indian Palace Event */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero_palace_full.jpg"
          alt="Royal Indian Celebration & Event Management by JJ Events"
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
          loading="eager"
        />
        
        {/* Layered Cinematic Scrims for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-onyx-950/45 to-onyx-950/70" />
        <div className="absolute inset-0 bg-radial-vignette opacity-70" />
      </div>

      {/* Floating Diya Light Sparkles */}
      <div className="absolute top-1/3 left-12 w-2.5 h-2.5 rounded-full bg-gold-300 blur-[1px] animate-diya hidden md:block z-10" />
      <div className="absolute top-1/4 right-20 w-3 h-3 rounded-full bg-marigold-400 blur-[2px] animate-diya hidden md:block z-10" style={{ animationDelay: '2s' }} />

      {/* Main Center Hero Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto text-center pt-28 sm:pt-32 pb-8 flex flex-col items-center">
        
        {/* Eyebrow Pill with Official Mark */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-onyx-950/80 backdrop-blur-md border border-gold-400/40 mb-5 shadow-gold-sm">
          <div className="w-5 h-5 rounded-full overflow-hidden border border-gold-400/80 shrink-0">
            <img src="/images/logo.png" alt="JJ Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-gold-200 font-semibold">
            All Celebrations · Weddings · Parties · Corporate Galas
          </span>
        </div>

        {/* Grand Royal Headline */}
        <h1 className="font-cinzel text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-sandstone-50 leading-[1.06] drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] max-w-4xl">
          Grandeur Crafted. <br />
          <span className="text-gold-gradient italic font-serif font-normal">Traditions Immortalized.</span>
        </h1>

        {/* Concise Value Prop */}
        <p className="text-base sm:text-lg md:text-xl text-sandstone-200 leading-relaxed max-w-[58ch] mt-5 drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
          Bespoke management for all celebrations: Weddings, Naming Ceremonies, 1st Birthdays, Parties, Stage Decor, and Corporate Galas.
        </p>

        {/* Dual Floating CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            href={`https://wa.me/919949626201?text=${encodeURIComponent('Hello JJ Events, I would like to get a quote and plan an event.')}`}
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_30px_rgba(37,211,102,0.4)] active:scale-[0.98] transition-all duration-300 flex items-center space-x-2.5 border border-emerald-400 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
            <span>Chat on WhatsApp</span>
          </a>

          <button
            onClick={() => {
              soundManager.playTempleChime();
              onOpenConcierge();
            }}
            className="px-7 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-onyx-950 bg-gold-500 hover:bg-gold-400 shadow-gold-sm border border-gold-200 backdrop-blur-md active:scale-[0.98] transition-all duration-300 flex items-center space-x-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-onyx-950" />
            <span>Plan Celebration</span>
          </button>
        </div>

        {/* Direct Phone Numbers Footnote */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-sandstone-300 mt-6 bg-onyx-950/70 backdrop-blur-md px-5 py-2 rounded-full border border-gold-500/25">
          <span className="flex items-center space-x-1.5 text-gold-300 font-semibold">
            <Phone className="w-3.5 h-3.5 text-gold-400" />
            <span>Primary: <a href="tel:+919949626201" className="hover:underline">{primaryPhone}</a></span>
          </span>
          <span className="text-gold-500/50">·</span>
          <span>Secondary: <a href="tel:+919963141707" className="hover:underline text-sandstone-300 hover:text-gold-300">{secondaryPhone}</a></span>
        </div>

      </div>

      {/* Trust Badges Strip at Bottom */}
      <div className="relative z-10 border-t border-gold-500/20 bg-onyx-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            
            <div className="flex flex-col items-center justify-center">
              <span className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-300">500+</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-sandstone-300 mt-0.5">Events Executed</span>
            </div>

            <div className="flex flex-col items-center justify-center">
              <span className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-300">100%</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-sandstone-300 mt-0.5">All Event Types</span>
            </div>

            <div className="flex flex-col items-center justify-center">
              <span className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-300">14 yrs</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-sandstone-300 mt-0.5">Trusted Experience</span>
            </div>

            <div className="flex flex-col items-center justify-center">
              <span className="font-cinzel text-2xl sm:text-3xl font-bold text-gold-300">Fast</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-sandstone-300 mt-0.5">WhatsApp Quotations</span>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
