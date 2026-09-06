import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  Phone,
  Mail,
  Send,
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldCheck
} from 'lucide-react';

const faqs = [
  {
    category: 'General',
    q: 'What are the check-in and check-out times at RK-Hotel?',
    a: 'Standard check-in begins at 2:00 PM and check-out is at 12:00 PM noon. Early check-in from 9:00 AM and late check-out up to 4:00 PM can be arranged complimentary for direct website bookings subject to room availability.'
  },
  {
    category: 'Bachelors',
    q: 'Are bachelor groups and solo travelers welcome at RK-Hotel?',
    a: 'Absolutely! We have dedicated Bachelor Rooms & Lofts equipped with gaming consoles, soundproof acoustic walls, ultra-fast 1Gbps Wi-Fi, minibar perks, and VIP entry to our Azure Rooftop Lounge.'
  },
  {
    category: 'Couples',
    q: 'What special arrangements are available for couples and honeymoons?',
    a: 'Couples can enjoy private ocean-view jacuzzis, custom flower bed decor, complimentary chilled champagne, private 4-course beach candlelight dinners with personal butler service, and couple hydrotherapy spa sessions.'
  },
  {
    category: 'Families',
    q: 'What amenities and facilities are provided for families with children?',
    a: 'Our Family Luxury Villas offer interconnected master bedrooms, baby cots, safety pool gates, an indoor kids adventure club with video games, and complimentary buffet meals for children below 10 years.'
  },
  {
    category: 'General',
    q: 'What is the cancellation and refund policy?',
    a: 'We offer 100% free cancellation up to 24 hours prior to your scheduled check-in date. No pre-payment or deposit is required for standard flexible bookings.'
  },
  {
    category: 'General',
    q: 'Is complimentary airport pick-up and drop included?',
    a: 'Yes! All guests booking directly on our website enjoy free airport luxury transfers in our Mercedes Maybach or luxury SUV fleet.'
  }
];

const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);
  const [emailSub, setEmailSub] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  const toggleFaq = (idx) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailSub) {
      setSubSuccess(true);
      setTimeout(() => {
        setSubSuccess(false);
        setEmailSub('');
      }, 4000);
    }
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-stone-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
            <span>Got Questions?</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Everything you need to know about reservations, room categories, dining, and hotel policies.
          </p>
        </div>

        {/* FAQ & CONCIERGE GRID */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: ACCORDION LIST (7 cols) */}
          <div className="lg:col-span-7 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-amber-400/80 shadow-md ring-1 ring-amber-400/30'
                      : 'bg-white/80 border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-serif text-base sm:text-lg font-bold text-stone-900">
                      {faq.q}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-amber-100 text-amber-800' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3 animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* RIGHT: VIP CONCIERGE & NEWSLETTER CARD (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* VIP 24/7 Assistance Card */}
            <div className="p-7 rounded-3xl bg-stone-900 text-white border border-amber-500/30 shadow-xl space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-600 flex items-center justify-center text-white shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">
                    24/7 VIP Concierge Desk
                  </h3>
                  <p className="text-xs text-amber-400 font-medium">Instant Human Assistance</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Have specific requests, group bookings, or need help choosing the best suite? Our chief concierge is ready to assist you right now.
              </p>

              <div className="space-y-2 pt-2">
                <a
                  href="tel:+919876543210"
                  className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call: +91 98765 43210</span>
                </a>

                <a
                  href="mailto:concierge@rkhotel.com"
                  className="w-full py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email: concierge@rkhotel.com</span>
                </a>
              </div>
            </div>

            {/* VIP Newsletter Discount Card */}
            <div className="p-7 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-stone-800">
              <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-700" />
                <span>VIP Club Privilege</span>
              </div>
              <h4 className="mt-2 font-serif text-xl font-bold text-stone-900">
                Get 10% Off Your First Stay
              </h4>
              <p className="mt-1 text-xs text-stone-600">
                Subscribe to our private guest list for exclusive secret promotions and seasonal invite-only galas.
              </p>

              {subSuccess ? (
                <div className="mt-4 p-3 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Welcome to RK VIP Club! Use code: RKLUXURY for 10% off.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={emailSub}
                    onChange={(e) => setEmailSub(e.target.value)}
                    className="flex-1 bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-800 outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-bold transition-all shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default FaqSection;
