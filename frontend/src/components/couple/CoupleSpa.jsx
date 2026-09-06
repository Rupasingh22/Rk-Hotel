import React, { useState } from 'react';
import {
  Sparkles,
  Heart,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Flame,
  Droplets,
  Flower2,
  Wind
} from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { couplesSpa20 } from './coupleImagesData';

const spaPackages = [
  {
    id: 'serenity-duo',
    title: 'Serenity Duo Ritual',
    subtitle: 'Warm Aromatherapy Oils & Heated Herbal Compresses',
    duration: '90 Minutes',
    price: '$240 / Couple',
    popular: true,
    desc: 'Side-by-side full body Swedish massage infused with essential rose & ylang-ylang oils, complemented with steamed herbal compresses to release all travel tension.',
    inclusions: [
      'Side-by-side Swedish aromatherapy massage',
      'Steamed organic herbal compresses',
      'Warm lavender foot cleansing ceremony',
      'Glass of chilled Champagne & fresh macarons'
    ]
  },
  {
    id: 'ocean-bath-sanctuary',
    title: 'Ocean Rose Milk Bath & Scrub',
    subtitle: 'Exfoliation, Himalayan Salts & Hydro Soaking',
    duration: '120 Minutes',
    price: '$340 / Couple',
    popular: false,
    desc: 'An indulgent private suite experience featuring an organic pink salt body polish, followed by a warm botanical rose milk soak in an oceanview twin marble bathtub.',
    inclusions: [
      'Himalayan rose salt body polish',
      'Twin marble tub infused with botanical rose milk',
      'Head, neck and scalp acupressure therapy',
      'Belgian artisan chocolate fondue platter'
    ]
  },
  {
    id: 'royal-glow-package',
    title: 'The Royal Lovers Immersion',
    subtitle: 'Complete Head-to-Toe Hydro & Thermal Journey',
    duration: '180 Minutes',
    price: '$480 / Couple',
    popular: false,
    desc: 'The ultimate luxury spa day: full deep-tissue massage, customized 24K gold radiant facial, private cedarwood sauna & eucalyptus steam session with private lounge access.',
    inclusions: [
      '90-min deep-tissue couple massage',
      '24K Gold radiance couple facial treatment',
      'Exclusive 45-min access to private cedar sauna & steam',
      'Bottle of French Moët & Chandon champagne'
    ]
  }
];

const spaAmenities = [
  {
    icon: <Droplets className="w-5 h-5 text-rose-400" />,
    title: 'Hydrotherapy Jacuzzi Suites',
    desc: 'Private heated jacuzzis with chromotherapy and therapeutic jet massage.'
  },
  {
    icon: <Flame className="w-5 h-5 text-rose-400" />,
    title: 'Himalayan Salt & Cedar Sauna',
    desc: 'Detoxifying dry heat rooms enriched with pure mineral salt crystals.'
  },
  {
    icon: <Wind className="w-5 h-5 text-rose-400" />,
    title: 'Eucalyptus Steam Chambers',
    desc: 'Revitalizing steam enriched with organic menthol and eucalyptus oils.'
  },
  {
    icon: <Flower2 className="w-5 h-5 text-rose-400" />,
    title: 'Organic Botanical Oils',
    desc: '100% cold-pressed oils blended with Bulgarian rose, vanilla, and jasmine.'
  }
];

const CoupleSpa = ({ onOpenBookingModal }) => {
  const [selectedPackage, setSelectedPackage] = useState(spaPackages[0]);

  const handleBookPackage = (pkg) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Couples Spa: ${pkg.title}`,
        category: 'couple',
        specialRequests: `Requested Spa Package: ${pkg.title} (${pkg.duration} - ${pkg.price})`
      });
    }
  };

  return (
    <section id="couple-spa" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-rose-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[450px] h-[450px] bg-amber-500/8 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Couples Spa & Hydrotherapy Retreat</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Sanctuary for Body, Mind & Connection
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Step away into a serene realm of tranquil melodies, warm botanical oils, and private hydrotherapy suites designed solely for two.
          </p>
        </div>

        {/* Slideshow + Highlight Showcase */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-rose-500/20 h-[440px] sm:h-[500px]">
            <CoupleImageSlideshow
              images={couplesSpa20}
              interval={1900}
              alt="Couples Spa & Hydrotherapy Sanctuary"
              showBadge={true}
              badgeText="✨ Private Couple Suites"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-rose-400" />
                <span>Daily 8:00 AM – 10:00 PM</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Certified Holistic Therapists</span>
              </span>
            </div>
          </div>

          {/* Right Column: Spa Features */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="p-6 rounded-2xl bg-stone-900/80 border border-stone-800">
              <h3 className="text-xl font-serif font-bold text-white flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
                <span>Private Duo Treatment Rooms</span>
              </h3>
              <p className="mt-2 text-sm text-stone-300 leading-relaxed">
                Every appointment includes an exclusive double suite with private changing rooms, rainforest shower, dimmable mood lighting, and soundscape selection.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {spaAmenities.map((amenity, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 hover:border-rose-500/40 transition-colors">
                  <div className="flex items-center gap-2">
                    {amenity.icon}
                    <h4 className="text-sm font-semibold text-white">{amenity.title}</h4>
                  </div>
                  <p className="mt-1 text-xs text-stone-400 leading-normal">{amenity.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/40 to-pink-950/30 border border-rose-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs text-rose-300 font-semibold uppercase tracking-wider">Honeymoon & Anniversary Perk</span>
                <p className="text-sm text-white font-medium">Complimentary 30-min Jacuzzi Hydro Soak with every 90-min ritual</p>
              </div>
            </div>
          </div>
        </div>

        {/* Treatment Packages Grid */}
        <div className="mt-14">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-serif font-bold text-white">Signature Couple Spa Experiences</h3>
            <p className="text-sm text-stone-400 mt-1">Select a ritual tailored for total relaxation and intimate serenity</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spaPackages.map((pkg) => {
              const isSelected = selectedPackage.id === pkg.id;
              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`rounded-2xl p-6 transition-all cursor-pointer flex flex-col justify-between relative ${
                    pkg.popular
                      ? 'bg-gradient-to-b from-stone-900 to-stone-900/90 border-2 border-rose-500/70 shadow-xl shadow-rose-500/10'
                      : 'bg-stone-900/70 border border-stone-800 hover:border-stone-700'
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-rose-500 text-[11px] font-bold text-white uppercase tracking-wider shadow-md">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-rose-400 tracking-wide uppercase">{pkg.duration}</span>
                      <span className="text-lg font-bold text-white">{pkg.price}</span>
                    </div>

                    <h4 className="mt-3 text-xl font-serif font-bold text-white">{pkg.title}</h4>
                    <p className="text-xs text-stone-400 mt-0.5">{pkg.subtitle}</p>

                    <p className="mt-3 text-xs text-stone-300 leading-relaxed border-t border-stone-800 pt-3">
                      {pkg.desc}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {pkg.inclusions.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-stone-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookPackage(pkg);
                    }}
                    className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-lg shadow-rose-500/25'
                        : 'bg-stone-800 hover:bg-stone-700 text-stone-200'
                    }`}
                  >
                    <span>Reserve Treatment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleSpa;
