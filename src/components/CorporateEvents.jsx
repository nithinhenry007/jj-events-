import React from 'react';
import { Building2, Sparkles, Shield, Monitor, Globe, Users, ArrowUpRight, Award } from 'lucide-react';
import { soundManager } from '../utils/audio';

const CORPORATE_HIGHLIGHTS = [
  {
    icon: Monitor,
    title: 'Architectural Staging & Technology',
    desc: 'Bespoke gold jali fretwork backdrops, seamless curved 8K LED walls, and intelligent lighting design tailored for high-profile keynotes.'
  },
  {
    icon: Shield,
    title: 'VVIP Protocol & Confidentiality',
    desc: 'Flawless security logistics, diplomatic protocol management, and strict NDA-guaranteed execution for global leaders and enterprise executives.'
  },
  {
    icon: Globe,
    title: 'Turnkey Hospitality Integration',
    desc: 'Harmonious fusion of traditional Indian warmth with international five-star hospitality standards and culinary excellence.'
  },
  {
    icon: Award,
    title: 'Landmark Brand Launches & Galas',
    desc: 'Immersive experiential reveals, awards ceremonies, and milestone celebrations engineered to leave a permanent impression.'
  }
];

export default function CorporateEvents({ onOpenConcierge }) {
  return (
    <section id="corporate" className="py-16 sm:py-24 bg-onyx-950 relative overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-gold-600/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 mb-3">
            <Building2 className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
              Enterprise & High-Society Summits
            </span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-sandstone-50 tracking-tight">
            Corporate Galas of Global Distinction
          </h2>
          <p className="text-sandstone-300 text-sm sm:text-base lg:text-lg mt-2 sm:mt-3">
            From leadership summits to prestigious industry awards, we engineer turnkey corporate galas with architectural grandeur and seamless technology.
          </p>
        </div>

        {/* 2-Column Split: Visual Showcase + Capability Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Corporate Stage Photography (6 Cols) */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-gold-500/30 shadow-royal-card group">
              <img
                src="/images/corporate_gala.jpg"
                alt="Luxury Corporate Awards Gala by JJ Events"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx-950 via-transparent to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 p-3.5 sm:p-4 rounded-xl bg-onyx-950/85 backdrop-blur-md border border-gold-500/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                      Production Highlight
                    </p>
                    <p className="font-cinzel text-xs sm:text-base font-bold text-sandstone-50">
                      Innovate & Elevate Global Summit
                    </p>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono text-sandstone-400 bg-onyx-900 px-2 py-1 rounded border border-gold-500/20">
                    1,200 Delegates
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Core Enterprise Pillars (6 Cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {CORPORATE_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-glass-card border border-gold-500/20 shadow-royal-card space-y-2 hover:border-gold-400/40 transition-all duration-300"
                  >
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-cinzel text-xs sm:text-sm font-bold text-sandstone-100">
                      {item.title}
                    </h3>
                    <p className="text-xs text-sandstone-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Corporate Consultation CTA */}
            <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => {
                  soundManager.playTempleChime();
                  onOpenConcierge({ eventType: 'Corporate Leadership Gala' });
                }}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-500 text-onyx-950 hover:bg-gold-400 active:scale-[0.98] transition-all duration-300 shadow-gold-sm flex items-center justify-center space-x-2 border border-gold-200 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-onyx-950" />
                <span>Inquire for Corporate Gala</span>
              </button>
              <span className="text-xs text-sandstone-400 text-center sm:text-left w-full sm:w-auto">
                Turnkey production and seamless luxury event execution.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
