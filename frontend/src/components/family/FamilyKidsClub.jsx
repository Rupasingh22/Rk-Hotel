import React, { useState } from 'react';
import {
  Baby,
  Sparkles,
  ShieldCheck,
  Heart,
  Palette,
  Compass,
  CheckCircle2,
  ArrowRight,
  Clock,
  Smile
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyKidsClub20 } from './familyImagesData';

const clubsData = [
  {
    id: 'mini-explorers',
    title: 'Mini Explorers Club',
    ageRange: 'Ages 2 – 5 Years',
    tag: '🧸 Gentle Sensory Care',
    ratio: '1:3 Educator Ratio',
    desc: 'Soft padded sensory play zones, wooden train tables, musical circle times, daily puppet shows, and peaceful darkened nap rooms. Managed by qualified early childhood specialists.',
    activities: [
      'Interactive puppet theater & storybook hours',
      'Tactile organic sensory dough & water play tables',
      'Gentle nature walks & butterfly garden visits',
      'Quiet-time darkened sleep pods with white noise machines'
    ]
  },
  {
    id: 'junior-rangers',
    title: 'Junior Rangers Adventure Squad',
    ageRange: 'Ages 6 – 12 Years',
    tag: '🚀 Action & Discovery',
    ratio: '1:6 Educator Ratio',
    desc: 'Action-packed experiential learning combining marine biology reef workshops, junior chef pizza making, LEGO robotics, scavenger treasure hunts, and indoor bouldering walls.',
    activities: [
      'Interactive marine reef discovery & turtle feeding',
      'Junior MasterChef pastry & pizza baking classes',
      'Resort-wide pirate treasure hunt with GPS clues',
      'Indoor climbing wall & outdoor obstacle course'
    ]
  },
  {
    id: 'evening-babysitting',
    title: 'In-Suite Certified Evening Babysitting',
    ageRange: 'All Ages (Infants to Teens)',
    tag: '🌙 Parents Night Off',
    ratio: '1:1 Private Sitter',
    desc: 'Parents deserve romantic candlelit dinners and spa evenings! Our background-checked, pediatric first-aid certified babysitters supervise bedtime routines, crafts, and bedtime reading in your suite.',
    activities: [
      '100% background-checked & certified pediatric first-aid',
      'In-suite quiet crafts, bedtime storytelling & milk prep',
      'Live SMS / WhatsApp updates sent directly to parents',
      'Flexible booking: available 24/7 with 2 hours advance notice'
    ]
  }
];

const FamilyKidsClub = ({ onOpenBookingModal }) => {
  const [activeClub, setActiveClub] = useState(clubsData[0]);

  const handleBookClub = (club) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Kids Club Service: ${club.title}`,
        category: 'family',
        specialRequests: `Requested Childcare Service: ${club.title} (${club.ageRange})`
      });
    }
  };

  return (
    <section id="family-kidsclub" className="py-20 lg:py-28 bg-white text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest">
            <Baby className="w-3.5 h-3.5 text-emerald-600" />
            <span>Kids Adventure Club & Certified Childcare</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Endless Excitement for Kids, Total Freedom for Parents
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Our accredited educators and youth leaders create inspiring worlds of discovery, giving children lifelong holiday friends while parents enjoy well-earned tranquil relaxation.
          </p>
        </div>

        {/* Big Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-xl border border-stone-200 min-h-[380px] lg:min-h-[480px] bg-stone-100">
            <FamilyImageSlideshow
              images={familyKidsClub20}
              interval={1900}
              alt="Kids Adventure Club and Childcare"
              showBadge={true}
              badgeText="🎈 Fully Supervised & Secure"
              showCounter={true}
              showDots={true}
              aspectRatioClass="h-full w-full min-h-[380px] lg:min-h-[480px]"
            />
            <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
              <div className="bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Open Daily: 9:00 AM – 9:00 PM</span>
              </div>
            </div>
          </div>

          {/* Club Tabs & Feature List */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              {clubsData.map((club) => {
                const isSelected = activeClub.id === club.id;
                return (
                  <div
                    key={club.id}
                    onClick={() => setActiveClub(club)}
                    className={`p-4 sm:p-5 rounded-2xl transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-emerald-50/60 border-emerald-500 shadow-md'
                        : 'bg-stone-50 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-700">{club.tag}</span>
                      <span className="text-[11px] font-semibold text-stone-500">{club.ratio}</span>
                    </div>

                    <h4 className="mt-1 text-base font-serif font-bold text-stone-900">{club.title}</h4>
                    <span className="text-xs font-medium text-stone-500 block">{club.ageRange}</span>

                    {isSelected && (
                      <div className="mt-3 pt-3 border-t border-emerald-200 space-y-2">
                        <p className="text-xs text-stone-600 leading-relaxed">{club.desc}</p>
                        <div className="space-y-1.5 pt-1">
                          {club.activities.map((act, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{act}</span>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookClub(club);
                          }}
                          className="mt-3 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Enroll / Reserve Childcare Service</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-100/50 border border-emerald-200 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
              <p className="text-xs text-emerald-900">
                <strong>Child Safety Certified:</strong> Biometric check-in/check-out wristbands prevent unauthorized exits. All educators hold certified police clearances.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyKidsClub;
