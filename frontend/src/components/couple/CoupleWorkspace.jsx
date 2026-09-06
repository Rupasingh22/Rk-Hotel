import React, { useState } from 'react';
import {
  Laptop,
  Wifi,
  Monitor,
  Headphones,
  Coffee,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Clock
} from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { couplesWorkspace20 } from './coupleImagesData';

const workspaceFeatures = [
  {
    icon: <Wifi className="w-5 h-5 text-rose-400" />,
    title: '1 Gbps Symmetric Fiber WiFi 6',
    desc: 'Redundant high-speed connectivity across the entire resort, private pools, and beachfront cabanas.'
  },
  {
    icon: <Monitor className="w-5 h-5 text-rose-400" />,
    title: 'Dual 4K UltraSharp Displays',
    desc: 'Hot-desk workstations with 32" 4K USB-C docking monitors, keyboards, and Herman Miller ergonomic chairs.'
  },
  {
    icon: <Headphones className="w-5 h-5 text-rose-400" />,
    title: 'Soundproof Duo Call Pods',
    desc: 'Acoustically isolated Framery booths for video conferences, client calls, and podcast recording.'
  },
  {
    icon: <Coffee className="w-5 h-5 text-rose-400" />,
    title: 'Unlimited Barista Coffee & Teas',
    desc: 'Complimentary flat whites, matcha lattes, cold brew, and herbal teas served directly to your desk.'
  }
];

const workcationPackages = [
  {
    id: 'digital-duo',
    name: 'Workcation Duo Sanctuary',
    tag: 'Balance Focus & Romance',
    desc: 'Designed for couples working remotely while traveling. Includes reserved double hot-desks, dual 4K monitors, unlimited artisan coffee, and private meeting room credits.',
    perks: [
      'Reserved side-by-side desk pods with ocean views',
      'Dual 4K 32" USB-C display docks & ergonomic chairs',
      '2 hours daily private conference room or sound booth',
      'Complimentary evening sunset cocktail at Cabana Bar'
    ]
  },
  {
    id: 'in-suite-studio',
    name: 'In-Suite Executive Work Pod',
    tag: 'Maximum In-Room Privacy',
    desc: 'Work directly from your suite without distraction. We deliver a complete remote setup including dual displays, wireless peripherals, and high-speed mesh router to your private balcony.',
    perks: [
      'Delivered to your room: 4K monitor + mechanical keyboard',
      'Dedicated private in-suite 500 Mbps secure VLAN',
      'Quiet-hour housekeeping tailored to your Zoom schedule',
      'Butler-delivered afternoon iced coffee & pastries'
    ]
  }
];

const CoupleWorkspace = ({ onOpenBookingModal }) => {
  const [activePkg, setActivePkg] = useState(workcationPackages[0]);

  const handleBookWorkspace = (pkg) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Workcation: ${pkg.name}`,
        category: 'couple',
        specialRequests: `Requested Workcation Package: ${pkg.name}`
      });
    }
  };

  return (
    <section id="couple-workspaces" className="py-20 lg:py-28 bg-stone-950 text-stone-100 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-rose-500/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-amber-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Laptop className="w-3.5 h-3.5" />
            <span>Co-Working & Executive Workstations</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Work Together, Relax Together
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Need to take a client call, manage a project, or finish remote tasks? Enjoy whisper-quiet, high-speed workstations with ocean horizons so you can quickly get back to romance.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-rose-500/20 min-h-[420px] lg:min-h-[500px]">
            <CoupleImageSlideshow
              images={couplesWorkspace20}
              interval={1900}
              alt="Couples Executive Co-Working Space"
              showBadge={true}
              badgeText="⚡ 1 Gbps Fiber WiFi 6"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-rose-400" />
                <span>24/7 Keycard Access</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Backup Power & Silent AC</span>
              </span>
            </div>
          </div>

          {/* Features & Packages */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {workspaceFeatures.map((f, i) => (
                <div key={i} className="p-4 rounded-xl bg-stone-900/70 border border-stone-800">
                  <div className="flex items-center gap-2">
                    {f.icon}
                    <h4 className="text-xs font-semibold text-white">{f.title}</h4>
                  </div>
                  <p className="mt-1 text-[11px] text-stone-400 leading-normal">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* Workcation Package Cards */}
            <div className="space-y-3 pt-2">
              {workcationPackages.map((pkg) => {
                const isSelected = activePkg.id === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setActivePkg(pkg)}
                    className={`p-5 rounded-2xl transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-stone-900/90 border-rose-400/60 shadow-lg shadow-rose-500/10'
                        : 'bg-stone-900/40 border-stone-800 hover:border-stone-700 hover:bg-stone-900/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-rose-400">{pkg.tag}</span>
                      <span className="text-[11px] text-stone-400">Included for Hotel Guests</span>
                    </div>
                    <h4 className="mt-1.5 text-base font-serif font-bold text-white">{pkg.name}</h4>
                    <p className="text-xs text-stone-300 mt-1 leading-relaxed">{pkg.desc}</p>

                    {isSelected && (
                      <div className="mt-3 pt-3 border-t border-stone-800 space-y-2">
                        <div className="space-y-1">
                          {pkg.perks.map((perk, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-stone-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookWorkspace(pkg);
                          }}
                          className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Reserve Work Pod</span>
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
      </div>
    </section>
  );
};

export default CoupleWorkspace;
