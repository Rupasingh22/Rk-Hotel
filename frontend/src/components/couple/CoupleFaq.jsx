import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Heart,
  Sparkles,
  Phone,
  Mail,
  ShieldCheck,
  Calendar,
  Gift,
  ArrowRight
} from 'lucide-react';

const faqs = [
  {
    q: 'Can you arrange surprise room decorations before we arrive?',
    a: 'Absolutely! Our Romance Concierge specializes in bespoke surprise setups. We can arrange fresh red rose petal pathways, personalized balloon arches, scented soy candles, chilled Moët & Chandon champagne on ice, Belgian chocolate fondue platters, and custom love letters waiting on the bed before your arrival.'
  },
  {
    q: 'How does the Concierge assist with secret marriage proposals?',
    a: 'We offer a dedicated proposal coordinator who handles everything in complete secrecy. From reserving private sunset cliffside gazebos or secluded beach coves, to hiring acoustic violinists, professional photographers, hidden drones, and floral archways, we ensure your special moment is 100% stress-free and unforgettable.'
  },
  {
    q: 'Are the Couple Suites, pools, and spa strictly adults-only?',
    a: 'Yes. To guarantee serenity, peaceful intimacy, and undisturbed romance, all Couple Deluxe Suites, the infinity pool deck, the vinyl lounge, and the hydrotherapy spa are reserved exclusively for adults (18+).'
  },
  {
    q: 'Can we customize dietary menus for candlelit dinners and breakfast in bed?',
    a: 'Yes, our Executive Culinary Team caters to all dietary preferences with equal artistry, including plant-based vegan tasting menus, gluten-free fine dining, halal-certified meats, and specific allergy requirements. Simply notify your personal butler 24 hours in advance.'
  },
  {
    q: 'What are the check-in and late checkout privileges for honeymoon couples?',
    a: 'All verified honeymoon and anniversary bookings receive VIP priority early check-in (from 11:00 AM) and complimentary extended late checkout (up to 3:00 PM) subject to availability, plus a complimentary bottle of sparkling wine upon arrival.'
  },
  {
    q: 'How far in advance should we reserve the floating breakfast or catamaran cruise?',
    a: 'Due to high demand and exclusive private scheduling, we recommend reserving your floating champagne breakfast and private sunset catamaran charter at least 48 to 72 hours prior to your desired date, either during online booking or via your dedicated Romance Concierge.'
  }
];

const CoupleFaq = ({ onOpenBookingModal }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  const handleConciergeBooking = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: 'Romance Concierge VIP Consultation',
        category: 'couple',
        specialRequests: 'I would like assistance planning a custom romantic setup / proposal.'
      });
    }
  };

  return (
    <section id="couple-faq" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/3 left-10 w-[550px] h-[550px] bg-rose-500/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Romance Concierge & Frequently Asked Questions</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Every Detail, Thoughtfully Answered
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Planning a milestone or an intimate surprise? Our dedicated Romance Concierge is here around the clock to make your stay effortless.
          </p>
        </div>

        {/* Layout: Accordion + Concierge Card */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-stone-900/80 border border-stone-800 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-rose-300 transition-colors"
                  >
                    <span className="font-serif font-bold text-sm sm:text-base text-white">
                      {faq.q}
                    </span>
                    <span className="shrink-0 p-1 rounded-full bg-stone-800 text-stone-300">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-rose-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-stone-400" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-300 leading-relaxed border-t border-stone-800/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 24/7 Romance Concierge Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-stone-900 to-stone-900/90 border border-rose-500/30 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-300">
                <Heart className="w-6 h-6 fill-rose-400" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white">24/7 Romance Concierge</h3>
                <span className="text-xs text-rose-300 font-medium">Bespoke Celebrations & Surprise Planning</span>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-stone-300 leading-relaxed">
              Have a custom request? Whether you need 100 long-stem red roses in your suite, a private beach violinist, or midnight fireworks, your personal Romance Butler will orchestrate every detail.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-800 text-xs text-stone-200">
                <Gift className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Custom room setup, cakes, and floral arrangements</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-800 text-xs text-stone-200">
                <Calendar className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Seamless priority bookings for dining, cruises & spa</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-800 text-xs text-stone-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Confidentiality for secret proposals</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-stone-800 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleConciergeBooking}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-rose-500 via-rose-600 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs shadow-lg shadow-rose-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Connect with Romance Concierge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center justify-center gap-6 pt-2 text-xs text-stone-400">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-rose-400" />
                  +1 (800) 456-RK-HOTEL
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3 h-3 text-rose-400" />
                  romance@rkhotel.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleFaq;
