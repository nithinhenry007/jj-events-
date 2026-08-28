import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Crown, Calendar, Users, MapPin, Mail, Phone, User, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../utils/audio';

export default function ConciergeModal({ isOpen, onClose, initialData = {} }) {
  const [submitted, setSubmitted] = useState(false);
  const primaryPhone = '+91 99496 26201';
  const secondaryPhone = '+91 99631 41707';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: initialData.eventType || 'Grand Royal & Destination Weddings',
    venueOrLocation: '',
    dates: '',
    guestCount: '250',
    notes: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    soundManager.playTempleChime();
    
    // Confetti celebration
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#25D366', '#C7922E', '#FB8C00', '#FFF6E5']
    });

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  const handleDirectWhatsApp = () => {
    const text = `Hello JJ Events, I would like to book an event consultation:
- Name: ${formData.name || 'Client'}
- Event: ${formData.eventType}
- Venue / Preferred Place: ${formData.venueOrLocation || 'Not decided yet'}
- Guests: ${formData.guestCount}
- Dates: ${formData.dates || 'Upcoming'}`;
    window.open(`https://wa.me/919949626201?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-onyx-950/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-onyx-900 border border-gold-500/40 rounded-2xl overflow-hidden shadow-2xl p-5 sm:p-8 max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-5 right-4 sm:top-5 w-8 h-8 rounded-full bg-onyx-800 text-sandstone-300 hover:text-white flex items-center justify-center border border-gold-500/30 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            {/* Modal Title with Official Logo */}
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-gold-400/60 shadow-gold-sm bg-onyx-950 flex items-center justify-center p-0.5 shrink-0">
                <img 
                  src="/images/logo.png" 
                  alt="JJ Event Management" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold block">
                  JJ Event Management Concierge
                </span>
                <span className="font-cinzel text-xs font-bold text-sandstone-200">
                  All Celebrations & Decorations
                </span>
              </div>
            </div>

            <h3 className="font-cinzel text-xl sm:text-2xl lg:text-3xl font-bold text-sandstone-50">
              Plan Your Event or Request a Quote
            </h3>
            <p className="text-sandstone-300 text-xs sm:text-sm mt-1 leading-relaxed">
              We manage all events: Weddings, Naming Ceremonies, 1st Birthdays, Parties, Stage Decorations, and Corporate Summits.
            </p>

            {/* Quick WhatsApp Bar */}
            <div className="mt-4 p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/40 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-emerald-200">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Prefer fast WhatsApp chat?</span>
              </div>
              <button
                onClick={handleDirectWhatsApp}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm flex items-center space-x-1.5 cursor-pointer"
              >
                <span>Chat Now</span>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 mt-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-gold-300 font-semibold flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full bg-onyx-950 border border-gold-500/25 rounded-xl px-3.5 py-2.5 text-sm text-sandstone-100 placeholder-sandstone-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
                  />
                </div>

                {/* WhatsApp / Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-gold-300 font-semibold flex items-center space-x-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Phone / WhatsApp *</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 99496 26201"
                    className="w-full bg-onyx-950 border border-gold-500/25 rounded-xl px-3.5 py-2.5 text-sm text-sandstone-100 placeholder-sandstone-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                
                {/* Event Format */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-gold-300 font-semibold flex items-center space-x-1.5">
                    <Crown className="w-3.5 h-3.5" />
                    <span>Event Type</span>
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-onyx-950 border border-gold-500/25 rounded-xl px-3.5 py-2.5 text-sm text-sandstone-100 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
                  >
                    <option value="Grand Royal & Destination Weddings">Grand Royal & Destination Wedding</option>
                    <option value="Christian Weddings & Beachside Altars">Christian Wedding / Beach Altar</option>
                    <option value="Sangeet & Musical Night Extravaganzas">Sangeet & Musical Night</option>
                    <option value="Haldi, Mehendi & Sundowner Carnivals">Haldi, Mehendi & Sundowner</option>
                    <option value="Naming Ceremonies (Namakaran & Cradle)">Naming Ceremony (Namakaran)</option>
                    <option value="1st Birthdays & Kids Theme Parties">1st Birthday & Kids Theme Party</option>
                    <option value="Milestone Birthdays (18th, 21st, 50th, 60th)">Milestone Birthday Party</option>
                    <option value="Baby Showers (Seemantham & Godh Bharai)">Baby Shower (Seemantham)</option>
                    <option value="Housewarming & Puja Decor">Housewarming (Gruhapravesham)</option>
                    <option value="Custom Stage & Theme Decoration">Custom Stage & Floral Decoration</option>
                    <option value="Corporate Summits & Galas">Corporate Summit & Gala</option>
                    <option value="Private Parties & Gatherings">Private Party / Dinner Gathering</option>
                  </select>
                </div>

                {/* Venue / Location field */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-gold-300 font-semibold flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Venue / Location (Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="venueOrLocation"
                    value={formData.venueOrLocation}
                    onChange={handleChange}
                    placeholder="e.g. Lawn, Hotel, Resort, Banquet, Home"
                    className="w-full bg-onyx-950 border border-gold-500/25 rounded-xl px-3.5 py-2.5 text-sm text-sandstone-100 placeholder-sandstone-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                
                {/* Guest Count */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-gold-300 font-semibold flex items-center space-x-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>Approx. Guests</span>
                  </label>
                  <input
                    type="text"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    placeholder="e.g. 250 Guests"
                    className="w-full bg-onyx-950 border border-gold-500/25 rounded-xl px-3.5 py-2.5 text-sm text-sandstone-100 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
                  />
                </div>

                {/* Anticipated Dates */}
                <div className="space-y-1.5">
                  <label className="text-xs uppercase tracking-wider text-gold-300 font-semibold flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Approx. Date / Month</span>
                  </label>
                  <input
                    type="text"
                    name="dates"
                    value={formData.dates}
                    onChange={handleChange}
                    placeholder="e.g. Upcoming Season"
                    className="w-full bg-onyx-950 border border-gold-500/25 rounded-xl px-3.5 py-2.5 text-sm text-sandstone-100 placeholder-sandstone-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400"
                  />
                </div>

              </div>

              {/* Special Vision & Blueprint Notes */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase tracking-wider text-gold-300 font-semibold">
                  Specific Requests & Decoration Ideas (Optional)
                </label>
                <textarea
                  name="notes"
                  rows="2"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Share details about flower theme, stage backdrop, catering, or sound requirements..."
                  className="w-full bg-onyx-950 border border-gold-500/25 rounded-xl px-3.5 py-2.5 text-sm text-sandstone-100 placeholder-sandstone-500 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider bg-gold-500 text-onyx-950 hover:bg-gold-400 active:scale-[0.98] transition-all duration-300 shadow-gold-sm hover:shadow-gold-glow flex items-center justify-center space-x-2 border border-gold-200 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-onyx-950" />
                  <span>Submit Inquiry for Free Quotation</span>
                </button>
              </div>

              {/* Direct Hotlines */}
              <div className="pt-2 border-t border-gold-500/15 flex flex-wrap items-center justify-between text-xs text-sandstone-300 gap-2">
                <span>Primary: <a href="tel:+919949626201" className="text-gold-300 font-semibold font-mono">+91 99496 26201</a></span>
                <span>Secondary: <a href="tel:+919963141707" className="text-gold-300 font-semibold font-mono">+91 99631 41707</a></span>
              </div>

            </form>
          </div>
        ) : (
          /* Submission Confirmation View */
          <div className="text-center py-8 space-y-5 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-sandstone-50">
              Inquiry Received Successfully
            </h3>

            <p className="text-sm text-sandstone-300 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-gold-300">{formData.name}</strong>. Our Event Director will reach out to you via WhatsApp at <strong className="text-sandstone-100">{formData.phone}</strong> with custom photos, decoration samples, and quote details.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={handleDirectWhatsApp}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white flex items-center space-x-1.5 cursor-pointer shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
                <span>Open in WhatsApp</span>
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-500 text-onyx-950 hover:bg-gold-400 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
