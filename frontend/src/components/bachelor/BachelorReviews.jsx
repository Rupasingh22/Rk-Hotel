import React from 'react';
import {
  Star,
  Quote,
  CheckCircle2,
  Sparkles,
  Award,
  Zap,
  Flame
} from 'lucide-react';

const bachelorReviews = [
  {
    id: 1,
    name: 'Alex & The Austin Bachelor Squad (6 Bros)',
    tripType: 'Epic Bachelor Party Getaway',
    stayedIn: 'Squad Bunk Villa & Gaming Arena',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    title: 'The greatest bachelor party weekend imaginable',
    review:
      'The Squad Bunk Villa blew our minds. 6 private acoustic sleeping pods, custom pool table, and PS5 tournament setups right in our room. The rooftop DJ pool party and midnight burger room service made this trip an absolute legend.'
  },
  {
    id: 2,
    name: 'Rohan Malhotra',
    tripType: 'Tech Founder & Digital Nomad',
    stayedIn: 'Urban Solo Tech Studio (14 Nights)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    title: '1 Gbps symmetrical speeds & Herman Miller ergonomics',
    review:
      'As a remote startup founder, I was blown away. 3ms ping on the dedicated fiber network, Herman Miller Aeron chair, and 24/7 nitro cold brew at the Volt café. Shipped a major product release while surfing and working out every day.'
  },
  {
    id: 3,
    name: 'Liam & Marcus',
    tripType: 'London Gaming & Nightlife Duo',
    stayedIn: 'Duo Gamer Loft with Dual PS5 Pro',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    title: 'Side-by-side 4K 144Hz setups with in-room beer tap',
    review:
      'We came for a 4-day FIFA & Warzone binge combined with coastal clubbing. The in-room craft IPA kegerator and side-by-side OLED displays with zero input lag were phenomenal. The zero-curfew policy gives total freedom.'
  },
  {
    id: 4,
    name: 'Captain Tyler Brooks & Crew',
    tripType: 'Watersports & Adventure Getaway',
    stayedIn: 'Bachelor Penthouse Duplex',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    title: 'Supercharged 300HP Jet Skis and lifesaver hangover IVs',
    review:
      'Wave jumping on the 300HP Sea-Doos was unmatched adrenaline. And the next morning after the Saturday bass night, the in-suite IV drip and late 3:00 PM checkout had all 4 of us completely revived. Will be back every year.'
  }
];

const BachelorReviews = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Quote className="w-3.5 h-3.5 text-amber-700" />
            <span>Verified Squad Stories</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            Loved by Nomads, Creators & Squads
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Discover why solo travelers, gaming enthusiasts, and bachelor party crews rate RK-Hotel as their favorite coastal retreat.
          </p>
        </div>

        {/* Social Score Strip */}
        <div className="mt-10 max-w-2xl mx-auto p-3.5 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-around text-center text-xs">
          <div>
            <div className="font-serif text-2xl font-bold text-amber-600">99.6%</div>
            <div className="text-stone-500 font-medium mt-0.5">Bachelor Satisfaction</div>
          </div>
          <div className="border-l border-stone-300 pl-4">
            <div className="font-serif text-2xl font-bold text-amber-600">4.98 / 5</div>
            <div className="text-stone-500 font-medium mt-0.5">Over 1,200+ Reviews</div>
          </div>
          <div className="border-l border-stone-300 pl-4">
            <div className="font-serif text-2xl font-bold text-amber-600">#1 Ranked</div>
            <div className="text-stone-500 font-medium mt-0.5">Nightlife & Tech Hotel</div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {bachelorReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-stone-50 rounded-3xl p-8 border border-stone-200 shadow-md hover:shadow-xl hover:border-amber-400 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md border border-amber-200">
                    {rev.stayedIn}
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                  "{rev.title}"
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                  {rev.review}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <div className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                    <span>{rev.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  </div>
                  <div className="text-xs text-stone-500">{rev.tripType}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BachelorReviews;
