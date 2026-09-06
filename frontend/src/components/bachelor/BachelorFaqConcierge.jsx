import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  Phone,
  MessageSquare,
  ShieldCheck,
  Zap,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';

const bachelorFaqs = [
  {
    q: 'What is the resort curfew policy for bachelors?',
    a: 'We operate with a strict ZERO CURFEW policy. You have 24/7 unhindered keycard elevator access to your suite, the 24/7 Volt Café, Midnight Munchies delivery, and all hotel grounds with round-the-clock security and assistance.'
  },
  {
    q: 'Are suites soundproofed for loud gaming, music, and movies?',
    a: 'Yes. All Bachelor Lofts and Squad Villas feature specialized acoustic insulation drywall, double-glazed soundproof glass, and heavy solid-core doors so you can game at high volume with surround sound without disturbing anyone.'
  },
  {
    q: 'Can the hotel assist in organizing a complete bachelor party weekend?',
    a: 'Absolutely. Our dedicated Bachelor & Nightlife Concierge can curate your entire itinerary: airport Maybach or luxury Sprinter transfers, private yacht charters, VIP DJ booth bottle service, and private BBQ chefs right on your penthouse terrace.'
  },
  {
    q: 'What is the policy regarding outside visitors and guests?',
    a: 'Registered hotel guests are welcome to entertain visitors at the Nexus Rooftop Club, The Taproom sports bar, and hotel restaurants. Standard security registration is required for overnight suite guests for safety and hotel compliance.'
  },
  {
    q: 'Can we store luggage and use the gym/pool if our flight is late in the evening?',
    a: 'Yes! We offer complimentary secure luggage storage, and you are welcome to use the rooftop pool, gym, cold plunge, and executive showers until your late-night departure.'
  },
  {
    q: 'Is high-speed internet fast enough for live streaming and low-ping gaming?',
    a: 'Yes. We provide 1 Gbps symmetrical fiber with sub-5ms latency across all bachelor suites and gaming lounges, with redundant Starlink Pro satellite failover.'
  }
];

const BachelorFaqConcierge = ({ onOpenBookingModal }) => {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  return (
    <section id="bachelor-faq" className="py-20 lg:py-28 bg-stone-950 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-10 left-1/3 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Bachelor Stay Guidelines</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Frequently Asked Questions & House Rules
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Everything you need to know about zero-curfew access, soundproofing, visitor policies, and custom squad event coordination.
          </p>
        </div>

        {/* Accordion FAQ */}
        <div className="max-w-4xl mx-auto space-y-3.5">
          {bachelorFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-stone-900 border border-stone-800 overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-850 transition-colors"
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
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-stone-300 leading-relaxed font-light border-t border-stone-800 pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 24/7 WHATSAPP PARTY CONCIERGE CTA BANNER */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-950/60 via-stone-900 to-amber-950/60 border border-amber-500/40 text-center max-w-4xl mx-auto space-y-6 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>24/7 Bachelor Party Desk</span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
            Ready to Plan the Ultimate Bachelor Getaway?
          </h3>

          <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Our specialized party concierge can reserve VIP tables, arrange airport convoys, and customize your squad villa before you touch down.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => {
                if (onOpenBookingModal) {
                  onOpenBookingModal({
                    roomTitle: 'Bachelor Squad Reservation Inquiry',
                    category: 'batchelor',
                    badge: 'Bachelor Priority'
                  });
                }
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-sm shadow-xl shadow-amber-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Reserve Bachelor Suite Now</span>
            </button>

            <a
              href="tel:+919876543210"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-stone-800 hover:bg-stone-750 border border-stone-700 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Bachelor Concierge Desk</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BachelorFaqConcierge;
