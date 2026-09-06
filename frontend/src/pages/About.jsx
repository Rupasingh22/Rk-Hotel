import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Award,
  Crown,
  Heart,
  ShieldCheck,
  CheckCircle2,
  Users,
  UtensilsCrossed,
  Leaf,
  Globe,
  Clock,
  ArrowRight,
  ChevronRight,
  Star,
  Hotel,
  CalendarCheck,
  Compass,
  Phone,
  MapPin,
  Navigation,
  Plane,
  Car,
  ShoppingBag,
  Waves,
  Sun,
  Wind,
  Wine,
  Palmtree,
  Anchor,
  ExternalLink,
  Bed,
  Coffee
} from 'lucide-react';
import BookingModal from '../components/home/BookingModal';

const milestones = [
  {
    year: '2012',
    title: 'The Inception',
    desc: 'RK-Hotel opened its grand doors with 40 oceanfront suites, establishing a new benchmark for boutique luxury in the region.',
    tag: 'Grand Opening'
  },
  {
    year: '2016',
    title: 'Michelin Dining & Spa',
    desc: 'Launched our flagship restaurant "The Golden Spices" and 10,000 sq.ft Royal Ayurvedic Hydrotherapy Spa with certified master healers.',
    tag: 'Culinary Expansion'
  },
  {
    year: '2020',
    title: 'High-Tech Lofts & Rooftop Pool',
    desc: 'Introduced specialized Bachelor Lofts with 1 Gbps fiber & gaming suites, alongside our heated infinity ocean rooftop pool.',
    tag: 'Modern Evolution'
  },
  {
    year: '2023',
    title: 'Eco-Luxury Family Villas',
    desc: 'Added 30 interconnected royal family villas with private plunge pools, running 100% on certified renewable solar energy.',
    tag: 'Sustainability'
  },
  {
    year: '2026',
    title: 'World Luxury Hotel Laureate',
    desc: 'Honored with the Forbes 5-Star Rating & World Luxury Hotel Award, welcoming discerning guests from over 85 countries.',
    tag: 'Global Milestone'
  }
];

const pillars = [
  {
    icon: Crown,
    title: 'Royal Bespoke Hospitality',
    desc: 'Every guest is treated like royalty. From private butlers trained in European royal etiquette to customized room scents, your preferences are remembered forever.',
    badge: 'Unmatched Service',
    color: 'from-amber-500 to-amber-700'
  },
  {
    icon: Leaf,
    title: 'Eco-Conscious Luxury',
    desc: 'We believe genuine luxury honors nature. 100% solar powered, zero single-use plastics, organic farm-to-table sourcing, and active ocean coral restoration programs.',
    badge: '100% Green Certified',
    color: 'from-emerald-600 to-teal-700'
  },
  {
    icon: UtensilsCrossed,
    title: 'Culinary Distinction',
    desc: 'Dining at RK-Hotel is an art form. Three Michelin-trained master chefs curate seasonal tasting menus paired with our 600-label private underground wine cellar.',
    badge: '3 Michelin Chefs',
    color: 'from-amber-600 to-orange-700'
  },
  {
    icon: ShieldCheck,
    title: 'Absolute Privacy & VIP Discretion',
    desc: 'Dedicated private jet and helicopter arrival helipad, private biometric suite elevators, and encrypted high-speed networks guarantee complete peace of mind.',
    badge: 'VIP Security',
    color: 'from-stone-700 to-stone-900'
  }
];

// --- SECTION DATA: CURATED BESPOKE EXPERIENCES ---
const experienceCategories = [
  { id: 'all', label: 'All Curated Moments' },
  { id: 'romantic', label: 'Romantic & Intimate' },
  { id: 'wellness', label: 'Holistic Wellness' },
  { id: 'adventure', label: 'Yachting & Ocean' },
  { id: 'culinary', label: 'Culinary & Cellar' }
];

const experiences = [
  {
    id: 'sunset-yacht',
    category: 'adventure',
    secondaryCategory: 'romantic',
    title: 'Private Sunset Catamaran & Champagne Cruise',
    tag: 'Signature Romantic',
    duration: '3 Hours',
    capacity: 'Max 6 Guests',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
    desc: 'Sail along the turquoise coastline aboard our 55-foot private catamaran, accompanied by a dedicated sommelier, live cellist, and fresh Beluga oyster bar.',
    highlights: ['Moët & Chandon Rosé Pairing', 'Dolphin Sanctuary Voyage', 'Private Sunset Deck Seating'],
    roomType: 'Complimentary with Royal Honeymoon Suites'
  },
  {
    id: 'ayurvedic-spa',
    category: 'wellness',
    secondaryCategory: 'wellness',
    title: 'Royal Ayurvedic Hydrotherapy & Tibetan Sound Bath',
    tag: 'Holistic Rejuvenation',
    duration: '2.5 Hours',
    capacity: 'Solo or Couples',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    desc: 'Ancient royal therapies fused with heated marine-mineral hydro pools, organic cold-pressed herbal oils, and 7-chakra Tibetan singing bowl healing.',
    highlights: ['Certified Master Ayurvedic Doctor', 'Private Hydro Plunge Pool', 'Botanical Jasmine Oil Wrap'],
    roomType: 'Included in Wellness Villa Packages'
  },
  {
    id: 'chef-masterclass',
    category: 'culinary',
    secondaryCategory: 'culinary',
    title: 'Michelin Chef Degustation & Rare Cellar Tasting',
    tag: 'Gastronomic Journey',
    duration: '2 Hours',
    capacity: 'Max 8 Connoisseurs',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80',
    desc: 'Join Executive Chef Antoine Laurent in our subterranean stone cellar. Taste 6 rare Grand Cru vintages paired with Perigord black truffle creations.',
    highlights: ['600+ Label Underground Cellar', 'Rare 1982 Bordeaux Flight', 'Custom Engraved Sommelier Corkscrew'],
    roomType: 'Available to All In-House Guests'
  },
  {
    id: 'deep-sea-dive',
    category: 'adventure',
    secondaryCategory: 'adventure',
    title: 'Protected Coral Sanctuary & Seabob Jet Safari',
    tag: 'Ocean Exploration',
    duration: '4 Hours',
    capacity: 'Small Groups',
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=900&q=80',
    desc: 'Glide through crystal-clear marine sanctuaries with high-tech Seabob underwater scooters alongside our resident marine conservationists.',
    highlights: ['Ultra-HD 4K Underwater Footage', 'PADI Master Diver Escort', 'Live Coral Nursery Planting'],
    roomType: 'Complimentary Jet Ski Pass Included'
  },
  {
    id: 'beach-gazebo',
    category: 'romantic',
    secondaryCategory: 'culinary',
    title: 'Private Beachfront Gazebo 7-Course Candlelight Dinner',
    tag: 'Intimate Romance',
    duration: 'Full Evening',
    capacity: 'Private Couple Exclusive',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    desc: 'An isolated candlelit silk pavilion positioned right where gentle tide meets white sand, featuring a customized 7-course seafood feast and dedicated butler.',
    highlights: ['Personal Butler & Solo Violinist', 'Custom Floral Canopy Setup', 'Artisanal Firepit & Dessert Ceremony'],
    roomType: 'Signature Couples Specialty'
  },
  {
    id: 'helicopter-tour',
    category: 'adventure',
    secondaryCategory: 'wellness',
    title: 'Aerial Coastline & Ancient Fortress Helicopter Tour',
    tag: 'VIP Aerial Perspective',
    duration: '45 Mins Flight',
    capacity: 'Up to 4 Passengers',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=900&q=80',
    desc: 'Ascend straight from RK-Hotel’s Helipad H-4 for panoramic vistas of dramatic cliffs, ancient fortresses, and secluded turquoise bays.',
    highlights: ['Direct On-Site Helipad Departure', 'Bose Noise-Canceling Audio', 'Chilled Champagne Toast on Board'],
    roomType: 'VIP Presidential Suite Privilege'
  }
];

const inSuitePrivileges = [
  {
    icon: Users,
    title: '24/7 Dedicated Butler Service',
    desc: 'Trained by the British Butler Guild for effortless packing, wardrobe care, and personalized dining.'
  },
  {
    icon: Bed,
    title: '12-Choice Artisanal Pillow & Fragrance Menu',
    desc: 'From Hungarian white goose down to cooling silk memory foam, paired with French organic linen mists.'
  },
  {
    icon: Wine,
    title: 'In-Suite Private Sommelier Cellar',
    desc: 'Temperature-controlled dual-zone wine coolers stocked with your pre-selected vintages and craft spirits.'
  },
  {
    icon: Navigation,
    title: 'Helipad & Maybach Chauffeur Fleet',
    desc: 'Seamless zero-wait transfers from international terminals directly to your suite doors.'
  }
];

// --- SECTION DATA: PRIME LOCATION & NEIGHBORHOOD ENCLAVE ---
const locationCategories = [
  { id: 'all', label: 'All Hotspots (6)' },
  { id: 'beach', label: 'Beaches & Ocean (0m)' },
  { id: 'shopping', label: 'Marina & Boutiques (5m)' },
  { id: 'culture', label: 'Heritage & Golf (8-12m)' },
  { id: 'transit', label: 'Air & Jet Hubs (0-15m)' }
];

const landmarks = [
  {
    category: 'beach',
    icon: Waves,
    name: 'Direct Private Blue-Flag Beach & Coral Reef',
    distance: '0 Mins (Direct Suite Access)',
    travelMode: 'Step onto sands',
    type: 'Exclusive Resort Shoreline',
    desc: '500 meters of powdery golden sand with private cabanas, dedicated beach butler service, and crystal-calm turquoise waters.',
    badge: 'On-Site Paradise'
  },
  {
    category: 'transit',
    icon: Plane,
    name: 'International Airport & VIP Jet Terminal',
    distance: '15 Mins (12 km)',
    travelMode: 'Scenic Highway Express',
    type: 'Global Aviation Gateway',
    desc: 'Fast-track tarmac immigration assistance with complimentary Rolls-Royce Phantom or Mercedes-Maybach airport escort.',
    badge: 'Complimentary VIP Escort'
  },
  {
    category: 'shopping',
    icon: ShoppingBag,
    name: 'Marina Luxury Promenade & Yacht Pier',
    distance: '5 Mins (2.5 km)',
    travelMode: '5 min resort shuttle',
    type: 'Haute Couture & Dining',
    desc: 'Waterfront high-fashion boutiques (Gucci, Chanel, Rolex), 120-foot private yacht moorings, and Michelin-rated waterfront cafes.',
    badge: 'Luxury Shopping Hub'
  },
  {
    category: 'culture',
    icon: Compass,
    name: 'Ancient Coastal Fortress & Royal Heritage Museum',
    distance: '12 Mins (7.5 km)',
    travelMode: '12 min chauffeured ride',
    type: 'Historical Monument',
    desc: '16th-century fortress offering 360-degree sunset ocean viewpoints, private archaeological tours, and evening light symphonies.',
    badge: 'Cultural Heritage'
  },
  {
    category: 'culture',
    icon: Palmtree,
    name: '18-Hole Championship Coastal Golf Links',
    distance: '8 Mins (4.8 km)',
    travelMode: '8 min VIP buggy ride',
    type: 'PGA-Standard Course',
    desc: 'Designed by world champions, featuring dramatic cliffside holes and ocean breezes. Guaranteed priority tee-times for RK guests.',
    badge: 'PGA Championship Course'
  },
  {
    category: 'transit',
    icon: Navigation,
    name: 'FAA-Certified Rooftop Helipad (Helipad H-4)',
    distance: '0 Mins (Resort Rooftop)',
    travelMode: 'Private suite elevator',
    type: 'Private Aerial Gateway',
    desc: 'Round-the-clock air traffic clearance, private executive arrival lounge, and zero-traffic connection to private island airstrips.',
    badge: 'On-Site Helipad'
  }
];

const team = [
  {
    name: 'Rajesh Kumar',
    role: 'Founder & Managing Director',
    experience: '25+ Years in Global Luxury Hospitality',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    bio: 'Visionary hospitality leader dedicated to elevating Indian coastal luxury to the pinnacle of world tourism.'
  },
  {
    name: 'Chef Antoine Laurent',
    role: 'Executive Culinary Director',
    experience: '2 Michelin Star Winner (Paris & Tokyo)',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80',
    bio: 'Crafts sensory gastronomic journeys fusing authentic French techniques with royal Indian spices.'
  },
  {
    name: 'Dr. Elena Rostova',
    role: 'Head of Wellness & Spa',
    experience: '18+ Years Ayurvedic & Hydro Healing',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    bio: 'Pioneered our signature circadian rejuvenation therapies and organic ocean-mineral body treatments.'
  },
  {
    name: 'Vikramaditya Rathore',
    role: 'Chief Butler & Head Concierge',
    experience: 'Les Clefs d’Or Certified',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    bio: 'Leads our 24/7 concierge team to fulfill any bespoke request, from private yacht charters to island excursions.'
  }
];

const awards = [
  { title: 'Forbes Travel Guide 2026', subtitle: '5-Star Luxury Resort Rating', icon: Star },
  { title: 'World Luxury Hotel Awards', subtitle: 'Best Coastal Resort Worldwide', icon: TrophyIcon },
  { title: 'TripAdvisor Travellers’ Choice', subtitle: 'Best of the Best Winner', icon: Award },
  { title: 'Condé Nast Traveler Gold List', subtitle: 'Top 10 Asian Coastal Destinations', icon: Crown }
];

function TrophyIcon(props) {
  return <Award {...props} />;
}

const About = () => {
  const [activeMilestone, setActiveMilestone] = useState(4);
  const [activeExpCategory, setActiveExpCategory] = useState('all');
  const [activeLocationCategory, setActiveLocationCategory] = useState('all');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});

  // Filter experiences
  const filteredExperiences = experiences.filter((exp) => {
    if (activeExpCategory === 'all') return true;
    return exp.category === activeExpCategory || exp.secondaryCategory === activeExpCategory;
  });

  // Filter landmarks
  const filteredLandmarks = landmarks.filter((lm) => {
    if (activeLocationCategory === 'all') return true;
    return lm.category === activeLocationCategory;
  });

  const handleOpenExperienceBooking = (exp) => {
    setModalInitialData({
      roomTitle: `Experience: ${exp.title}`,
      ratePerNight: 0,
      badge: exp.tag
    });
    setIsBookingModalOpen(true);
  };

  return (
    <main className="bg-stone-50 text-stone-800 selection:bg-amber-500 selection:text-white">
      
      {/* SECTION 1: HERO BANNER & LEGACY OVERVIEW */}
      <section className="relative py-24 sm:py-32 bg-stone-950 text-white overflow-hidden">
        {/* Background Image with Deep Gradients */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=85"
            alt="RK Hotel Architectural Heritage"
            className="w-full h-full object-cover object-center opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/80 border border-amber-500/40 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-6">
            <Link to="/" className="hover:text-amber-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
            <span className="text-white">About Us</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight max-w-4xl mx-auto">
            Where Royal Heritage Meets Coastal Grandeur
          </h1>

          <p className="mt-6 text-base sm:text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Since 2012, RK-Hotel has stood as a sanctuary of refinement, offering unparalleled hospitality tailored for solo travelers, romantic couples, and cherished families.
          </p>

          {/* Quick 4 Stats Highlight Bar */}
          <div className="mt-12 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-3xl bg-stone-900/80 backdrop-blur-md border border-stone-800 text-center shadow-2xl">
            <div className="p-3">
              <div className="font-serif text-3xl font-bold text-amber-400">14+</div>
              <div className="text-xs text-stone-300 font-semibold mt-0.5">Years of Legacy</div>
            </div>
            <div className="p-3 border-l border-stone-800">
              <div className="font-serif text-3xl font-bold text-amber-400">25,000+</div>
              <div className="text-xs text-stone-300 font-semibold mt-0.5">VIP Guests Hosted</div>
            </div>
            <div className="p-3 border-l border-stone-800">
              <div className="font-serif text-3xl font-bold text-amber-400">99.8%</div>
              <div className="text-xs text-stone-300 font-semibold mt-0.5">Delight Score</div>
            </div>
            <div className="p-3 border-l border-stone-800">
              <div className="font-serif text-3xl font-bold text-amber-400">45+</div>
              <div className="text-xs text-stone-300 font-semibold mt-0.5">Global Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FOUNDER'S VISION & ARCHITECTURAL PHILOSOPHY */}
      <section className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Collage & Founder Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
                  alt="RK-Hotel Architecture"
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-amber-500/40 text-white flex items-center justify-between">
                  <div>
                    <div className="font-serif text-lg font-bold">Rajesh Kumar</div>
                    <div className="text-xs text-amber-400">Founder & Managing Director</div>
                  </div>
                  <div className="font-serif italic text-amber-300 text-lg font-bold tracking-widest">
                    R. Kumar
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Narrative Story */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
                <Crown className="w-3.5 h-3.5 text-amber-700" />
                <span>Founder's Message</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
                "Hospitality is Not an Industry, It is a Sacred Art."
              </h2>

              <p className="text-stone-600 text-base sm:text-lg leading-relaxed font-light">
                When we laid the foundation of <strong className="text-stone-900 font-semibold">RK-Hotel</strong> along the sun-drenched Marine Drive coastline, our vision was clear: to create an oasis where every guest feels uniquely celebrated.
              </p>

              <p className="text-stone-600 text-sm leading-relaxed">
                Whether it is crafting high-tech energy spaces for spirited bachelors, serene sunset jacuzzis for starry-eyed honeymooners, or sprawling connected sanctuaries for families, we weave comfort, technology, and timeless grace into every stay.
              </p>

              {/* Key Bullet Highlights */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-stone-700 font-semibold">
                    Hand-carved Italian marble and local sustainable teakwood architecture
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-stone-700 font-semibold">
                    100% Zero-Carbon Eco Resort with solar panels and natural sea-breeze ventilation
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-stone-700 font-semibold">
                    Over 350 dedicated staff members committed to personalized 24/7 care
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setModalInitialData({ roomTitle: 'Royal Bespoke Stay Experience' });
                    setIsBookingModalOpen(true);
                  }}
                  className="px-7 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-lg shadow-amber-600/20 transition-all flex items-center gap-2"
                >
                  <span>Book Your VIP Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE TIMELINE & MILESTONES */}
      <section className="py-20 lg:py-28 bg-stone-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <Clock className="w-3.5 h-3.5" />
              <span>Our Evolutionary Path</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              14 Years of Excellence & Accolades
            </h2>
            <p className="mt-4 text-stone-300 text-base sm:text-lg font-light">
              Explore key milestones that shaped RK-Hotel into one of the world's most sought-after luxury coastal retreats.
            </p>
          </div>

          {/* Timeline Selector Buttons */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {milestones.map((m, idx) => (
              <button
                key={m.year}
                onClick={() => setActiveMilestone(idx)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  activeMilestone === idx
                    ? 'bg-amber-600 text-white shadow-lg ring-2 ring-amber-400'
                    : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-700'
                }`}
              >
                <span>{m.year}</span>
                <span className="hidden sm:inline-block ml-2 text-[11px] font-normal opacity-80">• {m.tag}</span>
              </button>
            ))}
          </div>

          {/* Active Milestone Display Card */}
          <div className="mt-10 max-w-4xl mx-auto bg-stone-850 border border-stone-700/80 rounded-3xl p-8 sm:p-12 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800 pb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                  {milestones[activeMilestone].tag}
                </span>
                <h3 className="mt-3 font-serif text-3xl font-bold text-white">
                  {milestones[activeMilestone].year}: {milestones[activeMilestone].title}
                </h3>
              </div>
              <div className="font-serif text-5xl font-bold text-amber-500/40">
                #{activeMilestone + 1}
              </div>
            </div>

            <p className="mt-6 text-stone-300 text-base sm:text-lg leading-relaxed font-light">
              {milestones[activeMilestone].desc}
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 4: OUR CORE PILLARS & PRINCIPLES */}
      <section className="py-20 lg:py-28 bg-stone-100/70 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              <span>Unwavering Standards</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
              The 4 Golden Pillars of RK-Hotel
            </h2>
            <p className="mt-4 text-stone-600 text-base sm:text-lg">
              Our guiding philosophy ensures an extraordinary stay characterized by personalization, sustainability, and absolute safety.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-8 border border-stone-200 shadow-lg hover:shadow-2xl hover:border-amber-400 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${pillar.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* NEW SECTION 5: CURATED SIGNATURE EXPERIENCES & VIP JOURNEYS */}
      <section id="experiences" className="py-20 lg:py-28 bg-white relative overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute -top-40 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 left-0 w-96 h-96 bg-stone-900/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>Exclusive Guest Curations</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
              Bespoke Experiences Beyond Imagination
            </h2>
            <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
              Every hour at RK-Hotel is an invitation to indulge. From private sunset catamaran voyages to Michelin wine cellar tastings, discover tailor-made memories crafted by our master artisans.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {experienceCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveExpCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeExpCategory === cat.id
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Experiences Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperiences.map((exp) => (
              <div
                key={exp.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-lg hover:shadow-2xl hover:border-amber-400/80 transition-all duration-300 flex flex-col group"
              >
                {/* Image Cover with Badges */}
                <div className="relative h-64 overflow-hidden bg-stone-900">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                  
                  {/* Top Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1 rounded-full bg-stone-900/85 backdrop-blur-md border border-amber-500/50 text-amber-400 text-xs font-bold tracking-wide shadow-md">
                      {exp.tag}
                    </span>
                  </div>

                  {/* Bottom Stats Pills */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      <span>{exp.capacity}</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors leading-snug">
                      {exp.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                      {exp.desc}
                    </p>

                    {/* Inclusion Bullets */}
                    <div className="mt-4 pt-3 border-t border-stone-100 space-y-2">
                      {exp.highlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action & Eligibility */}
                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/60">
                      {exp.roomType}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenExperienceBooking(exp)}
                      className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-amber-600 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm group-hover:shadow-amber-600/20"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Royal In-Suite Privileges Showcase (4-Card Bar) */}
          <div className="mt-16 bg-gradient-to-br from-stone-900 via-stone-925 to-stone-950 rounded-3xl p-8 sm:p-12 border border-stone-800 text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
                  Standard With Every Luxury Suite
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-3">
                  Signature In-Suite Hospitality Privileges
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {inSuitePrivileges.map((priv, pIdx) => {
                  const Icon = priv.icon;
                  return (
                    <div
                      key={pIdx}
                      className="p-5 rounded-2xl bg-stone-800/70 border border-stone-700/80 hover:border-amber-500/50 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className="font-serif text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                        {priv.title}
                      </h4>
                      <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                        {priv.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* NEW SECTION 6: PRIME STRATEGIC LOCATION & NEIGHBORHOOD ENCLAVE */}
      <section id="location" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
        {/* Radar and ambient glow */}
        <div className="absolute top-10 left-1/3 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <MapPin className="w-3.5 h-3.5" />
              <span>Prestigious Marine Drive Enclave</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              An Iconic Location in Paradise
            </h2>
            <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
              Situated on the most coveted stretch of Marine Drive, RK-Hotel effortlessly bridges untouched natural coastline with fast-track international connectivity and cultural treasures.
            </p>
          </div>

          {/* Interactive Landmark Filters */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {locationCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveLocationCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeLocationCategory === cat.id
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                    : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-750'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Location Content Grid: Hotspots (6 cols) & Live Map / Telemetry (6 cols) */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Filtered Hotspot Proximity Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  Curated Neighborhood Hotspots
                </h3>
                <span className="text-xs text-amber-400 font-semibold">
                  Showing {filteredLandmarks.length} Destinations
                </span>
              </div>

              <div className="space-y-3.5">
                {filteredLandmarks.map((landmark, idx) => {
                  const Icon = landmark.icon;
                  return (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700/80 hover:border-amber-500/60 hover:bg-stone-800 transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform shadow-md shadow-amber-600/20">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                              {landmark.name}
                            </h4>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                              {landmark.badge}
                            </span>
                          </div>
                          <p className="text-xs text-stone-400 mt-1 leading-relaxed max-w-xl">
                            {landmark.desc}
                          </p>
                          <div className="mt-2 text-[11px] text-stone-300 font-medium flex items-center gap-2">
                            <span className="text-amber-400">⚡ Transit:</span> {landmark.travelMode}
                          </div>
                        </div>
                      </div>

                      {/* Distance Badge */}
                      <div className="self-end sm:self-center shrink-0">
                        <div className="text-xs font-bold text-amber-400 bg-stone-900 px-3 py-1.5 rounded-xl border border-amber-500/30 text-center whitespace-nowrap">
                          {landmark.distance}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Exact Address & Direct Navigation Bar */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-stone-800 to-amber-950/40 border border-amber-500/30 text-amber-200 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Official Address:</strong> Plot 104, Marine Drive Luxury Promenade, Ocean Bay Coast</span>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Simulated Luxury Aerial Map & Live Coastal Telemetry (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Simulated Luxury Radar Map Card */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-stone-700 shadow-2xl h-84 group">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
                  alt="Aerial Map of RK-Hotel & Coastal Surroundings"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                />
                <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-[1px]" />

                {/* Radar Ripple Effect */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-32 h-32 rounded-full border border-amber-500/30 animate-ping opacity-75" />
                </div>

                {/* Center Pin Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-amber-700 flex items-center justify-center text-white shadow-2xl shadow-amber-500/50 mb-3 animate-bounce">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div className="bg-stone-900/95 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-amber-500/40 shadow-2xl max-w-sm">
                    <h4 className="font-serif text-lg font-bold text-white tracking-wide">
                      RK-HOTEL RESORT & SPA
                    </h4>
                    <p className="text-xs text-amber-400 font-semibold mt-0.5">
                      ⭐ 5-Star Oceanfront Private Enclave
                    </p>
                    <p className="text-[11px] text-stone-300 mt-1">
                      GPS: 18.9220° N, 72.8347° E • Elevation: 12m
                    </p>
                  </div>
                </div>
              </div>

              {/* Coastal Microclimate & Telemetry Dashboard */}
              <div className="p-5 rounded-3xl bg-stone-850 border border-stone-700 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-stone-300 border-b border-stone-700/80 pb-3">
                  <span className="text-amber-400 uppercase tracking-wider">Live Coastal Telemetry</span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Live Sensors Online
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-stone-800 border border-stone-750">
                    <Sun className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                    <div className="text-sm font-bold text-white">27°C</div>
                    <div className="text-[10px] text-stone-400">Sunny Coastal</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-stone-800 border border-stone-750">
                    <Wind className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                    <div className="text-sm font-bold text-white">8 Knots</div>
                    <div className="text-[10px] text-stone-400">Gentle Breeze</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-stone-800 border border-stone-750">
                    <Waves className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                    <div className="text-sm font-bold text-white">0.6 m</div>
                    <div className="text-[10px] text-stone-400">Calm Tide</div>
                  </div>
                </div>
              </div>

              {/* VIP Arrival Transfer Modes (Maybach, Helipad, Yacht) */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-stone-800 to-stone-850 border border-stone-700 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <Car className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Complimentary VIP Airport Chauffeur</h4>
                    <p className="text-xs text-stone-400 mt-0.5">Rolls-Royce & Maybach fleet meets you directly at baggage claim.</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-stone-700/80 flex items-center justify-between gap-3">
                  <span className="text-xs text-amber-300 font-semibold">Need Helicopter or Yacht arrival?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setModalInitialData({ roomTitle: 'VIP Arrival Transfer Request (Chauffeur / Helipad)' });
                      setIsBookingModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-md shrink-0"
                  >
                    Schedule Transfer
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 7: EXECUTIVE LEADERSHIP & MASTER ARTISANS */}
      <section className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
              <Users className="w-3.5 h-3.5 text-amber-700" />
              <span>Passionate Experts</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
              Meet The Masters Behind The Magic
            </h2>
            <p className="mt-4 text-stone-600 text-base sm:text-lg">
              From Michelin-starred gastronomy to Les Clefs d'Or concierge service, meet the team dedicated to your perfection.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-stone-50 rounded-3xl overflow-hidden border border-stone-200 shadow-md hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="text-xs text-amber-400 font-semibold">{member.experience}</div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                      {member.name}
                    </h3>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-800 mt-1">
                      {member.role}
                    </div>
                    <p className="mt-3 text-xs text-stone-600 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 8: GLOBAL AWARDS, SUSTAINABILITY & VIP CTA */}
      <section className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
        {/* Subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
          
          {/* Awards Grid */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
              <Award className="w-3.5 h-3.5" />
              <span>International Recognition</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Recognized Among The World’s Top 10
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, i) => {
              const Icon = award.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-stone-800/80 border border-stone-700 hover:border-amber-500/60 transition-all text-center group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-white">{award.title}</h4>
                  <p className="text-xs text-stone-400 mt-1">{award.subtitle}</p>
                </div>
              );
            })}
          </div>

          {/* Large VIP Invitation Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-900/40 via-stone-800 to-amber-900/40 border border-amber-500/40 text-center max-w-4xl mx-auto space-y-6 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Your Luxury Sanctuary Awaits</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Ready to Experience The RK-Hotel Difference?
            </h3>

            <p className="text-sm sm:text-base text-stone-300 max-w-2xl mx-auto font-light">
              Book directly on our official website to enjoy complimentary airport luxury transfers, guaranteed lowest rates, and exclusive welcome wine perks.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  setModalInitialData({ roomTitle: 'Official Website VIP Reservation' });
                  setIsBookingModalOpen(true);
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-sm shadow-xl shadow-amber-600/30 transition-all flex items-center justify-center gap-2"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Reserve Your Stay Now</span>
              </button>

              <a
                href="tel:+919876543210"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-600 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Speak with Concierge</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Reservation Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setModalInitialData({});
        }}
        initialData={modalInitialData}
      />

    </main>
  );
};

export default About;
