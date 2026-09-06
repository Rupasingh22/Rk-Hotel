import React, { useState } from 'react';
import {
  Waves,
  Sparkles,
  Heart,
  Clock,
  CheckCircle2,
  Leaf,
  ShieldCheck,
  ArrowRight,
  Sun,
  Droplets,
  Flower2,
  Camera
} from 'lucide-react';
import ImageSlideshow from './ImageSlideshow';
import { spaGallery20 } from './serviceImagesData';

const spaTreatments = [
  {
    id: 'abhyanga',
    name: 'Royal Ayurvedic Abhyanga & Shirodhara',
    category: 'Ayurvedic Mastery',
    duration: '90 Minutes',
    price: '$180 / Guest',
    tagline: 'Centuries-old Vedic body alignment with warm herbal oil streams over the third-eye chakra.',
    botanicals: ['Organic Brahmi Oil', 'Wild Himalayan Cedar', 'Cold-Pressed Sesame', 'Indian Vetiver'],
    steps: [
      'Diagnostic pulse & dosha evaluation with Chief Vaidya',
      'Synchronized two-therapist herbal rhythmic massage',
      'Continuous warm Shirodhara botanical forehead oil stream',
      'Herbal eucalyptus steam bath & detoxifying saffron herbal tea'
    ]
  },
  {
    id: 'himalayan-salt',
    name: 'Himalayan Warm Salt Stone & Volcanic Basalt',
    category: 'Mineral Therapy',
    duration: '75 Minutes',
    price: '$160 / Guest',
    tagline: 'Hand-carved heated pink crystal stones infused with 84 essential minerals to dissolve muscle knots.',
    botanicals: ['Pink Himalayan Rock Salt', 'Organic Juniper Berry', 'Arnica Infusion', 'Eucalyptus Essence'],
    steps: [
      'Gentle body dry-brushing to stimulate lymphatic drainage',
      'Application of heated organic arnica and ginger essential balm',
      'Gliding hot salt stone marma point therapy for neck & shoulders',
      'Cooling rosewater facial compress and crystal acupressure'
    ]
  },
  {
    id: 'circadian-hydro',
    name: 'Circadian Deep Tissue & Oxygen Hydrobath',
    category: 'Hydrotherapy',
    duration: '90 Minutes',
    price: '$210 / Guest',
    tagline: 'High-pressure magnesium hydro-jets combined with targeted deep-tissue myofascial release.',
    botanicals: ['Dead Sea Magnesium Flakes', 'French Marine Algae', 'Blue Chamomile', 'Sweet Birch'],
    steps: [
      '15-minute submerged magnesium micro-bubble hydrobath',
      'Therapeutic firm-pressure acupressure targeting deep knots',
      'Botanical thermal poultice application along spinal column',
      'Chilled sub-zero towel compress & electrolyte coconut water'
    ]
  },
  {
    id: 'caviar-facial',
    name: 'Ocean Caviar & 24K Gold Cellular Facial',
    category: 'Haute Skin Aesthetics',
    duration: '60 Minutes',
    price: '$195 / Guest',
    tagline: 'Bio-cellular anti-aging ritual utilizing micro-current lifting and 24-karat gold leaf infusions.',
    botanicals: ['Beluga Caviar Extract', 'Pure 24K Gold Flakes', 'Hyaluronic Tri-Peptide', 'Damascus Rose'],
    steps: [
      'Triple-enzyme gentle botanical peeling and steam exfoliation',
      'High-frequency micro-current lymphatic facial sculpting',
      'Application of 24K pure gold sheet mask & peptide serum',
      'Cryo-globe ice cooling massage for pore tightening'
    ]
  },
  {
    id: 'sound-bath',
    name: '7-Chakra Tibetan Sound Bath & Reiki Alignment',
    category: 'Sonic Meditation',
    duration: '60 Minutes',
    price: '$140 / Guest',
    tagline: 'Immerse in deep meditative theta brainwaves guided by hand-hammered antique singing bowls.',
    botanicals: ['Mysore Sandalwood Incense', 'Sacred Palo Santo', 'White Sage Mist', 'Frankincense Oil'],
    steps: [
      'Guided breathwork & grounding guided intention setting',
      'Acoustic resonance therapy with 7 tuned bronze Tibetan bowls',
      'Gentle hands-on reiki energy balancing at energy meridian points',
      'Warm golden turmeric almond milk recovery elixir'
    ]
  }
];

const SpaWellnessSection = ({ onOpenBookingModal }) => {
  const [activeTreatmentId, setActiveTreatmentId] = useState('abhyanga');

  const currentTreatment =
    spaTreatments.find((t) => t.id === activeTreatmentId) || spaTreatments[0];

  const handleBookTreatment = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Spa Ritual: ${currentTreatment.name}`,
        ratePerNight: 0,
        badge: currentTreatment.category
      });
    }
  };

  return (
    <section id="spa-wellness" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Waves className="w-3.5 h-3.5" />
            <span>10,000 Sq.Ft Ayurvedic Haven</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Royal Ayurvedic Spa & Hydrothermal Sanctuary
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Reawaken your vital energies in our award-winning coastal spa sanctuary, combining 5,000-year-old Vedic healing traditions with cutting-edge hydrothermal therapy.
          </p>
        </div>

        {/* 4 Feature Key Highlights Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-4 rounded-2xl bg-stone-850 border border-stone-750 text-center">
            <Droplets className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="font-serif text-lg font-bold text-white">7 Hydro Pools</div>
            <div className="text-[11px] text-stone-400 mt-0.5">Mineral & salt thermal baths</div>
          </div>
          <div className="p-4 rounded-2xl bg-stone-850 border border-stone-750 text-center">
            <Leaf className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <div className="font-serif text-lg font-bold text-white">100% Organic</div>
            <div className="text-[11px] text-stone-400 mt-0.5">Cold-pressed pure botanicals</div>
          </div>
          <div className="p-4 rounded-2xl bg-stone-850 border border-stone-750 text-center">
            <ShieldCheck className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="font-serif text-lg font-bold text-white">Certified Healers</div>
            <div className="text-[11px] text-stone-400 mt-0.5">Vaidyas & licensed therapists</div>
          </div>
          <div className="p-4 rounded-2xl bg-stone-850 border border-stone-750 text-center">
            <Sun className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="font-serif text-lg font-bold text-white">Circadian Care</div>
            <div className="text-[11px] text-stone-400 mt-0.5">Customized to your body clock</div>
          </div>
        </div>

        {/* Treatment Selector Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {spaTreatments.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTreatmentId(t.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeTreatmentId === t.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-750'
              }`}
            >
              <span>{t.name.split('&')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Treatment Interactive Showcase Card with 20-Photo Slideshow */}
        <div className="mt-10 bg-stone-850 border border-stone-700 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: 20-Photo Auto Slideshow changing every 1 second */}
            <div className="lg:col-span-5 relative h-80 lg:h-auto min-h-[420px] bg-stone-900">
              <ImageSlideshow
                images={spaGallery20}
                interval={1000}
                alt={currentTreatment.name}
                showBadge={true}
                badgeText={currentTreatment.category}
                overlayGradient="from-stone-950 via-stone-950/30 to-transparent"
                aspectRatioClass="h-full w-full min-h-[420px]"
              />

              {/* Bottom Price & Duration Pill */}
              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>{currentTreatment.duration}</span>
                </div>
                <div className="font-bold text-amber-300 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                  {currentTreatment.price}
                </div>
              </div>
            </div>

            {/* Right Detailed Ritual Breakdown */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-stone-750 pb-4">
                  <div>
                    <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Signature Treatment Protocol</span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                      {currentTreatment.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                  {currentTreatment.tagline}
                </p>

                {/* Key Botanicals */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2">
                    <Flower2 className="w-3.5 h-3.5" />
                    <span>Botanicals & Rare Infusions:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentTreatment.botanicals.map((bot, bIdx) => (
                      <span
                        key={bIdx}
                        className="text-xs px-3 py-1 rounded-lg bg-stone-800 text-stone-300 border border-stone-700"
                      >
                        🌿 {bot}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Step by step flow */}
                <div className="mt-6 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                    4-Phase Treatment Flow:
                  </div>
                  {currentTreatment.steps.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-3 text-xs sm:text-sm text-stone-200">
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center shrink-0 border border-amber-500/40">
                        {sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Complimentary Ayurvedic Consultation Included</span>
                </div>

                <button
                  type="button"
                  onClick={handleBookTreatment}
                  className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book This Treatment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default SpaWellnessSection;
