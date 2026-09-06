import React, { useState } from 'react';
import {
  Moon,
  Sparkles,
  Flame,
  Film,
  Music,
  Smile,
  CheckCircle2,
  ArrowRight,
  Clock,
  Star
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyNightlife20 } from './familyImagesData';

const nightEvents = [
  {
    id: 'beach-bonfire',
    title: 'Seaside Family Bonfire & S\'mores Fiesta',
    schedule: 'Every Tuesday, Friday & Sunday — 7:30 PM',
    tag: '🔥 All-Ages Bestseller',
    desc: 'Gather on our private sandy cove around glowing crackling beach firepits. Roast giant marshmallows with Belgian chocolate and graham crackers while our island acoustic guitarist leads heartwarming sing-alongs under the stars.',
    features: [
      'Unlimited artisan s\'mores kits (marshmallows, Hershey\'s, graham crackers)',
      'Glow-in-the-dark wristbands & necklaces for all kids',
      'Live acoustic guitar sing-alongs & fire spinning dance performance',
      'Hot spiced apple cider for kids & craft rum punch for parents'
    ]
  },
  {
    id: 'starlight-cinema',
    title: 'Starlight Disney & Pixar Outdoor Cinema',
    schedule: 'Every Monday, Wednesday & Saturday — 8:00 PM',
    tag: '🎬 Cozy Movie Night',
    desc: 'Snuggle together on oversized waterproof family daybeds and plush beanbag loungers on the grassy ocean lawn. Watch family classics on an outdoor 30-foot 4K laser projection screen with warm cinema popcorn.',
    features: [
      'Outdoor 30-foot 4K laser projection & surround sound system',
      'Plush family daybeds with cashmere blankets & bolster pillows',
      'Vintage popcorn cart with warm buttery & caramel varieties',
      'Kids bedtime milk & cookie cart delivered right to your beanbag'
    ]
  },
  {
    id: 'teen-silent-disco',
    title: 'Teen Glow Silent Disco & Mocktail Bar',
    schedule: 'Every Thursday & Saturday — 8:30 PM to 11:00 PM',
    tag: '🎧 Teen Favorite (12-17 yrs)',
    desc: 'High-energy, supervised evening party where teens dance to live DJs switching between 3 wireless LED headphone channels. Features non-alcoholic craft mocktails, neon face paint, and Instagram photo booths.',
    features: [
      '3-channel wireless multi-color LED glowing headphones',
      'Live resident DJ mixing pop, hip-hop, and festival hits',
      'Craft mocktail bar (Virgin Piña Coladas, Electric Lemonades)',
      '100% supervised, safe, alcohol-free youth party environment'
    ]
  },
  {
    id: 'circus-spectacular',
    title: 'Grand Magic & Acrobatic Circus Cabaret',
    schedule: 'Every Saturday Evening — 7:00 PM',
    tag: '🎪 Live Family Theater',
    desc: 'Prepare to be amazed at our open-air amphitheater with international illusionists, fire breathers, aerial ribbon acrobats, and interactive comedy magic that invites children on stage.',
    features: [
      '60-minute world-class magic and acrobatic performance',
      'Front-row VIP table seating with complimentary family refreshments',
      'Children invited on stage to participate in magic illusions',
      'Meet-and-greet photo opportunity with the performers after the show'
    ]
  }
];

const FamilyNightlife = ({ onOpenBookingModal }) => {
  const [activeEvent, setActiveEvent] = useState(nightEvents[0]);

  const handleBookEvent = (evt) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Family Evening Event: ${evt.title}`,
        category: 'family',
        specialRequests: `Reserved Night Event: ${evt.title} (${evt.schedule})`
      });
    }
  };

  return (
    <section id="family-nightlife" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Lighting Glow */}
      <div className="absolute top-1/4 left-10 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Moon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Family Evening Festivities & Night Parties</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Nights Full of Wonder & Shared Joy
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            When the sun sets over the ocean, family excitement lights up with crackling beach bonfires, starlight Pixar cinema screenings, and teen silent discos.
          </p>
        </div>

        {/* Big Grid Layout */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20 min-h-[420px] lg:min-h-[520px]">
            <FamilyImageSlideshow
              images={familyNightlife20}
              interval={1900}
              alt="Family Evening Events and Bonfires"
              showBadge={true}
              badgeText="✨ Nightly Family Magic"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Evening Programs: 7:00 PM – 11:00 PM</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Smile className="w-3.5 h-3.5 text-amber-400" />
                <span>Complimentary for All Resort Guests</span>
              </span>
            </div>
          </div>

          {/* Event Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {nightEvents.map((evt) => {
              const isSelected = activeEvent.id === evt.id;
              return (
                <div
                  key={evt.id}
                  onClick={() => setActiveEvent(evt)}
                  className={`p-4 sm:p-5 rounded-2xl transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-stone-900/90 border-emerald-400/60 shadow-lg shadow-emerald-500/10'
                      : 'bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-400">{evt.tag}</span>
                    <span className="text-[11px] text-stone-400">{evt.schedule}</span>
                  </div>

                  <h4 className="mt-1 text-base font-serif font-bold text-white">{evt.title}</h4>

                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-stone-800 space-y-2">
                      <p className="text-xs text-stone-300 leading-relaxed">{evt.desc}</p>
                      <div className="space-y-1.5 pt-1">
                        {evt.features.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookEvent(evt);
                        }}
                        className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Reserve Family Priority Seating</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyNightlife;
