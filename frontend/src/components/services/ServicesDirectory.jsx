import React, { useState } from 'react';
import {
  Sparkles,
  UtensilsCrossed,
  Waves,
  Car,
  Users,
  PartyPopper,
  Clock,
  CheckCircle2,
  ArrowRight,
  Filter,
  ShieldCheck,
  Star,
  Wine,
  Bed,
  Plane,
  HeartHandshake,
  Dumbbell
} from 'lucide-react';
import ImageSlideshow from './ImageSlideshow';
import { serviceDirectoryImages, heroGallery20 } from './serviceImagesData';

const serviceCategories = [
  { id: 'all', label: 'All Services', count: 12 },
  { id: 'dining', label: 'Gourmet Dining', count: 3 },
  { id: 'spa', label: 'Spa & Wellness', count: 3 },
  { id: 'mobility', label: 'VIP Mobility & Air', count: 2 },
  { id: 'butler', label: 'Butler & Concierge', count: 2 },
  { id: 'events', label: 'Banquets & Celebrations', count: 2 }
];

const masterServices = [
  {
    id: 'ayurvedic-spa',
    category: 'spa',
    title: 'Royal Ayurvedic Hydrotherapy & Salt Spa',
    badge: 'Signature Sanctuary',
    timing: '07:00 AM – 10:00 PM',
    price: 'Included with Deluxe / From $120',
    desc: 'Indulge in ancient Vedic rejuvenation, warm Himalayan salt stone therapy, and 7-zone hydrothermal healing pools.',
    highlights: [
      'Certified Master Ayurvedic Healers',
      'Cold-pressed organic botanical oils',
      'Circadian hydrotherapy mineral baths'
    ],
    ctaText: 'Reserve Spa Treatment'
  },
  {
    id: 'michelin-dining',
    category: 'dining',
    title: 'Michelin Degustation & Underground Wine Cellar',
    badge: '3 Michelin Star Chefs',
    timing: '12:00 PM – 11:30 PM',
    price: 'A La Carte & 7-Course Flights',
    desc: 'Curated 7-course seasonal gastronomy led by Chef Antoine Laurent, paired with rare vintages from our 600-label private cellar.',
    highlights: [
      'Private sommelier guided pairings',
      'Customized dietary menus (Vegan, Jain, Halal)',
      'Subterranean stone cellar dining room'
    ],
    ctaText: 'Reserve Cellar Table'
  },
  {
    id: 'maybach-chauffeur',
    category: 'mobility',
    title: 'Rolls-Royce & Maybach Chauffeur Fleet',
    badge: 'Complimentary for Suites',
    timing: '24/7 On-Demand',
    price: 'Included in Suite Stays',
    desc: 'Seamless tarmac arrivals and city excursions in our climate-controlled Rolls-Royce and Mercedes-Maybach executive fleet.',
    highlights: [
      'Fast-track tarmac VIP airport escort',
      'Chilled champagne & high-speed Wi-Fi in cabin',
      'Bilingual certified executive chauffeurs'
    ],
    ctaText: 'Book VIP Chauffeur'
  },
  {
    id: 'personal-butler',
    category: 'butler',
    title: '24/7 British Guild Personal Butler Care',
    badge: 'Round-The-Clock Service',
    timing: '24 Hours Dedicated',
    price: 'Complimentary With All Suites',
    desc: 'Effortless luxury with dedicated butlers trained in European royal etiquette for wardrobe care, in-suite dining, and packing.',
    highlights: [
      'Unpacking & bespoke garment steaming',
      'Evening aromatherapy bath preparation',
      'Personalized in-suite breakfast service'
    ],
    ctaText: 'Request Butler Concierge'
  },
  {
    id: 'sunset-yacht',
    category: 'mobility',
    title: '55-Ft Private Catamaran & Sunset Yacht Tours',
    badge: 'Exclusive Coastal Charter',
    timing: 'Morning & Sunset Cruises',
    price: 'From $450 / 3hr Charter',
    desc: 'Chart secluded coastal bays and marine reefs aboard our luxury catamaran with on-board private chef and champagne bar.',
    highlights: [
      'Private sommelier & Beluga caviar service',
      'Complimentary snorkeling & Seabob gear',
      'Live acoustic violin accompaniment on request'
    ],
    ctaText: 'Charter Luxury Yacht'
  },
  {
    id: 'crystal-ballroom',
    category: 'events',
    title: 'The Grand Crystal Ballroom & Royal Banquets',
    badge: 'Up to 800 Guests',
    timing: 'Full Day / Evening Booking',
    price: 'Custom Event Packages',
    desc: 'A magnificent 12,000 sq ft chandeliered venue equipped with 4K projection walls and royal banqueting masters for destination weddings.',
    highlights: [
      'Dedicated master wedding & summit planner',
      'Bespoke multi-cuisine buffet & plated menus',
      'Private bridal suite & green room amenities'
    ],
    ctaText: 'Inquire Event Booking'
  },
  {
    id: 'beach-gazebo-dining',
    category: 'dining',
    title: 'Private Beach Gazebo Candlelight Dinners',
    badge: 'Signature Couple Romance',
    timing: '06:30 PM – 11:00 PM',
    price: 'From $250 / Couple',
    desc: 'A romantic silk gazebo set directly where gentle waves meet the shore, illuminated by torches and personalized by a private chef.',
    highlights: [
      'Dedicated personal butler & violinist',
      'Fresh catch seafood platter with vintage Moët',
      'Handcrafted artisan dessert firepit ceremony'
    ],
    ctaText: 'Book Romantic Gazebo'
  },
  {
    id: 'helipad-transfers',
    category: 'mobility',
    title: 'Rooftop Helipad (H-4) Air Charter Services',
    badge: 'FAA-Certified Rooftop',
    timing: 'Round-the-Clock Flight Window',
    price: 'From $650 / Transfer',
    desc: 'Skip highway traffic entirely. Touch down directly on our rooftop helipad with private elevator transit straight to your suite floor.',
    highlights: [
      'Private executive departure lounge',
      'Twin-engine VIP Airbus helicopters',
      'Bose noise-canceling headsets & chilled champagne'
    ],
    ctaText: 'Reserve Helipad Transfer'
  },
  {
    id: 'pillow-fragrance-menu',
    category: 'butler',
    title: '12-Choice Pillow & Sleep Fragrance Menu',
    badge: 'Artisanal Sleep Ritual',
    timing: 'Available 24/7',
    price: 'Complimentary All Rooms',
    desc: 'Customize your sleeping sanctuary with Hungarian goose down, silk memory foam, and organic French lavender linen mists.',
    highlights: [
      '12 orthopedic & luxury pillow profiles',
      'Circadian blue-light blackout optimization',
      'Botanical white tea & chamomile room infusions'
    ],
    ctaText: 'Customize Sleep Setup'
  },
  {
    id: 'oceanfront-lawn-weddings',
    category: 'events',
    title: 'Sunset Oceanfront Lawn & Gala Enclave',
    badge: 'Up to 500 Guests',
    timing: 'Morning & Sunset Galas',
    price: 'Custom Curated Packages',
    desc: 'Celebrate milestones overlooking azure waters on 20,000 sq ft of manicured emerald lawns framed by royal palm trees.',
    highlights: [
      'Sunset mandap and wedding stage setups',
      'Live fireworks & aerial drone photography permits',
      'Gourmet live cocktail stations & charcoal grills'
    ],
    ctaText: 'Plan Ocean Lawn Event'
  },
  {
    id: 'in-suite-chef',
    category: 'dining',
    title: '24-Hour Private In-Suite Chef & BBQ Grill',
    badge: 'Exclusive Villa Privilege',
    timing: '24 Hours On-Demand',
    price: 'From $180 / Session',
    desc: 'Experience private live teppanyaki or terrace barbecue grilling cooked right before your eyes in your private balcony or villa yard.',
    highlights: [
      'Custom Wagyu beef, seafood & organic garden harvests',
      'Tableside cocktail shaking by flair bartenders',
      'Midnight truffle pasta & comfort feasts'
    ],
    ctaText: 'Book Private Chef'
  },
  {
    id: 'infinity-pool-fitness',
    category: 'spa',
    title: 'Ocean Rooftop Infinity Pool & Wellness Gym',
    badge: 'Panoramic Ocean Vistas',
    timing: '06:00 AM – 11:00 PM',
    price: 'Complimentary All In-House Guests',
    desc: 'Heated infinity pool suspended 14 floors above the sea, featuring sunrise yoga masters, Technogym equipment, and personal trainers.',
    highlights: [
      'Certified personal fitness master trainers',
      'Sub-zero towel & chilled electrolyte bar',
      'Daily sunrise & sunset oceanfront yoga classes'
    ],
    ctaText: 'Reserve Fitness Master'
  }
];

const ServicesDirectory = ({ activeCategory, setActiveCategory, searchTerm, onOpenBookingModal }) => {
  const [selectedCategory, setSelectedCategory] = useState(activeCategory || 'all');

  const currentCategory = activeCategory || selectedCategory;

  // Filter logic
  const filteredServices = masterServices.filter((service) => {
    const matchesCategory =
      currentCategory === 'all' || service.category === currentCategory;

    const matchesSearch =
      !searchTerm ||
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.badge.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.highlights.some((h) => h.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleServiceSelect = (service) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Service Booking: ${service.title}`,
        ratePerNight: 0,
        badge: service.badge
      });
    }
  };

  return (
    <section id="services-directory" className="py-20 lg:py-28 bg-stone-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Complete Hospitality Directory</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            Curated Services Tailored to Every Desire
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Browse our comprehensive suite of luxury services. Each service includes 20 live rotating photos, timing schedules, and direct reservation triggers.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                if (setActiveCategory) setActiveCategory(cat.id);
                setSelectedCategory(cat.id);
              }}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                currentCategory === cat.id
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-white text-stone-700 border border-stone-200 hover:border-amber-400 hover:text-stone-900 shadow-sm'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  currentCategory === cat.id
                    ? 'bg-white/25 text-white'
                    : 'bg-stone-100 text-stone-600'
                }`}
              >
                {cat.id === 'all'
                  ? masterServices.length
                  : masterServices.filter((s) => s.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Search status if active */}
        {searchTerm && (
          <div className="mt-6 text-center text-xs text-stone-500 font-medium">
            Filtering by query: <span className="font-bold text-amber-800">"{searchTerm}"</span> • Found {filteredServices.length} results
          </div>
        )}

        {/* Services Grid with 20-Photo Slideshow for Each Card */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, sIdx) => {
            const cardImages = serviceDirectoryImages[service.id] || heroGallery20;
            // staggered intervals so they don't change at the exact same millisecond
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-lg hover:shadow-2xl hover:border-amber-400/80 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* 20-Photo Automatic Slideshow Cover changing every 1 second */}
                <div className="relative h-64 overflow-hidden bg-stone-900">
                  <ImageSlideshow
                    images={cardImages}
                    interval={1000}
                    alt={service.title}
                    showBadge={true}
                    badgeText={service.badge}
                    overlayGradient="from-stone-950/85 via-stone-950/20 to-transparent"
                    aspectRatioClass="h-64 w-full"
                  />

                  {/* Timing and Price Bar Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                    <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{service.timing}</span>
                    </div>
                    <div className="text-[11px] font-semibold text-amber-300 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      {service.price}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                      {service.desc}
                    </p>

                    {/* Highlights checklist */}
                    <div className="mt-4 pt-3 border-t border-stone-100 space-y-2">
                      {service.highlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA Button */}
                  <div className="pt-4 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => handleServiceSelect(service)}
                      className="w-full py-3 rounded-xl bg-stone-900 hover:bg-amber-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm group-hover:shadow-amber-600/30 cursor-pointer"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowRight className="w-4 h-4 text-amber-400 group-hover:text-white transition-colors" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty Search Result State */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 max-w-md mx-auto p-8 shadow-sm">
            <Sparkles className="w-10 h-10 text-amber-500 mx-auto mb-3 opacity-60" />
            <h4 className="font-serif text-xl font-bold text-stone-900">No Services Found</h4>
            <p className="text-xs text-stone-600 mt-2">
              We couldn't find any services matching your search query. Try searching for "Spa", "Yacht", "Dining", or "Butler".
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default ServicesDirectory;
