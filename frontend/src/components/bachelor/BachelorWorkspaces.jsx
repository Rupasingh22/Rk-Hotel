import React, { useState } from 'react';
import {
  Wifi,
  Laptop,
  Mic,
  Video,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  Coffee,
  ShieldCheck
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import { workspaceGallery20 } from './bachelorImagesData';

const workspaceFeatures = [
  {
    title: '1 Gbps Ultra-Low Latency Fiber & Starlink Backup',
    desc: 'Dedicated symmetrical fiber connection with failover satellite backup. Sub-5ms ping, zero throttling, enterprise VPN ready.',
    icon: Wifi,
    stat: '1,000 Mbps Down / Up'
  },
  {
    title: 'Creator & Podcast Studio (Soundproofed)',
    desc: 'Acoustically treated studio equipped with Shure SM7B mics, Rodecaster Pro II mixing console, 4K Elgato webcams, and RGB key lights.',
    icon: Mic,
    stat: 'Pro Audio & 4K Setup'
  },
  {
    title: 'Ergonomic Herman Miller Workstations',
    desc: 'Motorized dual-motor standing desks with Herman Miller Aeron chairs and 34-inch ultra-wide 4K curved displays.',
    icon: Laptop,
    stat: 'Full Ergonomic Setup'
  },
  {
    title: '24/7 Private Call & Focus Pods',
    desc: 'Soundproof privacy booths for confidential investor calls, client pitches, and uninterrupted deep coding sprints.',
    icon: Video,
    stat: '100% Acoustic Isolation'
  }
];

const BachelorWorkspaces = ({ onOpenBookingModal }) => {
  return (
    <section id="workspaces" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Laptop className="w-3.5 h-3.5" />
            <span>Digital Nomad & Creator Hub</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            High-Performance Workspaces & Creator Studios
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Close funding rounds, stream high-refresh gaming, or produce your podcast without leaving the resort. Unmatched gigabit speeds with zero latency.
          </p>
        </div>

        {/* Live Network Telemetry Strip */}
        <div className="mt-12 max-w-4xl mx-auto p-4 rounded-3xl bg-stone-850 border border-stone-750 flex flex-wrap items-center justify-around gap-4 text-center shadow-xl">
          <div>
            <div className="text-[11px] text-stone-400 uppercase font-bold">Network Speed</div>
            <div className="text-xl sm:text-2xl font-bold text-amber-400">985 Mbps</div>
          </div>
          <div className="border-l border-stone-750 pl-4">
            <div className="text-[11px] text-stone-400 uppercase font-bold">Ping Latency</div>
            <div className="text-xl sm:text-2xl font-bold text-emerald-400">3 ms</div>
          </div>
          <div className="border-l border-stone-750 pl-4">
            <div className="text-[11px] text-stone-400 uppercase font-bold">Backup System</div>
            <div className="text-xl sm:text-2xl font-bold text-amber-400">Starlink Pro Active</div>
          </div>
          <div className="border-l border-stone-750 pl-4">
            <div className="text-[11px] text-stone-400 uppercase font-bold">Access Hours</div>
            <div className="text-xl sm:text-2xl font-bold text-white">24 / 7 / 365</div>
          </div>
        </div>

        {/* 20-Photo Workspace Visual Showcase Card */}
        <div className="mt-10 bg-stone-850 border border-stone-700 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-6 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <BachelorImageSlideshow
                images={workspaceGallery20}
                interval={1500}
                alt="High Performance Workstations & Creator Studio"
                showBadge={true}
                badgeText="⚡ 1 Gbps Nomad Hub"
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />

              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5 text-amber-400" />
                  <span>Symmetrical Fiber</span>
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Sub-5ms Latency</span>
                </div>
              </div>
            </div>

            {/* Right Features Breakdown */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Ergonomic Tech Spec</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  Executive Workstations & Acoustic Stream Pods
                </h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  Engineered specifically for remote founders, software engineers, creators, and day traders who need uncompromising reliability and ergonomic comfort.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-stone-800 border border-stone-700">
                    <div className="text-xs font-bold text-amber-400">Herman Miller</div>
                    <div className="text-[11px] text-stone-300 mt-0.5">Aeron ergonomic posture seating</div>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-800 border border-stone-700">
                    <div className="text-xs font-bold text-amber-400">Dual 4K Displays</div>
                    <div className="text-[11px] text-stone-300 mt-0.5">USB-C single-cable dock charging</div>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-800 border border-stone-700">
                    <div className="text-xs font-bold text-amber-400">Shure SM7B</div>
                    <div className="text-[11px] text-stone-300 mt-0.5">Pro studio broadcast audio rigs</div>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-800 border border-stone-700">
                    <div className="text-xs font-bold text-amber-400">Soundproof Pods</div>
                    <div className="text-[11px] text-stone-300 mt-0.5">Acoustic isolation phone booths</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  ⚡ Unlimited 24/7 access for all guests
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenBookingModal) {
                      onOpenBookingModal({
                        roomTitle: 'Dedicated High-Speed Workstation Session',
                        ratePerNight: 0,
                        badge: 'Workspace Access'
                      });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Reserve Station / Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Workspace Features Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workspaceFeatures.map((feat, idx) => {
            const Icon = feat.icon;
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
                      {feat.stat}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-stone-300 mt-2 leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-750 flex items-center justify-between text-xs text-stone-400">
                  <span>Included for Bachelor Guests</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Podcast Studio Booking Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-stone-850 via-stone-800 to-stone-850 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-lg shadow-amber-600/30">
              <Mic className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-serif text-xl font-bold text-white">Need the Soundproof Podcast & Stream Studio?</h4>
              <p className="text-xs text-stone-300 mt-0.5">Complimentary 2-hour daily recording session for in-house creators and podcasters.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (onOpenBookingModal) {
                onOpenBookingModal({
                  roomTitle: 'Podcast & Creator Studio Session',
                  ratePerNight: 0,
                  badge: 'Workspace Reservation'
                });
              }
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Book Creator Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default BachelorWorkspaces;

