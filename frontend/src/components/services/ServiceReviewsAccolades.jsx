import React, { useState } from 'react';
import {
  Star,
  Award,
  Crown,
  Quote,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const serviceReviews = [
  {
    id: 1,
    name: 'Sir Arthur & Lady Evelyn Vance',
    origin: 'London, United Kingdom',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    service: 'Ayurvedic Spa & Hydrotherapy Sanctuary',
    rating: 5,
    title: 'Transcendental healing in a breathtaking coastal setting',
    review:
      'The 90-minute Royal Shirodhara and Himalayan salt stone therapy under Dr. Elena’s guidance completely melted away months of corporate fatigue. The hydrothermal mineral pools overlooking the ocean are unrivaled anywhere in Asia.'
  },
  {
    id: 2,
    name: 'Vikram & Radhika Singhania',
    origin: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    service: '24/7 Royal Butler Guild & Pillow Menu',
    rating: 5,
    title: 'Intuitive, flawless white-glove attentiveness',
    review:
      'Our dedicated butler, Vikramaditya, remembered our exact pillow firmness and evening tea preferences without us needing to ask twice. Coming back to a warm damask rose hydro-bath drawn every evening made us feel like royalty.'
  },
  {
    id: 3,
    name: 'Julian & Claire Dubois',
    origin: 'Geneva, Switzerland',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    service: 'Subterranean 600-Label Wine Cellar Degustation',
    rating: 5,
    title: 'Gastronomy on par with 3-Michelin Star Paris establishments',
    review:
      'Dining in the limestone cellar with Chef Antoine Laurent pairing 1982 Grand Cru Bordeaux with Perigord black truffle tagliolini was an absolute triumph. Truly one of the finest culinary experiences of our lives.'
  },
  {
    id: 4,
    name: 'Captain Marcus Sterling',
    origin: 'Dubai, UAE',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    service: 'Rooftop Helipad & 55-Ft Yacht Charters',
    rating: 5,
    title: 'Seamless aviation & maritime connectivity',
    review:
      'Landing on Rooftop Helipad H-4 and having my luggage delivered straight to my penthouse within minutes was perfection. The sunset yacht cruise with Moët champagne and dolphin watching capped off an extraordinary weekend.'
  }
];

const accolades = [
  { title: 'Forbes Travel Guide 2026', subtitle: '5-Star Luxury Service Rating', icon: Star },
  { title: 'Les Clefs d’Or International', subtitle: 'Certified Golden Keys Concierge', icon: Award },
  { title: 'World Luxury Spa Laureate', subtitle: 'Best Coastal Hydrotherapy Spa', icon: Crown },
  { title: 'Michelin Guide 2026', subtitle: 'Cellar & Gastronomy Distinction', icon: Sparkles }
];

const ServiceReviewsAccolades = () => {
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  const nextReview = () => {
    setActiveReviewIdx((prev) => (prev + 1) % serviceReviews.length);
  };

  const prevReview = () => {
    setActiveReviewIdx((prev) => (prev - 1 + serviceReviews.length) % serviceReviews.length);
  };

  return (
    <section id="service-reviews" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Quote className="w-3.5 h-3.5 text-amber-700" />
            <span>Verified Guest Experiences</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            Celebrated by Discerning Travelers Worldwide
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Read firsthand accounts from our guests who experienced our bespoke culinary, wellness, butler, and aviation services.
          </p>
        </div>

        {/* Testimonials Grid (Desktop 2x2, Mobile Carousel) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-stone-50 rounded-3xl p-8 border border-stone-200 shadow-lg hover:shadow-2xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Rating & Service Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100/70 px-2.5 py-1 rounded-md border border-amber-200">
                    {rev.service}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                  "{rev.title}"
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                  {rev.review}
                </p>
              </div>

              {/* Guest Profile Strip */}
              <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <div className="text-xs sm:text-sm font-bold text-stone-900 flex items-center gap-1.5">
                    <span>{rev.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  </div>
                  <div className="text-[11px] text-stone-500">{rev.origin}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Accolades Strip */}
        <div className="mt-16 bg-stone-900 text-white rounded-3xl p-8 sm:p-10 border border-stone-800 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
              Official Industry Accreditations
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-3">
              World Laurels & Service Excellence
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {accolades.map((acc, idx) => {
              const Icon = acc.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-stone-850 border border-stone-700/80 text-center hover:border-amber-500/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="font-serif text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                    {acc.title}
                  </div>
                  <div className="text-xs text-stone-400 mt-1">{acc.subtitle}</div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServiceReviewsAccolades;
