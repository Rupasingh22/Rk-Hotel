import React from 'react';
import { Coffee, Heart, Sparkles, Clock, CheckCircle2, ArrowRight, Star } from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { couplesCafe20 } from './coupleImagesData';

const cafeMenuItems = [
  { name: 'Lavender Honey Latte', price: '$8', tag: '☕ Bestseller', desc: 'Oat milk, house-made lavender syrup, raw honey drizzle' },
  { name: 'Rose & Raspberry Cold Brew', price: '$9', tag: '❄️ Signature', desc: 'Single origin, rose water, fresh raspberry, 24-hr brew' },
  { name: 'Couples Brunch Board', price: '$42 for 2', tag: '💕 Sharing', desc: 'Avocado toast, smoked salmon, seasonal fruit, pastries, 2 specialty coffees' },
  { name: 'Soufflé Pancake Stack', price: '$18', tag: '🥞 Morning Indulgence', desc: 'Japanese fluffy pancakes, maple cream, fresh berries, vanilla mascarpone' },
  { name: 'Acai Bliss Bowl for Two', price: '$28', tag: '🫐 Wellness', desc: 'Organic acai, granola, passion fruit curd, honeycomb, superberry toppings' },
  { name: 'In-Bed Tray Breakfast Service', price: '$55/couple', tag: '🛏️ In-Suite', desc: 'Butler-delivered gourmet breakfast tray with champagne OJ, pastries & fresh press' },
];

const cafeHighlights = [
  { icon: '☕', label: 'Specialty Single-Origin Roasts', desc: 'Beans sourced from Ethiopia, Colombia & Sumatra' },
  { icon: '🌸', label: 'Floral Botanicals & Syrups', desc: 'House-crafted rose, lavender, hibiscus, elderflower' },
  { icon: '🥐', label: 'French Patisserie Bakery', desc: 'Freshly baked croissants, madeleines & eclairs daily at 6am' },
  { icon: '📱', label: 'Suite Delivery 24 Hours', desc: 'Order via in-room tablet — delivered to door in 15 mins' },
];

const CoupleCafe = ({ onOpenBookingModal }) => {
  return (
    <section id="couple-cafe" className="py-20 lg:py-28 bg-stone-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-widest">
            <Coffee className="w-3.5 h-3.5" />
            <span>Artisan Café & Morning Rituals</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Mornings That Feel Like a Dream
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Begin each day with a perfect cup and a perfect view. Our couple's café is a haven of warmth, speciality brews, botanical lattes, and indulgent morning pastries.
          </p>
        </div>

        {/* Showcase Layout */}
        <div className="mt-12 bg-white rounded-3xl overflow-hidden shadow-2xl border border-rose-100">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image Slideshow */}
            <div className="lg:col-span-6 relative h-80 lg:h-auto min-h-[440px] bg-stone-100">
              <CoupleImageSlideshow
                images={couplesCafe20}
                interval={1800}
                alt="Couple Artisan Café"
                showBadge={true}
                badgeText="☕ Open Daily from 6:00 AM"
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[440px]"
              />
              <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-xs text-white">
                  <Clock className="w-3.5 h-3.5 text-rose-400" />
                  <span>Open 6:00 AM – 11:00 PM</span>
                </div>
              </div>
            </div>

            {/* Menu Grid */}
            <div className="lg:col-span-6 p-6 sm:p-10">
              <div className="mb-5">
                <span className="text-xs text-rose-600 font-bold uppercase tracking-wider">Signature Menu Highlights</span>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">Crafted with Love, Sipped Slowly</h3>
              </div>
              <div className="space-y-3">
                {cafeMenuItems.map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-stone-50 border border-rose-100 hover:border-rose-300 transition-all flex items-center justify-between gap-3 group">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-rose-500 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">{item.tag}</span>
                      </div>
                      <div className="text-sm font-bold text-stone-900 mt-1 group-hover:text-rose-700 transition-colors">{item.name}</div>
                      <div className="text-xs text-stone-500 mt-0.5">{item.desc}</div>
                    </div>
                    <div className="font-serif font-bold text-rose-600 text-base shrink-0">{item.price}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenBookingModal?.({ roomTitle: 'Café Reservation / In-Suite Breakfast', badge: 'Café & Brunch' })}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Coffee className="w-4 h-4" />
                  <span>Reserve Café Table or In-Suite Delivery</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Café Highlights */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cafeHighlights.map((h, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-rose-100 hover:border-rose-300 hover:shadow-md transition-all">
              <div className="text-2xl mb-3">{h.icon}</div>
              <div className="font-serif font-bold text-stone-900 text-sm">{h.label}</div>
              <div className="text-xs text-stone-500 mt-1 leading-relaxed">{h.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoupleCafe;

