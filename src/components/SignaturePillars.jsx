import React, { useState } from 'react';
import { Crown, Sparkles, Music2, Flower2, ShieldCheck, Gem, Check } from 'lucide-react';
import { soundManager } from '../utils/audio';

const PILLARS = [
  {
    id: 'scenography',
    title: 'Architectural Scenography & Mandaps',
    subtitle: 'Living Fairytale Architecture',
    icon: Gem,
    image: '/images/royal_mandap.jpg',
    description: 'Transforming open landscapes and grand venues into breathtaking monumental stages using 20,000+ hand-selected fresh blooms, floating lotus reflecting pools, and heritage jali fretwork.',
    deliverables: [
      'Twilight Vedic water mandap over reflecting pools',
      'Cascading botanical floral chandeliers & ceilings',
      'Artisanal carved heritage pillars & royal chhatris',
      'Custom 3D environmental mood lighting & candle arrays'
    ]
  },
  {
    id: 'entertainment',
    title: 'Concert Symphonies & Royal Artists',
    subtitle: 'Acoustic Mastery & High Energy',
    icon: Music2,
    image: '/images/sangeet_night.jpg',
    description: 'Engineering concert-grade acoustic environments, mirror-finish custom dance floors, and private performances by top celebrity artists, classical sitar symphonies, and renowned international DJs.',
    deliverables: [
      '60-foot mirror-finish custom dance floor production',
      'Celebrity artist booking & backstage management',
      'Intelligent beam light choreography & laser mapping',
      'Live classical sitar, santoor, and flute ensembles'
    ]
  },
  {
    id: 'processions',
    title: 'Baraat & Ceremonial Grandeur',
    subtitle: 'Regal Pageantry & Timeless Rituals',
    icon: Crown,
    image: '/images/haldi_ceremony.jpg',
    description: 'Orchestrating unforgettable arrival pageantry with vintage automotive convoys, decorated royal elephants, 50-piece traditional dhol troupes, and choreographed flower petal showers.',
    deliverables: [
      'Vintage royal car convoys & decorated elephant baraats',
      'Artisanal brass uruli flower petal shower installations',
      'Grand 108 Diya twilight water aarti ceremonies',
      'Traditional folk fusion & Sufi night stage setups'
    ]
  },
  {
    id: 'concierge',
    title: 'Turnkey Hospitality & VVIP Protocol',
    subtitle: 'White-Glove Guest Management',
    icon: ShieldCheck,
    image: '/images/mehendi_carnival.jpg',
    description: 'Delivering end-to-end luxury hospitality from private airport charters to bespoke suite styling, round-the-clock guest desks, and customized artisanal gifting hampers.',
    deliverables: [
      'Dedicated 24/7 guest concierge & luggage coordination',
      'Private charter logistics & luxury fleet management',
      'Customized artisanal welcome hampers & itineraries',
      'Strict confidentiality and privacy protection protocols'
    ]
  }
];

export default function SignaturePillars({ onOpenConcierge }) {
  const [activeTab, setActiveTab] = useState(0);
  const current = PILLARS[activeTab];

  const handleSelectPillar = (idx) => {
    soundManager.playTempleChime();
    setActiveTab(idx);
  };

  return (
    <section id="craftsmanship" className="py-16 sm:py-24 bg-onyx-900/90 relative overflow-hidden border-t border-b border-gold-500/20">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
              Signature Capabilities
            </span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-sandstone-50 tracking-tight">
            The Pillars of Royal Craftsmanship
          </h2>
          <p className="text-sandstone-300 text-sm sm:text-base lg:text-lg mt-2 sm:mt-3">
            Every celebration by JJ Events is constructed upon four core disciplines of bespoke production, from monumental scenography to discreet white-glove hospitality.
          </p>
        </div>

        {/* Interactive Pillar Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 mb-8 sm:mb-10">
          {PILLARS.map((pillar, idx) => {
            const isSelected = activeTab === idx;
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.id}
                onClick={() => handleSelectPillar(idx)}
                className={`p-3.5 sm:p-4 rounded-xl border text-left transition-all duration-300 flex items-start space-x-3 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-onyx-800 to-onyx-950 border-gold-400 shadow-gold-sm -translate-y-1'
                    : 'bg-onyx-950/60 border-gold-500/15 hover:border-gold-500/40 text-sandstone-400'
                }`}
              >
                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                  isSelected ? 'bg-gold-500 text-onyx-950 shadow-gold-sm' : 'bg-onyx-900 border border-gold-500/20 text-gold-400'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <span className={`text-[10px] uppercase tracking-wider block font-medium ${
                    isSelected ? 'text-gold-400' : 'text-sandstone-400'
                  }`}>
                    Pillar 0{idx + 1}
                  </span>
                  <p className={`font-cinzel text-xs sm:text-sm font-bold mt-0.5 line-clamp-1 ${
                    isSelected ? 'text-sandstone-50' : 'text-sandstone-300'
                  }`}>
                    {pillar.title.split('&')[0]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Showcase Panel */}
        <div className="bg-glass-card rounded-2xl border border-gold-500/30 overflow-hidden shadow-royal-card p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Pillar Visual Showcase (5 Cols) */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-gold-500/30 shadow-lg group">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="mt-2.5 text-center">
                <span className="text-xs text-gold-300 font-medium">
                  {current.subtitle}
                </span>
              </div>
            </div>

            {/* Right Column: Narrative & Deliverables (7 Cols) */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gold-400 font-bold">
                  Pillar 0{activeTab + 1} · {current.subtitle}
                </span>
                <h3 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-bold text-sandstone-50 mt-1">
                  {current.title}
                </h3>
                <p className="text-sandstone-300 text-xs sm:text-sm lg:text-base mt-2 leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Deliverables Grid */}
              <div className="space-y-2.5 pt-1">
                <p className="text-xs uppercase tracking-wider text-gold-400 font-semibold">
                  Turnkey Scope of Delivery:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                  {current.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-sandstone-200 bg-onyx-950/60 p-2.5 rounded-lg border border-gold-500/15">
                      <Check className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    soundManager.playTempleChime();
                    onOpenConcierge({ eventType: current.title });
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-500 text-onyx-950 hover:bg-gold-400 active:scale-[0.98] transition-all duration-300 shadow-gold-sm flex items-center justify-center space-x-2 border border-gold-200 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Inquire for This Discipline</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
