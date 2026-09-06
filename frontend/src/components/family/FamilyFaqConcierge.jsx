import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Heart,
  Baby,
  Phone,
  Mail,
  Sparkles,
  ArrowRight,
  Stethoscope,
  Clock
} from 'lucide-react';

const faqs = [
  {
    q: 'Are cribs, strollers, and baby sterilizers provided free of charge?',
    a: 'Yes, 100% complimentary! We provide premium Stokke wooden cribs, Bugaboo all-terrain strollers, steam bottle warmers & sterilizers, baby bath tubs, and diaper disposal units delivered and assembled in your suite prior to your arrival.'
  },
  {
    q: 'How do the interconnecting doors work in the Family Suites?',
    a: 'Our interconnecting suites feature heavy double-core acoustic soundproof doors. Parents can keep the doors wide open for seamless family space during the day, or securely close them with interior deadbolts at night for complete adult privacy.'
  },
  {
    q: 'Is there a medical doctor or pediatrician on call at the resort?',
    a: 'Yes. RK-Hotel maintains an on-site 24/7 first-aid health clinic staffed by registered nurses, and has an accredited pediatric medical doctor on call 24 hours a day for immediate room visits if any child feels unwell.'
  },
  {
    q: 'Can our suite be custom baby-proofed before we check in?',
    a: 'Absolutely. Upon request, our housekeeping team installs silicone table corner bumpers, electrical socket safety covers, balcony door security locks, toilet seat locks, and non-slip bathroom mats before your family walks through the door.'
  },
  {
    q: 'How does the "Kids Eat Free" policy work across the resort?',
    a: 'Children under 6 years of age dine 100% free at all resort buffet stations and children\'s menus when accompanied by a dining adult. Children aged 6 to 12 receive a 50% discount on all regular buffets and à la carte dining.'
  },
  {
    q: 'What qualifications do the Kids Club staff and babysitters hold?',
    a: 'Every single member of our childcare and Kids Club team holds accredited qualifications in Early Childhood Education, valid background police clearances, and certified pediatric CPR / First-Aid credentials.'
  }
];

const FamilyFaqConcierge = ({ onOpenBookingModal }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  const handleConciergeBooking = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: 'Family Concierge VIP Assistance',
        category: 'family',
        specialRequests: 'I would like assistance planning our family stay, baby gear, and activities.'
      });
    }
  };

  return (
    <section id="family-faq" className="py-20 lg:py-28 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-10 w-[550px] h-[550px] bg-emerald-500/8 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-teal-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Family Concierge, Child Safety & FAQ</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Peace of Mind for Every Parent
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Everything you need to know about baby gear, child safety, pediatric care, and multi-gen arrangements so your family holiday is effortless.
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
                  className="rounded-2xl bg-stone-950/80 border border-stone-800 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-emerald-300 transition-colors"
                  >
                    <span className="font-serif font-bold text-sm sm:text-base text-white">
                      {faq.q}
                    </span>
                    <span className="shrink-0 p-1 rounded-full bg-stone-900 text-stone-300">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-emerald-400" />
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

          {/* 24/7 Family Concierge Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-stone-950 to-stone-900 border border-emerald-500/30 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white">24/7 Family Concierge</h3>
                <span className="text-xs text-emerald-300 font-medium">Baby Gear · Medical On-Call · Strollers</span>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-stone-300 leading-relaxed">
              Traveling with infants, toddlers, or grandparents? Your dedicated Family Butler will pre-stock your suite with requested baby gear, arrange interconnecting room locks, and schedule babysitting with zero hassle.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-900/60 border border-stone-800 text-xs text-stone-200">
                <Baby className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Complimentary cribs, highchairs, strollers & warmers</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-900/60 border border-stone-800 text-xs text-stone-200">
                <Stethoscope className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24/7 Accredited Pediatric Medical Doctor on-call</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-900/60 border border-stone-800 text-xs text-stone-200">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Priority early check-in for families with toddlers</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-stone-800 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleConciergeBooking}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Connect with Family Concierge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center justify-center gap-6 pt-2 text-xs text-stone-400">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-emerald-400" />
                  +1 (800) 456-RK-FAMILY
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3 h-3 text-emerald-400" />
                  family@rkhotel.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyFaqConcierge;
