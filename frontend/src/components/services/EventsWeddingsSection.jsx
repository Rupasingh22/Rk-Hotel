import React, { useState } from 'react';
import {
  PartyPopper,
  Users,
  Sparkles,
  CalendarCheck,
  CheckCircle2,
  ArrowRight,
  Tv,
  Music,
  Heart,
  Briefcase,
  Maximize2
} from 'lucide-react';
import ImageSlideshow from './ImageSlideshow';
import { eventsGallery20 } from './serviceImagesData';

const eventVenues = [
  {
    id: 'ballroom',
    name: 'The Grand Crystal Ballroom',
    category: 'Royal Galas & Grand Weddings',
    area: '12,000 Sq.Ft',
    capacity: {
      banquet: '550 Guests',
      theater: '800 Guests',
      cocktail: '900 Guests'
    },
    desc: 'Adorned with custom Bohemian crystal chandeliers, 8-meter ceilings, and integrated high-definition 4K LED display walls, designed for unforgettable destination weddings and global summits.',
    features: [
      'Pillarless architectural design with customizable sound partitions',
      'Dedicated private bridal suite with vanity and butler',
      'State-of-the-art concert acoustic sound system and laser rigs'
    ]
  },
  {
    id: 'lawn',
    name: 'Sunset Oceanfront Emerald Lawn',
    category: 'Open-Air Coastal Ceremonies',
    area: '20,000 Sq.Ft',
    capacity: {
      banquet: '400 Guests',
      theater: '500 Guests',
      cocktail: '650 Guests'
    },
    desc: 'Exchange vows as the sun dips beneath the horizon. Surrounded by manicured lawns, royal palms, and uninterrupted ocean breezes with full fireworks and drone display authorizations.',
    features: [
      'Direct oceanfront mandap and wedding aisle configurations',
      'Weather-proof luxury German marquee setup available',
      'Live outdoor charcoal barbecue and cocktail bar stations'
    ]
  },
  {
    id: 'boardroom',
    name: 'Executive Boardroom Pinnacle',
    category: 'C-Suite Summits & Board Meetings',
    area: '1,500 Sq.Ft',
    capacity: {
      banquet: '24 Delegates',
      theater: '35 Delegates',
      cocktail: '40 Delegates'
    },
    desc: 'Private high-security conference facility with ergonomic Herman Miller leather seating, 98-inch 4K touchscreen teleconferencing, and private executive dining service.',
    features: [
      'Encrypted high-speed Starlink dual fiber-optic connection',
      'Microphone array with real-time AI noise cancellation',
      'Dedicated executive butler and barista service'
    ]
  },
  {
    id: 'pavilion',
    name: 'The Royal Coral Pavilion & Terrace',
    category: 'Intimate Soirées & Sangeet Nights',
    area: '3,800 Sq.Ft',
    capacity: {
      banquet: '120 Guests',
      theater: '160 Guests',
      cocktail: '200 Guests'
    },
    desc: 'A seamless blend of indoor glass conservatory and outdoor sea-view terrace, ideal for cocktail receptions, private birthdays, anniversaries, and engagement celebrations.',
    features: [
      'Retractable glass ceiling for open-starlight dancing',
      'Private infinity plunge pool reflection feature',
      'Dedicated DJ booth and ambient mood lighting system'
    ]
  }
];

const eventServices = [
  { title: 'Master Event Director', desc: 'Single point of contact from conceptualization to execution.', icon: Users },
  { title: 'Michelin Banquet Catering', desc: 'Customized multi-course menus across Indian, Continental & Asian cuisines.', icon: Sparkles },
  { title: 'Floral & Thematic Design', desc: 'Award-winning botanical florists and lighting designers.', icon: Heart },
  { title: 'AV & Sound Engineers', desc: 'On-site technical crew managing 4K screens, audio, and livestreams.', icon: Tv }
];

const EventsWeddingsSection = ({ onOpenBookingModal }) => {
  const [activeVenueId, setActiveVenueId] = useState('ballroom');

  const currentVenue =
    eventVenues.find((v) => v.id === activeVenueId) || eventVenues[0];

  const handleInquireEvent = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Event Venue Inquiry: ${currentVenue.name}`,
        ratePerNight: 0,
        badge: currentVenue.category
      });
    }
  };

  return (
    <section id="events-weddings" className="py-20 lg:py-28 bg-stone-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <PartyPopper className="w-3.5 h-3.5 text-amber-700" />
            <span>Destination Celebrations & Summits</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            Grand Celebrations & Royal Weddings
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Create indelible memories in venues designed to inspire awe. From fairy-tale oceanfront weddings to high-stakes international summits, explore 20 rotating venue photos.
          </p>
        </div>

        {/* 4 Pillars of Event Excellence */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {eventServices.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-serif font-bold text-stone-900 text-base">{srv.title}</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">{srv.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Venue Selector Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {eventVenues.map((venue) => (
            <button
              key={venue.id}
              type="button"
              onClick={() => setActiveVenueId(venue.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeVenueId === venue.id
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-white text-stone-700 border border-stone-200 hover:border-amber-400 hover:text-stone-900'
              }`}
            >
              <span>{venue.name.split('&')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Venue Showcase Card with 20-Photo Slideshow */}
        <div className="mt-10 bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left 20-Photo Auto Slideshow changing every 1 second */}
            <div className="lg:col-span-6 relative h-80 lg:h-auto min-h-[420px] bg-stone-900">
              <ImageSlideshow
                images={eventsGallery20}
                interval={1000}
                alt={currentVenue.name}
                showBadge={true}
                badgeText={currentVenue.category}
                overlayGradient="from-stone-950/85 via-transparent to-transparent"
                aspectRatioClass="h-full w-full min-h-[420px]"
              />

              {/* Floor Space Overlay */}
              <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
                <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-white text-xs">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{currentVenue.area} Total Floor Space</span>
                </div>
              </div>
            </div>

            {/* Venue Details & Capacity Matrix */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                  {currentVenue.name}
                </h3>
                <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed font-light">
                  {currentVenue.desc}
                </p>

                {/* Capacity breakdown pills */}
                <div className="mt-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2">
                    Capacity Configurations:
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                      <div className="text-[10px] uppercase font-bold text-stone-500">Banquet</div>
                      <div className="text-xs sm:text-sm font-bold text-stone-900 mt-0.5">{currentVenue.capacity.banquet}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                      <div className="text-[10px] uppercase font-bold text-stone-500">Theater</div>
                      <div className="text-xs sm:text-sm font-bold text-stone-900 mt-0.5">{currentVenue.capacity.theater}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                      <div className="text-[10px] uppercase font-bold text-stone-500">Cocktail</div>
                      <div className="text-xs sm:text-sm font-bold text-stone-900 mt-0.5">{currentVenue.capacity.cocktail}</div>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mt-6 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">
                    Venue Amenities Included:
                  </div>
                  {currentVenue.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs sm:text-sm text-stone-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inquire CTA */}
              <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-500">
                  ✨ Custom event brochures & wedding packages available
                </div>
                <button
                  type="button"
                  onClick={handleInquireEvent}
                  className="w-full sm:w-auto px-7 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Request Event Proposal</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default EventsWeddingsSection;
