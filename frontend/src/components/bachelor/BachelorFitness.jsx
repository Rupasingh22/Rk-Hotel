import React, { useState } from 'react';
import {
  Dumbbell,
  Flame,
  Waves,
  Heart,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import { fitnessGallery20 } from './bachelorImagesData';

const fitnessPillars = [
  {
    title: '24/7 Technogym Olympic Power Zone',
    desc: 'Eleiko Olympic barbells, calibrated bumper plates, 3 power squat racks, dedicated deadlift platforms, and dumbbells up to 50kg (110 lbs).',
    icon: Dumbbell,
    tag: 'Heavy Strength'
  },
  {
    title: 'Sub-Zero 4°C Cold Plunge Ice Bath',
    desc: 'Rapidly flush lactic acid, spike dopamine, and reduce post-workout inflammation in our continuous filtered 4-degree ice baths.',
    icon: Waves,
    tag: 'Cold Shock Recovery'
  },
  {
    title: 'Finnish Cedar Dry Heat Sauna (90°C)',
    desc: 'Custom Nordic cedarwood sauna room with volcanic hot stones and organic wild eucalyptus aromatherapy infusions.',
    icon: Flame,
    tag: 'Heat Detox'
  },
  {
    title: 'Hyperice & Theragun Percussive Bar',
    desc: 'Self-service recovery bar with Theragun PRO massage guns, Normatec compression boots, and vibrating foam rollers.',
    icon: Activity,
    tag: 'Myofascial Release'
  }
];

const workoutPrograms = [
  {
    id: 'push-pull',
    name: 'Heavy Hypertrophy & Power (60 Mins)',
    focus: 'Chest, Shoulders, Back & Deadlifts',
    trainer: 'Head Trainer Coach Marcus',
    intensity: 'High Intensity'
  },
  {
    id: 'hiit-burn',
    name: 'Coastal HIIT & Sandbag Conditioning (45 Mins)',
    focus: 'Assault Bikes, Kettlebells & Battle Ropes',
    trainer: 'Coach Alex (Ex-Commando)',
    intensity: 'Extreme Cardio'
  },
  {
    id: 'mobility',
    name: 'Warrior Mobility & Cold Plunge Protocol (45 Mins)',
    focus: 'Joint Decompression, Sauna & 4°C Plunge',
    trainer: 'Coach Marcus & Recovery Healer',
    intensity: 'Recovery & Restore'
  }
];

const BachelorFitness = ({ onOpenBookingModal }) => {
  const [selectedProgram, setSelectedProgram] = useState(workoutPrograms[0]);

  return (
    <section id="fitness" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Iron Temple & Recovery Club</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            High-Performance Fitness & Cold Plunge
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Never break your workout routine. Train with Olympic-grade equipment at any hour, followed by sub-zero ice baths and infrared cedar saunas.
          </p>
        </div>

        {/* 20-Photo Fitness Showcase Card */}
        <div className="mt-12 bg-stone-850 border border-stone-700 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-6 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <BachelorImageSlideshow
                images={fitnessGallery20}
                interval={1500}
                alt="Iron Temple Gym & Cold Plunge Facility"
                showBadge={true}
                badgeText="⚡ 24/7 Power Zone"
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />

              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Waves className="w-3.5 h-3.5 text-blue-400" />
                  <span>4°C Ice Bath Plunge</span>
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-amber-400">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span>90°C Cedar Sauna</span>
                </div>
              </div>
            </div>

            {/* Right Workout Specs */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Strength & Hypertrophy</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  Eleiko Olympic Racks & Technogym Power Stations
                </h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  Complete heavy strength facility with Olympic bumper plates, calibrated steel dumbbells, battle ropes, assault bikes, and contrast therapy plunge tubs.
                </p>

                <div className="mt-5 space-y-2 text-xs text-stone-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Eleiko Olympic competition bars & rubber bumper plates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Continuous filtered 4°C cold plunge ice tubs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Theragun Pro percussive massage & Normatec boots</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  ⚡ 24/7 keycard access for all guests
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenBookingModal) {
                      onOpenBookingModal({
                        roomTitle: 'Personal Trainer & Cold Plunge Session',
                        ratePerNight: 0,
                        badge: 'Fitness Access'
                      });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Book Trainer Session</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 4 Core Gym Pillars */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fitnessPillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-stone-850 border border-stone-750/80 hover:border-amber-500/60 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-300 bg-black/40 px-2 py-0.5 rounded-md border border-white/10">
                      {p.tag}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-stone-300 mt-2 leading-relaxed font-light">
                    {p.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-750 flex items-center justify-between text-xs text-stone-400">
                  <span>24/7 Free Guest Access</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Personal Trainer & Program Booking Strip */}
        <div className="mt-14 bg-stone-850 rounded-3xl p-6 sm:p-8 border border-stone-750">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h4 className="font-serif text-xl font-bold text-white">
                Daily Master Coach Workouts & Recovery Routines
              </h4>
              <p className="text-xs text-stone-400 mt-0.5">Complimentary group sessions or 1-on-1 private coaching.</p>
            </div>
            <span className="text-xs text-amber-400 font-semibold bg-stone-800 px-3 py-1 rounded-full border border-stone-700">
              ⚡ Certified Master Trainers
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {workoutPrograms.map((prog) => (
              <div
                key={prog.id}
                className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-amber-400 font-bold uppercase tracking-wider">
                    <span>{prog.intensity}</span>
                    <span className="text-stone-400">{prog.trainer}</span>
                  </div>
                  <h5 className="font-serif text-base font-bold text-white mt-2">{prog.name}</h5>
                  <p className="text-xs text-stone-300 mt-1">{prog.focus}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-stone-750">
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenBookingModal) {
                        onOpenBookingModal({
                          roomTitle: `Fitness Session: ${prog.name}`,
                          ratePerNight: 0,
                          badge: 'Gym Master Session'
                        });
                      }
                    }}
                    className="w-full py-2.5 rounded-xl bg-stone-750 hover:bg-amber-600 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Join Session</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default BachelorFitness;

