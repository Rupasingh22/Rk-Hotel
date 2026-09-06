import React from 'react';
import {
  Star,
  Sparkles,
  Quote,
  ShieldCheck,
  CheckCircle2,
  Heart,
  User,
  Users,
  Award
} from 'lucide-react';

const testimonials = [
  {
    name: 'Aarav & Meera Singhania',
    type: 'Couples Getaway',
    category: 'Couple Deluxe Suite',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    title: 'An Unforgettable Romantic Paradise',
    quote: 'We celebrated our 5th wedding anniversary here and were blown away. The oceanfront balcony jacuzzi, private candlelight dinner with violin music, and the couple spa were beyond world-class. RK-Hotel set a standard that very few resorts in the world can match.',
    date: 'Stayed February 2026'
  },
  {
    name: 'Vikram Malhotra & Friends',
    type: 'Bachelor Weekend',
    category: 'Bachelor Executive Loft',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    title: 'The Ultimate Friends Experience',
    quote: 'The Bachelor suites are insanely modern. We had high-speed Wi-Fi, gaming consoles setup on the 75-inch TV, direct VIP access to the rooftop club, and 24/7 midnight burgers delivered to the pool deck. Best trip of our lives!',
    date: 'Stayed January 2026'
  },
  {
    name: 'Dr. Priya & Ananya Sharma',
    type: 'Family Vacation',
    category: 'Royal Family Villa',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    title: 'Stress-Free Luxury with Kids',
    quote: 'Traveling with two young children is usually chaotic, but RK-Hotel made it pure bliss. The kids adventure club, free waterpark access, and interconnected master bedrooms gave us privacy while keeping the children engaged all day.',
    date: 'Stayed March 2026'
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Quote className="w-3.5 h-3.5 text-amber-700" />
            <span>Guest Endorsements</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Loved By Discerning Travelers Worldwide
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Read authentic stories from guests who experienced the unmatched grandeur of RK-Hotel.
          </p>

          {/* Aggregate Rating Banner */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-6 p-4 rounded-2xl bg-stone-50 border border-stone-200">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold text-amber-600">4.98</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
            </div>
            <span className="text-xs text-stone-600 font-semibold border-l border-stone-300 pl-4">
              Over <strong>2,450+</strong> Verified 5-Star Reviews on TripAdvisor & Google
            </span>
          </div>
        </div>

        {/* TESTIMONIAL CARDS GRID */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-stone-50 rounded-3xl p-8 border border-stone-200 shadow-md hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Stars & Category */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    {item.type}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                  "{item.title}"
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Guest Profile Footer */}
              <div className="mt-6 pt-5 border-t border-stone-200 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-500/50"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-stone-900 truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-stone-500 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified • {item.category}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
