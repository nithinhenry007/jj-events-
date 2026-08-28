import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Sparkles, MessageCircle, Phone } from 'lucide-react';
import { soundManager } from '../utils/audio';

export default function Navbar({ onOpenConcierge }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryPhone = '+91 99496 26201';
  const secondaryPhone = '+91 99631 41707';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const active = soundManager.toggleAmbience();
    setIsMuted(!active);
    if (active) {
      soundManager.playTempleChime();
    }
  };

  const navLinks = [
    { name: 'Gallery', href: '#gallery' },
    { name: 'Craftsmanship', href: '#craftsmanship' },
    { name: 'Corporate Galas', href: '#corporate' },
    { name: 'Get Estimate', href: '#estimate' },
    { name: 'Stories', href: '#testimonials' },
  ];

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-500">
      {/* Floating Pill Flying Header */}
      <div className={`max-w-6xl mx-auto rounded-full transition-all duration-500 px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between border ${
        isScrolled 
          ? 'bg-onyx-950/90 backdrop-blur-2xl border-gold-500/35 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.9)]' 
          : 'bg-onyx-950/50 backdrop-blur-xl border-gold-500/20 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.6)]'
      }`}>
        
        {/* Official User Logo */}
        <a 
          href="#" 
          className="flex items-center space-x-2.5 sm:space-x-3 group"
          onClick={() => soundManager.playTempleChime()}
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-gold-400/60 shadow-gold-sm group-hover:scale-105 transition-all duration-300 bg-onyx-950 flex items-center justify-center p-0.5">
            <img 
              src="/images/logo.png" 
              alt="JJ Event Management Official Logo" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-cinzel text-sm sm:text-base font-bold tracking-widest text-gold-100 group-hover:text-gold-300 transition-colors">
              JJ EVENTS
            </span>
            <span className="text-[8px] uppercase tracking-[0.25em] text-gold-400 font-medium -mt-0.5 hidden sm:block">
              Royal Indian Celebrations
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-wider text-sandstone-200 hover:text-gold-300 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300 font-medium"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Calming Indian Instrumental Music Toggle */}
          <button
            onClick={toggleSound}
            type="button"
            title={isMuted ? "Play Calming Indian Instrumental Music" : "Mute Music"}
            className={`p-2 sm:p-2.5 rounded-full border transition-all duration-300 flex items-center justify-center cursor-pointer ${
              !isMuted 
                ? 'bg-gold-500/25 border-gold-400 text-gold-300 shadow-gold-sm animate-pulse' 
                : 'bg-onyx-900/70 border-gold-500/25 text-sandstone-300 hover:border-gold-400 hover:text-gold-300'
            }`}
          >
            {!isMuted ? <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-300" /> : <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>

          {/* Direct WhatsApp Action to Primary Number */}
          <a
            href="https://wa.me/919949626201?text=Hello%20JJ%20Events,%20I%20would%20like%20to%20inquire%20about%20event%20management%20and%20decorations."
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-emerald-700/80 hover:bg-emerald-600 text-white border border-emerald-500/40 shadow-sm transition-all cursor-pointer"
            title="Chat on WhatsApp (+91 99496 26201)"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white text-emerald-700" />
            <span>WhatsApp</span>
          </a>

          {/* Consultation CTA */}
          <button
            onClick={() => {
              soundManager.playTempleChime();
              onOpenConcierge();
            }}
            className="inline-flex items-center space-x-1.5 sm:space-x-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider bg-gold-500 text-onyx-950 shadow-gold-sm hover:shadow-gold-glow hover:bg-gold-400 active:scale-[0.98] transition-all duration-300 border border-gold-200/50 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-onyx-950" />
            <span>Plan Event</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-sandstone-200 hover:text-gold-300 hover:bg-onyx-900/60 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

      </div>

      {/* Mobile Floating Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-onyx-950/95 border border-gold-500/30 backdrop-blur-2xl p-5 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl">
          <div className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-medium uppercase tracking-wider text-sandstone-200 hover:text-gold-400 py-1.5 px-3 rounded-lg hover:bg-onyx-900/60"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 border-t border-gold-500/20 space-y-2">
              <a
                href="https://wa.me/919949626201?text=Hello%20JJ%20Events,%20I%20would%20like%20to%20inquire%20about%20event%20planning."
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>WhatsApp: {primaryPhone}</span>
              </a>

              <div className="p-3 rounded-xl bg-onyx-900 text-xs space-y-1 text-sandstone-300">
                <p className="text-[10px] uppercase text-gold-400 font-bold">Direct Call Hotlines:</p>
                <p>Primary: <a href={`tel:${primaryPhone.replace(/\s+/g, '')}`} className="font-mono text-sandstone-100 font-semibold">{primaryPhone}</a></p>
                <p>Secondary: <a href={`tel:${secondaryPhone.replace(/\s+/g, '')}`} className="font-mono text-sandstone-100 font-semibold">{secondaryPhone}</a></p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
