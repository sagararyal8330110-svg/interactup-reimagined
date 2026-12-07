'use client';

/**
 * @file app/page.tsx
 * @description Master entry page assembling the complete reimagined InteractUp digital ecosystem:
 * - Sticky Glassmorphic Navigation Bar with active Audience Lens badge & Delegate Pass counter
 * - Dynamic 4-Audience Lens Switcher & Adaptive Hero
 * - Interactive Three.js 3D Youth & Campus Network
 * - Zero-Permission 4-Week Leadership & Opportunity Pathway Explorer
 * - Filterable Competitions, Summits & Initiatives Hub with In-App Registration Drawer
 * - College & Brand Partnership Simulator with ROI & Proposal Brief Generator
 * - Gamified Streak Ladder, LinkedIn Builder, Circle Matchmaker & Core Committee Studio
 * - Institutional Footer with direct audience lens jumps & official community channels
 */

import React, { useCallback, useState } from 'react';
import { ArrowUpRight, Compass, Globe2, Sparkles, Ticket } from 'lucide-react';
import {
  AUDIENCE_LENSES,
  AudienceId,
  NetworkHubNode,
  OFFICIAL_LINKS,
} from '@/data/interactupData';
import AudienceLensSection from '@/components/lens/AudienceLensSection';
import CampusNetworkScene from '@/components/three/CampusNetworkScene';
import PathwayExplorer from '@/components/modules/PathwayExplorer';
import SummitsHub, { DelegatePass } from '@/components/modules/SummitsHub';
import PartnershipSimulator from '@/components/modules/PartnershipSimulator';
import GrowthStudio from '@/components/modules/GrowthStudio';

const NAV_LINKS = [
  { label: '3D Network', href: '#campus-network' },
  { label: 'Pathways', href: '#pathway-explorer' },
  { label: 'Summits & Events', href: '#summits-hub' },
  { label: 'Partnerships', href: '#partnership-simulator' },
  { label: 'Streak & Governance', href: '#growth-studio' },
];

export default function InteractUpHomePage() {
  const [activeAudience, setActiveAudience] = useState<AudienceId>('students');
  const [selectedHubContext, setSelectedHubContext] = useState<NetworkHubNode | null>(null);
  const [delegatePassCount, setDelegatePassCount] = useState<number>(0);

  // When a user clicks "Join [City] Chapter Initiatives" on the 3D globe,
  // tag that city and smoothly scroll to the Summits & Initiatives Hub
  const handleExploreHubFromGlobe = useCallback((hub: NetworkHubNode) => {
    setSelectedHubContext(hub);
    const summitsEl = document.getElementById('summits-hub');
    if (summitsEl) {
      summitsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePassesUpdated = useCallback((passes: DelegatePass[]) => {
    setDelegatePassCount(passes.length);
  }, []);

  const switchLensAndScrollTop = (lensId: AudienceId) => {
    setActiveAudience(lensId);
    const homeEl = document.getElementById('home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white">
      {/* ====================================================================
          STICKY GLASSMORPHIC TOP NAVIGATION BAR
         ==================================================================== */}
      <header className="fixed top-0 right-0 left-0 z-40 border-b border-white/10 bg-[#09090B]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-emerald-400 font-black text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              IU
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-black tracking-wider text-white">
                INTERACT UP
              </span>
              <span className="hidden text-[10px] font-medium tracking-widest text-zinc-400 uppercase sm:block">
                Accelerating Potential
              </span>
            </div>
          </a>

          {/* Desktop Section Jump Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-zinc-300 transition-colors hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Status & Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Active Audience Lens Pill */}
            <a
              href="#home"
              title="Switch stakeholder audience lens"
              className="hidden items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-amber-400/40 hover:text-white md:inline-flex"
            >
              <Compass className="h-3.5 w-3.5 text-amber-400" />
              <span>Lens:</span>
              <strong className="text-amber-300">
                {AUDIENCE_LENSES[activeAudience].shortLabel}
              </strong>
            </a>

            {/* Delegate Pass Counter Jump Button */}
            <a
              href="#summits-hub"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/90 px-3 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-400/40"
            >
              <Ticket className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Passes</span>
              <span className="rounded-full bg-emerald-400/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                {delegatePassCount}
              </span>
            </a>

            {/* Official WhatsApp Community CTA */}
            <a
              href={OFFICIAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300"
            >
              <span>Join Community</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN INTERACTIVE ECOSYSTEM MODULES
         ==================================================================== */}
      <main>
        {/* 1. Dynamic 4-Audience Lens Switcher & Adaptive Hero */}
        <AudienceLensSection
          activeAudience={activeAudience}
          onSelectAudience={setActiveAudience}
        />

        {/* 2. Interactive Three.js 3D Youth & Campus Network */}
        <CampusNetworkScene onExploreHub={handleExploreHubFromGlobe} />

        {/* 3. Leadership & Opportunity Pathway Explorer */}
        <PathwayExplorer />

        {/* 4. Competitions, Summits & Initiatives Hub + Registration Drawer */}
        <SummitsHub
          selectedHubContext={selectedHubContext}
          onClearHubContext={() => setSelectedHubContext(null)}
          onPassesUpdated={handlePassesUpdated}
        />

        {/* 5. College & Brand Partnership Simulator */}
        <PartnershipSimulator />

        {/* 6. Certificate Streak Ladder, LinkedIn Builder, Circle Quiz & Core Committee */}
        <GrowthStudio />
      </main>

      {/* ====================================================================
          INSTITUTIONAL FOOTER
         ==================================================================== */}
      <footer className="bg-[#070709] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Mission */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-emerald-400 font-black text-zinc-950">
                  IU
                </span>
                <span className="text-base font-black tracking-wider text-white">INTERACT UP</span>
              </div>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
                A registered national-level youth NGO empowering 5,000+ students and young
                professionals across 45+ premier Indian campuses and international youth summit
                delegations through leadership, public speaking, entrepreneurship, and zero-ego
                fellowship.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs text-zinc-300">
                <Globe2 className="h-4 w-4 text-emerald-400" />
                <span>Pan-India Chapters • BRICS & International Youth Summit Network</span>
              </div>
            </div>

            {/* Column 2: Switch Audience Lens */}
            <div>
              <h4 className="text-xs font-bold tracking-wider text-white uppercase">
                Explore by Stakeholder Lens
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
                {(Object.keys(AUDIENCE_LENSES) as AudienceId[]).map((lensId) => (
                  <li key={lensId}>
                    <button
                      type="button"
                      onClick={() => switchLensAndScrollTop(lensId)}
                      className="transition-colors hover:text-amber-300"
                    >
                      {AUDIENCE_LENSES[lensId].label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Official Channels */}
            <div>
              <h4 className="text-xs font-bold tracking-wider text-white uppercase">
                Official Ecosystem Links
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
                <li>
                  <a
                    href={OFFICIAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-amber-300"
                  >
                    <span>Official WhatsApp Community</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.partnershipWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-amber-300"
                  >
                    <span>Partnerships & Sponsorship Desk</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.immersionPage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-amber-300"
                  >
                    <span>University Immersion (New Delhi)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.volunteeringWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-amber-300"
                  >
                    <span>Volunteer / Core Committee Inquiry</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
            <p>© 2026 InteractUp Community. Empowering the next generation of youth leaders.</p>
            <p className="inline-flex items-center gap-1.5 text-zinc-400">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Reimagined Digital Ecosystem • Built with Next.js, TypeScript & Three.js</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}