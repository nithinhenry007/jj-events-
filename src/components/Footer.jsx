import React from 'react';
import { Sparkles, Phone, MessageCircle, ShieldCheck, Heart, Crown, Award, CheckCircle2 } from 'lucide-react';
import { soundManager } from '../utils/audio';

export default function Footer({ onOpenConcierge }) {
  const primaryPhone = '+91 99496 26201';
  const secondaryPhone = '+91 99631 41707';

  const guarantees = [
    {
      title: 'Turnkey Event Execution',
      desc: 'Complete end-to-end management for all celebrations, weddings, and parties.'
    },
    {
      title: 'Direct WhatsApp Quotations',
      desc: 'Instant personalized consultation and photo catalogs directly on WhatsApp.'
    },
    {
      title: 'Custom Stage & Floral Styling',
      desc: 'Authentic botanical florals, thematic lighting, and concert-grade audio production.'
    },
    {
      title: 'Dedicated Direct Hotlines',
      desc: '24/7 client coordination with dedicated lead planning directors.'
    }
  ];

  return (
    <footer className="bg-onyx-950 text-sandstone-300 border-t border-gold-500/20 pt-14 sm:pt-16 pb-10 sm:pb-12 relative overflow-hidden">
      
      {/* Background jali motif */}
      <div className="absolute inset-0 jali-pattern-bg pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tier: Brand with User Official Logo & Direct Contact Callouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 sm:pb-14 border-b border-gold-500/15">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-400/60 shadow-gold-sm bg-onyx-950 flex items-center justify-center p-0.5 shrink-0">
                <img 
                  src="/images/logo.png" 
                  alt="JJ Event Management Official Logo" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="font-cinzel text-xl sm:text-2xl font-bold tracking-widest text-gold-100 block">
                  JJ EVENTS
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-gold-400 font-medium">
                  Royal Celebrations & All Event Management
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-sandstone-300 max-w-sm leading-relaxed">
              Orchestrating every milestone celebration: from grand destination weddings and Christian ceremonies to naming ceremonies, 1st birthdays, and corporate galas.
            </p>

            {/* Direct WhatsApp and Calling CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`https://wa.me/919949626201?text=${encodeURIComponent('Hello JJ Events, I would like to get a quote and plan my event.')}`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white transition-all duration-300 shadow-[0_0_20px_rgba(37,211,102,0.3)] flex items-center space-x-2 border border-emerald-400 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  soundManager.playTempleChime();
                  onOpenConcierge();
                }}
                className="px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-500 text-onyx-950 hover:bg-gold-400 transition-all duration-300 shadow-gold-sm cursor-pointer"
              >
                Book Consultation
              </button>
            </div>

            {/* Hotline numbers summary */}
            <div className="p-3.5 rounded-xl bg-onyx-900/80 border border-gold-500/20 text-xs space-y-2 mt-2">
              <p className="text-[10px] uppercase text-gold-400 font-bold flex items-center space-x-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Direct Contact Hotlines:</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                <div>
                  <span className="text-[10px] text-sandstone-400 block">Primary Mobile:</span>
                  <a href={`tel:${primaryPhone.replace(/\s+/g, '')}`} className="font-mono text-sandstone-100 hover:text-gold-300 font-bold text-sm">
                    {primaryPhone}
                  </a>
                </div>
                <div>
                  <span className="text-[10px] text-sandstone-400 block">Secondary Mobile:</span>
                  <a href={`tel:${secondaryPhone.replace(/\s+/g, '')}`} className="font-mono text-sandstone-100 hover:text-gold-300 font-bold text-sm">
                    {secondaryPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Service & Excellence Pillars (No addresses) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guarantees.map((item, idx) => (
              <div key={idx} className="bg-onyx-900/60 p-4 rounded-xl border border-gold-500/15 space-y-1.5">
                <p className="font-cinzel text-sm font-bold text-gold-300 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>{item.title}</span>
                </p>
                <p className="text-xs text-sandstone-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Tier: Assurance & Copyright */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sandstone-500 text-center sm:text-left">
          <p>© 2026 JJ Events Management. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-wider text-sandstone-400">
            <span>All Celebrations & Decor</span>
            <span>·</span>
            <span>Client Privacy NDA</span>
            <span>·</span>
            <span>Turnkey Execution</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
