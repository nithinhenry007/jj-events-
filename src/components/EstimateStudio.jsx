import React, { useState } from 'react';
import { Sparkles, MessageCircle, Users, Check, Phone, ShieldCheck, Heart, Crown, PartyPopper, Baby, Flame, Cake, Building2, Flower2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/audio';

const ALL_EVENT_CATEGORIES = [
  {
    category: 'Weddings & Pre-Wedding Ceremonies',
    events: [
      { id: 'royal-wedding', name: 'Grand Royal & Destination Weddings', icon: Crown },
      { id: 'christian-wedding', name: 'Christian Weddings & Beachside Altars', icon: Heart },
      { id: 'sangeet-night', name: 'Sangeet & Musical Night Extravaganzas', icon: Sparkles },
      { id: 'haldi-mehendi', name: 'Haldi, Mehendi & Sundowner Carnivals', icon: Flower2 },
      { id: 'engagement', name: 'Engagement & Ring Ceremonies', icon: Crown },
      { id: 'reception', name: 'Grand Wedding Receptions & Cocktail Galas', icon: Sparkles },
    ]
  },
  {
    category: 'Family Milestones & Traditional Functions',
    events: [
      { id: 'naming-ceremony', name: 'Naming Ceremonies (Namakaran & Cradle)', icon: Baby },
      { id: 'first-birthday', name: '1st Birthdays & Kids Theme Parties', icon: Cake },
      { id: 'milestone-birthday', name: 'Milestone 18th, 21st, 50th & 60th Birthdays', icon: PartyPopper },
      { id: 'baby-shower', name: 'Baby Showers (Seemantham & Godh Bharai)', icon: Baby },
      { id: 'housewarming', name: 'Housewarming (Gruhapravesham) & Puja Decor', icon: Flame },
      { id: 'anniversary', name: 'Anniversary Celebrations & Vow Renewals', icon: Heart },
    ]
  },
  {
    category: 'Parties, Decor & Corporate Gatherings',
    events: [
      { id: 'stage-decor', name: 'Custom Stage, Floral & Theme Decorations', icon: Flower2 },
      { id: 'private-parties', name: 'Luxury Private Parties & Pool Sundowners', icon: PartyPopper },
      { id: 'corporate-summits', name: 'Corporate Summits, Keynotes & Galas', icon: Building2 },
      { id: 'product-launches', name: 'Brand Launches, Product Reveals & Expos', icon: Sparkles },
      { id: 'family-get-togethers', name: 'Exclusive Family Gatherings & Dinners', icon: Users },
    ]
  }
];

const GUEST_RANGES = [
  'Intimate (Under 100 Guests)',
  'Medium (150 - 350 Guests)',
  'Grand (400 - 800 Guests)',
  'Mega Gathering (1000+ Guests)'
];

const CUSTOM_SERVICES = [
  'Custom Floral Mandap & Stage Decoration',
  'Concert Sound, DJ & Dynamic Intelligent Lighting',
  'Master Photography, Cinematic 4K Video & Drone',
  'Catering Coordination & Live Street Food Counters',
  'Welcome Processions, Dhol & Traditional Artists',
  'Theme Entry Gates, Selfie Booths & Balloon Styling'
];

export default function EstimateStudio({ onOpenConcierge }) {
  const [selectedEvent, setSelectedEvent] = useState('Grand Royal & Destination Weddings');
  const [selectedGuests, setSelectedGuests] = useState('Medium (150 - 350 Guests)');
  const [selectedServices, setSelectedServices] = useState([
    'Custom Floral Mandap & Stage Decoration',
    'Concert Sound, DJ & Dynamic Intelligent Lighting',
    'Theme Entry Gates, Selfie Booths & Balloon Styling'
  ]);

  const toggleService = (service) => {
    soundManager.playTempleChime();
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const primaryPhone = '+91 99496 26201';
  const secondaryPhone = '+91 99631 41707';

  // Generate WhatsApp message and redirect URL
  const generateWhatsAppURL = () => {
    const message = `Hello JJ Events, I would like to get a customized estimate for:
- Event: ${selectedEvent}
- Guest Scale: ${selectedGuests}
- Services Required: ${selectedServices.join(', ')}

Please share the customized package details and estimate with me.`;
    return `https://wa.me/919949626201?text=${encodeURIComponent(message)}`;
  };

  const handleWhatsAppRedirect = () => {
    soundManager.playTempleChime();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#25D366', '#C7922E', '#FB8C00', '#FFF6E5']
    });
    window.open(generateWhatsAppURL(), '_blank');
  };

  return (
    <section id="estimate" className="py-24 bg-onyx-900/90 relative overflow-hidden border-t border-b border-gold-500/20">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-gold-600/5 rounded-full blur-[190px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
              Turnkey Event Planning & Estimates
            </span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-sandstone-50 tracking-tight">
            We Manage Every Celebration
          </h2>
          <p className="text-sandstone-300 text-base sm:text-lg mt-3">
            From majestic destination weddings and naming ceremonies to 1st birthdays, luxury parties, and corporate galas. Select your event below and get an instant custom quote directly on WhatsApp.
          </p>
        </div>

        {/* Comprehensive Event Planner Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Comprehensive Events & Service Selector (7 Cols) */}
          <div className="lg:col-span-7 bg-glass-card rounded-2xl p-6 sm:p-8 border border-gold-500/25 space-y-7 shadow-royal-card">
            
            {/* Step 1: Select Event Type across all categories */}
            <div className="space-y-4">
              <label className="text-xs uppercase tracking-wider text-gold-400 font-semibold flex items-center space-x-2">
                <Crown className="w-3.5 h-3.5 text-gold-400" />
                <span>1. Select Your Event Type</span>
              </label>

              <div className="space-y-4">
                {ALL_EVENT_CATEGORIES.map((cat, catIdx) => (
                  <div key={catIdx} className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-sandstone-400">
                      {cat.category}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {cat.events.map((evt) => {
                        const Icon = evt.icon;
                        const isSelected = selectedEvent === evt.name;
                        return (
                          <button
                            key={evt.id}
                            onClick={() => {
                              soundManager.playTempleChime();
                              setSelectedEvent(evt.name);
                            }}
                            className={`p-3 rounded-xl border text-left transition-all flex items-center space-x-2.5 cursor-pointer ${
                              isSelected
                                ? 'bg-gold-500/20 border-gold-400 text-sandstone-50 shadow-gold-sm'
                                : 'bg-onyx-950/60 border-gold-500/15 text-sandstone-300 hover:border-gold-500/35 hover:text-white'
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg shrink-0 ${
                              isSelected ? 'bg-gold-500 text-onyx-950' : 'bg-onyx-900 text-gold-400'
                            }`}>
                              <Icon className="w-3.5 h-3.5" />
                            </div>
                            <span className="text-xs font-semibold line-clamp-1">{evt.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Guest Count Scale */}
            <div className="space-y-3 pt-2 border-t border-gold-500/15">
              <label className="text-xs uppercase tracking-wider text-gold-400 font-semibold flex items-center space-x-2">
                <Users className="w-3.5 h-3.5 text-gold-400" />
                <span>2. Estimated Guest Gathering Scale</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {GUEST_RANGES.map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      soundManager.playTempleChime();
                      setSelectedGuests(range);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer text-xs font-medium ${
                      selectedGuests === range
                        ? 'bg-gold-500/20 border-gold-400 text-sandstone-50 shadow-gold-sm font-semibold'
                        : 'bg-onyx-950/60 border-gold-500/15 text-sandstone-300 hover:border-gold-500/35'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Required Decoration & Services */}
            <div className="space-y-3 pt-2 border-t border-gold-500/15">
              <label className="text-xs uppercase tracking-wider text-gold-400 font-semibold flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                <span>3. Select Required Services & Styling</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CUSTOM_SERVICES.map((srv) => {
                  const isChecked = selectedServices.includes(srv);
                  return (
                    <button
                      key={srv}
                      onClick={() => toggleService(srv)}
                      className={`p-2.5 rounded-xl border flex items-center space-x-2.5 text-left transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-gold-500/10 border-gold-400 text-sandstone-100'
                          : 'bg-onyx-950/40 border-gold-500/10 text-sandstone-300 hover:border-gold-500/25'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        isChecked ? 'bg-gold-500 text-onyx-950 border-gold-400' : 'bg-onyx-900 border-gold-500/30'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="text-[11px] font-medium leading-tight">{srv}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Direct WhatsApp Estimate Card (5 Cols) */}
          <div className="lg:col-span-5 sticky top-28 bg-gradient-to-b from-onyx-850 via-onyx-900 to-onyx-950 p-6 sm:p-8 rounded-2xl border-2 border-gold-500/40 shadow-royal-card space-y-6">
            
            <div className="border-b border-gold-500/20 pb-4">
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-bold block">
                Instant WhatsApp Quotation
              </span>
              <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-sandstone-50 mt-1">
                Custom Blueprint & Quote
              </h3>
              <p className="text-xs text-sandstone-300 mt-1.5 leading-relaxed">
                Connect directly with our planning directors on WhatsApp for an immediate, customized budget estimate suited to your preferences.
              </p>
            </div>

            {/* Selected Event Details Summary */}
            <div className="space-y-3 p-4 rounded-xl bg-onyx-950/70 border border-gold-500/20 text-xs text-sandstone-300">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold block">Selected Event:</span>
                <p className="font-cinzel text-sm font-bold text-sandstone-100 mt-0.5">{selectedEvent}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold block">Gathering Scale:</span>
                <p className="text-xs text-sandstone-200 mt-0.5">{selectedGuests}</p>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold block">Services Selected ({selectedServices.length}):</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedServices.map((s, i) => (
                    <span key={i} className="text-[10px] bg-onyx-900 text-sandstone-300 px-2 py-0.5 rounded border border-gold-500/20">
                      {s.split('&')[0]}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary Action: Direct WhatsApp Redirect */}
            <div className="space-y-3 pt-1">
              <button
                onClick={handleWhatsAppRedirect}
                className="w-full py-4 px-6 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_30px_rgba(37,211,102,0.3)] active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-2.5 border border-emerald-400 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>Get Estimate on WhatsApp</span>
              </button>

              <div className="text-center">
                <span className="text-[11px] text-sandstone-400">
                  Direct WhatsApp to Primary Number: <strong className="text-gold-300">{primaryPhone}</strong>
                </span>
              </div>
            </div>

            {/* Direct Calling Hotline Card */}
            <div className="p-4 rounded-xl bg-onyx-950 border border-gold-500/25 space-y-2">
              <p className="text-[10px] uppercase tracking-widest text-gold-400 font-bold flex items-center space-x-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Direct Hotline Numbers:</span>
              </p>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-sandstone-400 text-[10px] block">Primary Contact:</span>
                  <a href={`tel:${primaryPhone.replace(/\s+/g, '')}`} className="font-mono text-sandstone-100 hover:text-gold-300 font-semibold">
                    {primaryPhone}
                  </a>
                </div>

                <div>
                  <span className="text-sandstone-400 text-[10px] block">Secondary Contact:</span>
                  <a href={`tel:${secondaryPhone.replace(/\s+/g, '')}`} className="font-mono text-sandstone-100 hover:text-gold-300 font-semibold">
                    {secondaryPhone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-1.5 text-[10px] text-sandstone-400 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
              <span>Instant Response · 100% Free Consultation & Itemized Quotes</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
