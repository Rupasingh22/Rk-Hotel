import React, { useState } from 'react';
import {
  Heart,
  Star,
  Quote,
  CheckCircle2,
  Sparkles,
  Calendar,
  MapPin,
  Camera
} from 'lucide-react';

const reviewsData = [
  {
    id: 1,
    couple: 'Elena & Julian M.',
    occasion: 'Honeymoon Ocean Getaway',
    category: 'Honeymoon',
    rating: 5,
    stayDate: 'Stayed in Honeymoon Oceanview Suite',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    title: 'The most magical week of our entire lives!',
    quote: 'From the moment we arrived and saw the rose petal pathway and chilled champagne, we were speechless. The floating breakfast in our private pool and the candlelit dinner on the terrace were straight out of a fairy tale. The staff treated us like royalty.'
  },
  {
    id: 2,
    couple: 'Marcus & Sophia T.',
    occasion: '5th Wedding Anniversary',
    category: 'Anniversary',
    rating: 5,
    stayDate: 'Stayed in Royal Penthouse Suite',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    title: 'Worth every single penny and more.',
    quote: 'We wanted something unforgettable for our 5th anniversary, and RK-Hotel exceeded all expectations. The couple spa massage was blissfully relaxing, and the sunset catamaran charter was unbelievable. We are already booking our 6th anniversary here!'
  },
  {
    id: 3,
    couple: 'David & Priya K.',
    occasion: 'Surprise Marriage Proposal',
    category: 'Proposal',
    rating: 5,
    stayDate: 'Stayed in Garden Terrace Villa',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    title: 'She said YES! The concierge arranged everything perfectly!',
    quote: 'The Romance Concierge helped me orchestrate the secret beach proposal with fairy lights, flowers, and a hidden violinist. When we walked into our room afterwards, there was cake and champagne waiting. Truly flawless service.'
  },
  {
    id: 4,
    couple: 'Liam & Chloe R.',
    occasion: 'Weekend Escape & Remote Workcation',
    category: 'Workcation',
    rating: 5,
    stayDate: 'Stayed in Deluxe Romance Room',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    title: 'Fast WiFi, exquisite espresso, and pure evening romance.',
    quote: 'We both work in tech and needed to wrap up a couple of sprint deadlines while away. The co-working lounge had insane fiber speeds, and as soon as 5 PM hit, we were sipping cocktails at the rooftop sunset bar. Best work-life balance ever.'
  },
  {
    id: 5,
    couple: 'Hannah & Alexander B.',
    occasion: 'First Anniversary Celebration',
    category: 'Anniversary',
    rating: 5,
    stayDate: 'Stayed in Deluxe Romance Room',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
    title: 'The attention to detail blew us away.',
    quote: 'The clawfoot bathtub with rose petals, the warm lavender foot massage at the spa, and the live jazz evening created memories we will cherish forever. Do not skip the lavender honey latte at the morning café!'
  },
  {
    id: 6,
    couple: 'James & Isabella P.',
    occasion: 'Romantic Birthday Getaway',
    category: 'Getaway',
    rating: 5,
    stayDate: 'Stayed in Honeymoon Oceanview Suite',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    title: 'Pure indulgence from check-in to checkout.',
    quote: 'The heated infinity pool with the underwater starlight constellations is something you have to see in person. Room service was lightning fast and the Wagyu tenderloin was one of the best meals we have had anywhere in the world.'
  }
];

const categories = ['All', 'Honeymoon', 'Anniversary', 'Proposal', 'Workcation', 'Getaway'];

const CoupleReviews = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredReviews = activeFilter === 'All'
    ? reviewsData
    : reviewsData.filter((r) => r.category === activeFilter);

  return (
    <section id="couple-reviews" className="py-20 lg:py-28 bg-white text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-widest">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>Love Stories & Verified Experiences</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Treasured Memories, Told by Couples
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Over 1,400 couples have celebrated their honeymoons, proposals, and milestones with us. Read their heartfelt words.
          </p>
        </div>

        {/* Stats Row */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-rose-50/50 rounded-3xl border border-rose-100 text-center">
          <div>
            <span className="text-3xl sm:text-4xl font-serif font-bold text-rose-600">4.98</span>
            <div className="flex items-center justify-center gap-1 my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-stone-500 font-medium">Average Guest Rating</p>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">1,400+</span>
            <p className="text-xs text-stone-500 font-medium mt-2">Couple Stays Hosted</p>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-serif font-bold text-rose-600">320+</span>
            <p className="text-xs text-stone-500 font-medium mt-2">Successful Proposals</p>
          </div>
          <div>
            <span className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">99.4%</span>
            <p className="text-xs text-stone-500 font-medium mt-2">Recommendation Rate</p>
          </div>
        </div>

        {/* Filter Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeFilter === cat
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((r) => (
            <div
              key={r.id}
              className="p-6 rounded-3xl bg-stone-50 border border-stone-200/80 hover:border-rose-300 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">
                    {r.occasion}
                  </span>
                </div>

                <h4 className="mt-4 text-base font-serif font-bold text-stone-900 leading-snug">
                  "{r.title}"
                </h4>

                <p className="mt-3 text-xs text-stone-600 leading-relaxed italic">
                  "{r.quote}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200/60 flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={r.couple}
                  className="w-10 h-10 rounded-full object-cover border border-rose-300"
                  loading="lazy"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-stone-900">{r.couple}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <span className="text-[11px] text-stone-500 block">{r.stayDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoupleReviews;
