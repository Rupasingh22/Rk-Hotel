import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  Phone,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';

const faqItems = [
  {
    category: 'butler',
    q: 'How does the 24/7 Dedicated Butler service work?',
    a: 'Each suite is assigned a certified personal butler trained by the British Butler Guild. You are provided with a dedicated suite iPad and WhatsApp direct line to your butler for effortless unpacking, garment steaming, evening bath preparation, and in-suite silver service dining at any hour.'
  },
  {
    category: 'dining',
    q: 'Can private chefs cater to strict dietary restrictions (Jain, Halal, Vegan, Gluten-Free)?',
    a: 'Absolutely. Our Michelin culinary director, Chef Antoine, and executive team are fully certified in customized dietary preparations including strict Jain (no root vegetables, separate cookware), 100% Halal meats, plant-based vegan tasting menus, and dedicated gluten-free baking.'
  },
  {
    category: 'mobility',
    q: 'How far in advance must I book the Rooftop Helipad or Private Yacht charters?',
    a: 'While we accommodate last-minute requests subject to flight windows and sea tides, we recommend reserving Helipad transfers and Yacht charters at least 12 to 24 hours in advance to ensure optimal flight clearance and bespoke catering provisioning.'
  },
  {
    category: 'spa',
    q: 'What is the etiquette and cancellation policy for the Royal Ayurvedic Spa?',
    a: 'We suggest arriving 20 minutes prior to your treatment to enjoy our herbal steam room and complimentary dosha consultation. Cancellations made at least 4 hours before the scheduled ritual incur zero cancellation fees.'
  },
  {
    category: 'events',
    q: 'Do you provide in-house event planning and wedding decorators?',
    a: 'Yes. Our dedicated Master Event Directors manage everything from 3D stage rendering, floral canopies, and lighting to live acoustic sound engineering and customized multi-cuisine banquet tasting menus.'
  },
  {
    category: 'butler',
    q: 'Are airport transfers in Rolls-Royce / Maybach complimentary for all suites?',
    a: 'Yes, round-trip airport tarmac transfers in our executive chauffeur fleet are fully included for all Honeymoon Suites, Family Villas, and Presidential Penthouse bookings.'
  }
];

const faqCategories = [
  { id: 'all', label: 'All Inquiries' },
  { id: 'butler', label: 'Butler & Privileges' },
  { id: 'dining', label: 'Gastronomy & Diets' },
  { id: 'mobility', label: 'Aviation & Yacht' },
  { id: 'spa', label: 'Spa & Wellness' },
  { id: 'events', label: 'Weddings & Summits' }
];

const ServiceFaqGuarantee = ({ onOpenBookingModal }) => {
  const [activeFaqCategory, setActiveFaqCategory] = useState('all');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const filteredFaqs = faqItems.filter((item) => {
    if (activeFaqCategory === 'all') return true;
    return item.category === activeFaqCategory;
  });

  const toggleFaq = (idx) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <section id="faq-guarantee" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-10 left-1/3 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>24/7 Guest Assistance</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Find answers to common inquiries regarding our bespoke services, scheduling, dietary accommodations, and VIP perks.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveFaqCategory(cat.id);
                setOpenFaqIdx(0);
              }}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeFaqCategory === cat.id
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-750'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="max-w-4xl mx-auto space-y-3.5">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-stone-850 border border-stone-750 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-800 transition-colors"
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-white">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-amber-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-amber-600 text-white' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-stone-300 leading-relaxed font-light border-t border-stone-750/80 pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 100% DELIGHT GUARANTEE & CONCIERGE HOTLINE CARD */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-950/50 via-stone-800 to-amber-950/50 border border-amber-500/40 text-center max-w-4xl mx-auto space-y-6 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>The RK 100% Uncompromising Delight Promise</span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
            Have a Bespoke Request or Special Occasion?
          </h3>

          <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Our Chief Concierge and executive masters are at your command 24 hours a day to orchestrate private yacht proposals, helicopter tours, or custom culinary menus.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                if (onOpenBookingModal) {
                  onOpenBookingModal({
                    roomTitle: 'Bespoke VIP Concierge Service Inquiry',
                    ratePerNight: 0,
                    badge: '24/7 VIP Concierge'
                  });
                }
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-sm shadow-xl shadow-amber-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Reserve VIP Experience</span>
            </button>

            <a
              href="tel:+919876543210"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Concierge (+91 98765 43210)</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServiceFaqGuarantee;
