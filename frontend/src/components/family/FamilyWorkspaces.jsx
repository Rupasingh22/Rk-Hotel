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
  Clock,
  Zap
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyWorkspaces20 } from './familyImagesData';

const workspacePerks = [
  {
    icon: <Wifi className="w-5 h-5 text-emerald-400" />,
    title: '1 Gbps Ultra-Speed Fiber WiFi',
    desc: 'Uncompromising enterprise connectivity covering executive pods, terraces, and garden cabanas.'
  },
  {
    icon: <Headphones className="w-5 h-5 text-emerald-400" />,
    title: 'Soundproof Framery Video Pods',
    desc: 'Acoustically isolated private phone booths for confidential Zoom client calls and presentations.'
  },
  {
    icon: <Monitor className="w-5 h-5 text-emerald-400" />,
    title: 'Dual 4K USB-C Displays',
    desc: 'Plug-and-play single-cable docking stations with 32" Dell UltraSharp monitors & Herman Miller seating.'
  },
  {
    icon: <Coffee className="w-5 h-5 text-emerald-400" />,
    title: 'Unlimited Barista Flat Whites',
    desc: 'Complimentary specialty coffee, cold brew, and quiet wireless printing stations.'
  }
];

const workspacePackages = [
  {
    id: 'parent-focus-lounge',
    title: 'Executive Parent Focus Lounge',
    tag: 'Next Door to Kids Adventure Club',
    desc: 'Designed specifically for working parents who need to take a call or finish project milestones while their children are in the supervised Kids Club. Visual one-way glass allows you to check on your kids without breaking their play immersion.',
    inclusions: [
      'Reserved private hot-desk with ocean garden views',
      'Dual 32" 4K USB-C display dock + ergonomic chair',
      'Unlimited barista espresso & quiet call booth access',
      'Direct priority notification if your child needs you at Kids Club'
    ]
  },
  {
    id: 'in-villa-office',
    title: 'In-Villa Executive Workstation Setup',
    tag: 'Delivered Directly to Your Suite',
    desc: 'Need to work from your private suite or villa terrace while kids nap? Our IT concierge delivers a dual-monitor docking workstation, high-speed mesh router, and wireless peripherals directly to your room in 15 minutes.',
    inclusions: [
      'In-suite delivery of 32" 4K monitor + mechanical keyboard',
      'Private dedicated 500 Mbps high-security guest VLAN',
      'Housekeeping tailored to your Zoom conference schedule',
      'Butler-delivered iced matcha & afternoon pastry platter'
    ]
  }
];

const FamilyWorkspaces = ({ onOpenBookingModal }) => {
  const [activePkg, setActivePkg] = useState(workspacePackages[0]);

  const handleBookWorkspace = (pkg) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Parent Workspace: ${pkg.title}`,
        category: 'family',
        specialRequests: `Reserved Parent Workspace: ${pkg.title}`
      });
    }
  };

  return (
    <section id="family-workspaces" className="py-20 lg:py-28 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-10 w-[550px] h-[550px] bg-emerald-500/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-teal-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Laptop className="w-3.5 h-3.5 text-emerald-400" />
            <span>Parent Executive Workspaces & Remote Nomad Lounges</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Work in Peace While Kids Play in Paradise
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Need to jump on a confidential client call or clear emails? Enjoy whisper-quiet, high-speed workstations located steps from the supervised Kids Club so you can swiftly return to holiday fun.
          </p>
        </div>

        {/* Big Showcase Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 20-Photo Auto Slideshow */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20 min-h-[420px] lg:min-h-[500px]">
            <FamilyImageSlideshow
              images={familyWorkspaces20}
              interval={1900}
              alt="Parent Co-Working Space and Focus Pods"
              showBadge={true}
              badgeText="⚡ 1 Gbps Fiber WiFi 6"
              showCounter={true}
              showDots={true}
              overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
              aspectRatioClass="h-full w-full"
            />
            <div className="absolute bottom-6 left-6 right-6 z-30 pointer-events-none flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>24/7 Keycard Access for Hotel Guests</span>
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs text-white flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Encrypted Enterprise Security</span>
              </span>
            </div>
          </div>

          {/* Details & Packages */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {workspacePerks.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-stone-950/70 border border-stone-800">
                  <div className="flex items-center gap-2">
                    {p.icon}
                    <h4 className="text-xs font-semibold text-white">{p.title}</h4>
                  </div>
                  <p className="mt-1 text-[11px] text-stone-400 leading-normal">{p.desc}</p>
                </div>
              ))}
            </div>

            {/* Package Cards */}
            <div className="space-y-3 pt-2">
              {workspacePackages.map((pkg) => {
                const isSelected = activePkg.id === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setActivePkg(pkg)}
                    className={`p-4 sm:p-5 rounded-2xl transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-stone-950/90 border-emerald-400/60 shadow-lg shadow-emerald-500/10'
                        : 'bg-stone-950/40 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-emerald-400">{pkg.tag}</span>
                      <span className="text-[11px] text-stone-400">Complimentary for Guests</span>
                    </div>

                    <h4 className="mt-1 text-base font-serif font-bold text-white">{pkg.title}</h4>
                    <p className="text-xs text-stone-300 mt-1 leading-relaxed">{pkg.desc}</p>

                    {isSelected && (
                      <div className="mt-3 pt-3 border-t border-stone-800 space-y-2">
                        <div className="space-y-1">
                          {pkg.inclusions.map((inc, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-stone-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>{inc}</span>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookWorkspace(pkg);
                          }}
                          className="mt-3 w-full py-2 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Reserve Parent Focus Pod</span>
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

export default FamilyWorkspaces;
