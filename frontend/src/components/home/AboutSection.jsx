import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Users,
  UtensilsCrossed,
  Hotel,
  ArrowRight,
  Crown
} from 'lucide-react';
import HomeImageSlideshow from './HomeImageSlideshow';
import { aboutPrimary20, aboutSecondary20 } from './homeImagesData';

const AboutSection = () => {
  const stats = [
    { number: '150+', label: 'Luxury Suites & Villas', sub: 'Custom designed interiors' },
    { number: '3', label: 'Michelin-Trained Chefs', sub: 'World-class gastronomy' },
    { number: '99.8%', label: 'Guest Delight Rate', sub: 'Over 25,000+ happy visitors' },
    { number: '24/7', label: 'Private Butler Service', sub: 'Personalized VIP assistance' },
  ];

  const highlights = [
    'Private Blue-Flag Pristine Beachfront Access',
    'Heated Infinity Rooftop Pool & Sunset Bar',
    'Customized Packages for Bachelors, Couples & Families',
    'Certified Organic Ayurvedic Spa & Hydrotherapy',
    'Complimentary Chauffeur Airport Pick-Up & Drop',
    'High-Speed 1 Gbps Fiber Wi-Fi in Every Suite',
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-stone-100/70 relative overflow-hidden">
      {/* Background Subtle Patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-stone-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: LUXURY IMAGE COLLAGE & FLOATING BADGES */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Primary Image Slideshow (20 Photos) */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-[420px] sm:h-[480px]">
                <HomeImageSlideshow
                  images={aboutPrimary20}
                  interval={2100}
                  alt="RK Hotel Grand Resort Grounds & Architecture"
                  showBadge={true}
                  badgeText="🏰 5-Star Heritage Grounds"
                  showCounter={true}
                  showDots={true}
                  aspectRatioClass="h-full w-full"
                />
              </div>

              {/* Secondary Floating Image Slideshow (20 Photos) */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-60 h-52 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20">
                <HomeImageSlideshow
                  images={aboutSecondary20}
                  interval={1700}
                  alt="Luxury Suite Interiors and Lounges"
                  showBadge={false}
                  showCounter={true}
                  showDots={false}
                  aspectRatioClass="h-full w-full"
                />
              </div>

              {/* Floating Award Badge */}
              <div className="absolute -top-6 -left-6 bg-stone-900 text-white p-4 rounded-2xl shadow-xl border border-amber-500/30 flex items-center gap-3 z-20">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                    Established 2012
                  </div>
                  <div className="text-sm font-bold text-white">
                    #1 Rated Luxury Resort
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: STORY & HIGHLIGHTS */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>The Essence of RK-Hotel</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
              A Legacy of Royal Hospitality & Coastal Grandeur
            </h2>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed font-light">
              Nestled along the pristine shores of Marine Drive, <strong className="text-stone-900 font-semibold">RK-Hotel</strong> represents the pinnacle of modern luxury blended with timeless hospitality. Designed for discerning travelers, romantic couples, energetic bachelors, and bonded families, every corner of our resort is crafted to create cherished lifelong memories.
            </p>

            <p className="text-stone-600 text-sm leading-relaxed">
              From private plunge pools to culinary masterpieces curated by world-renowned chefs, our 24/7 dedicated concierge ensures your stay transcends ordinary hospitality into an enchanting experience.
            </p>

            {/* Checklist Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-stone-800">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Link */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-semibold text-sm transition-all duration-200 shadow-md group"
              >
                <span>Read Full Hotel Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center gap-3 pl-2 border-l-2 border-stone-300">
                <div className="font-serif italic text-sm text-stone-800 font-bold">
                  Rajesh Kumar
                </div>
                <div className="text-[11px] text-stone-500 font-medium">
                  Founder & Managing Director
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4 STATS CARDS */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md hover:border-amber-300 transition-all text-center group"
            >
              <div className="font-serif text-3xl sm:text-4xl font-bold text-amber-700 group-hover:scale-105 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="mt-1 text-sm font-bold text-stone-900">
                {stat.label}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
