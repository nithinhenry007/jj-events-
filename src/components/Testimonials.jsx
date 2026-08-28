import React from 'react';
import { Star, Sparkles, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Ananya & Siddharth Mehta',
    quote: 'JJ Events transformed our celebration into a fairytale of 20,000 fresh marigolds and twilight reflecting pools. Every single guest was left completely speechless.',
    rating: 5,
    event: '4-Day Grand Royal Destination Wedding',
    highlight: 'Water Mandap & Procession'
  },
  {
    name: 'Dr. Vikramaditya & Devika Rathore',
    quote: 'The level of perfection, precision, and authentic Vedic rituals orchestrated by the JJ Events team was unmatched. They handled 800 guests effortlessly.',
    rating: 5,
    event: 'Regal Sangeet & Musical Reception Gala',
    highlight: 'Mirror Stage & Concert Sound'
  },
  {
    name: 'Kabir & Natasha Oberoi',
    quote: 'From custom culinary menus to private oceanfront fireworks, JJ Events set a new benchmark for luxury celebration and hospitality.',
    rating: 5,
    event: 'Destination Beachside Wedding & Gala',
    highlight: 'Drone Light Show & Sunset Altar'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-onyx-950 relative overflow-hidden">
      
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-600/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
              Client Chronicles
            </span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-sandstone-50 tracking-tight">
            Words of Royal Distinction
          </h2>
          <p className="text-sandstone-300 text-sm sm:text-base lg:text-lg mt-2 sm:mt-3">
            Reflections from families and couples whose celebrations we brought to life.
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="bg-glass-card rounded-2xl p-6 sm:p-8 border border-gold-500/25 relative flex flex-col justify-between shadow-royal-card hover:border-gold-400/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* 5-Star Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-mono text-gold-400/90 bg-onyx-950/80 px-2.5 py-1 rounded-full border border-gold-500/20">
                    {item.highlight}
                  </span>
                </div>

                {/* Quote text */}
                <p className="text-sandstone-200 text-xs sm:text-sm leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Event */}
              <div className="pt-6 border-t border-gold-500/15 mt-6">
                <p className="font-cinzel text-sm sm:text-base font-bold text-sandstone-50">
                  {item.name}
                </p>
                <p className="text-xs text-gold-400/90 mt-0.5">
                  {item.event}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
