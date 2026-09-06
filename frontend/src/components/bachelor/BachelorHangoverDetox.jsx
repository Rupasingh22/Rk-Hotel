import React, { useState } from 'react';
import {
  Sparkles,
  Droplets,
  Heart,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Coffee,
  Sun,
  Moon
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import { detoxGallery20 } from './bachelorImagesData';

const hangoverTreatments = [
  {
    title: 'In-Suite IV Vitamin & Electrolyte Infusion',
    desc: 'Medical-grade saline hydration with high-dose B-Complex, Vitamin C, Magnesium, and Glutathione administered by licensed medical staff.',
    icon: Droplets,
    badge: '30-Min Rapid Reset',
    price: '$95'
  },
  {
    title: 'Guaranteed 03:00 PM Late Check-Out',
    desc: 'Never set an aggressive 10:00 AM alarm. Rest, sleep in, and recover peacefully without hotel housekeeping disruptions.',
    icon: Moon,
    badge: 'Complimentary on Request',
    price: 'Free'
  },
  {
    title: 'Hangover Cure Protein & Electrolyte Platter',
    desc: 'Artisanal sourdough bacon & double fried egg sandwich, fresh organic coconut water, and a berry-spirulina recovery smoothie.',
    icon: Coffee,
    badge: 'Room Service Favorite',
    price: '$22'
  },
  {
    title: 'Oxygen Cannula & Cryo Eye Mask Therapy',
    desc: '15-minute pure oxygen inhalation combined with sub-zero gel eye compress to instantly alleviate headaches and puffiness.',
    icon: Sparkles,
    badge: 'Instant Headache Relief',
    price: '$35'
  }
];

const BachelorHangoverDetox = ({ onOpenBookingModal }) => {
  return (
    <section id="hangover-detox" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Droplets className="w-3.5 h-3.5 text-amber-700" />
            <span>Post-Party Revival Care</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            Hangover Recovery & Detox Concierge
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Party without paying the price the next morning. Our specialized hangover recovery concierge resets your body with in-suite IV drips, cold electrolyte therapy, and late check-outs.
          </p>
        </div>

        {/* 20-Photo Detox & Recovery Visual Showcase Card */}
        <div className="mt-12 bg-stone-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-6 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <BachelorImageSlideshow
                images={detoxGallery20}
                interval={1500}
                alt="Hangover Detox & Wellness Revival"
                showBadge={true}
                badgeText="⚡ Medical-Grade Reset"
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />

              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-amber-400" />
                  <span>Licensed Nurses</span>
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-emerald-400">
                  <Moon className="w-3.5 h-3.5 text-emerald-400" />
                  <span>3:00 PM Late Check-out</span>
                </div>
              </div>
            </div>

            {/* Right Protocol Details */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Fast-Action Recovery Protocol</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  In-Suite Rapid IV Hydration & Oxygen Therapy
                </h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  Administered in the privacy of your loft by certified medical practitioners. Replenishes B-complex vitamins, electrolytes, and antioxidants within 30 minutes.
                </p>

                <div className="mt-5 space-y-2.5 text-xs text-stone-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Pure saline hydration + Glutathione & Vitamin C</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Pure oxygen cannula therapy for instant headache relief</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Doorstep chef-made recovery breakfast and cold juices</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  🛡️ 100% confidential in-suite care
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenBookingModal) {
                      onOpenBookingModal({
                        roomTitle: 'In-Suite IV Vitamin & Hangover Recovery',
                        ratePerNight: 0,
                        badge: 'Detox Service'
                      });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Request In-Suite IV Drip</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 4 Detox Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hangoverTreatments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-stone-50 border border-stone-200 hover:border-amber-400 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-200 flex items-center justify-between">
                  <span className="font-serif text-base font-bold text-stone-900">
                    {item.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenBookingModal) {
                        onOpenBookingModal({
                          roomTitle: `Hangover Detox: ${item.title}`,
                          ratePerNight: 0,
                          badge: 'Detox Concierge'
                        });
                      }
                    }}
                    className="text-xs font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete Recovery Package Box */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>All-In-One Morning After Bundle</span>
            </div>
            <h4 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              The "Back To Life" Complete Bachelor Rescue
            </h4>
            <p className="text-xs sm:text-sm text-stone-300 mt-2 max-w-xl font-light leading-relaxed">
              Includes In-Suite IV Drip + Breakfast Sandwich & Fresh Coconut Water + Oxygen Therapy + 3:00 PM Guaranteed Late Check-Out.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <div className="text-center sm:text-right">
              <div className="text-xs text-stone-400 line-through">$152 Value</div>
              <div className="font-serif text-3xl font-bold text-amber-400">$119 <span className="text-xs font-normal text-stone-300">/ squad member</span></div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onOpenBookingModal) {
                  onOpenBookingModal({
                    roomTitle: 'Complete Bachelor "Back to Life" Recovery Package',
                    ratePerNight: 0,
                    badge: 'Rescue Bundle'
                  });
                }
              }}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Add to Reservation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BachelorHangoverDetox;

