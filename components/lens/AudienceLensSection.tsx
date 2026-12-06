'use client';

/**
 * @file components/lens/AudienceLensSection.tsx
 * @description Context-aware hero and stakeholder lens switcher for the reimagined InteractUp platform.
 * Allows Students, Colleges, Brands & Partners, and Communities to experience a tailored
 * value proposition, live KPI telemetry strip, and prioritized CTAs inside one unified page.
 */

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { AUDIENCE_LENSES, AudienceId } from '@/data/interactupData';

// ============================================================================
// PROPS & CONFIGURATION
// ============================================================================

interface AudienceLensSectionProps {
  /** Currently selected stakeholder lens ('students' | 'colleges' | 'brands' | 'communities') */
  activeAudience: AudienceId;
  /** Callback triggered when the user clicks or keyboard-navigates to another audience lens */
  onSelectAudience: (audience: AudienceId) => void;
}

/**
 * Ordered list of stakeholder lenses and their corresponding Lucide icons.
 */
const AUDIENCE_ORDER: {
  id: AudienceId;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'students', icon: GraduationCap },
  { id: 'colleges', icon: Building2 },
  { id: 'brands', icon: Briefcase },
  { id: 'communities', icon: Globe2 },
];

/**
 * Contextual announcement spotlight tailored to each stakeholder audience.
 */
const AUDIENCE_SPOTLIGHTS: Record<AudienceId, { badge: string; text: string }> = {
  students: {
    badge: 'LIVE COHORT SPOTLIGHT',
    text: 'Conquer stage fear in Mrs. Shweta Shukla’s 4-seat fluency cohorts & weekly impromptu battles — 100% free.',
  },
  colleges: {
    badge: 'INSTITUTIONAL TRACK',
    text: 'Now onboarding campus chapters & student delegations for the University Immersion Program — New Delhi Edition.',
  },
  brands: {
    badge: 'ENTERPRISE COLLABORATION',
    text: 'Join leaders from Bain & Company, Paytm, and Volvo India in mentoring and recruiting top Gen-Z communicators.',
  },
  communities: {
    badge: 'GLOBAL & STARTUP BRIDGE',
    text: 'Active cross-border youth delegations from India, Saudi Arabia & Egypt + weekly Startup Launchpad MVP demos.',
  },
};

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

export default function AudienceLensSection({
  activeAudience,
  onSelectAudience,
}: AudienceLensSectionProps) {
  const currentLens = AUDIENCE_LENSES[activeAudience];
  const spotlight = AUDIENCE_SPOTLIGHTS[activeAudience];

  /**
   * Smoothly scrolls to any downstream interactive module by its HTML element ID.
   */
  const scrollToSection = (targetId: string) => {
    try {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } catch (error) {
      console.error('Failed to scroll to target section:', error);
    }
  };

  /**
   * Enables Left/Right arrow key navigation across the stakeholder lens tablist
   * for accessible PC keyboard usability.
   */
  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = AUDIENCE_ORDER.findIndex((item) => item.id === activeAudience);
    if (currentIndex === -1) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % AUDIENCE_ORDER.length;
      onSelectAudience(AUDIENCE_ORDER[nextIndex].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + AUDIENCE_ORDER.length) % AUDIENCE_ORDER.length;
      onSelectAudience(AUDIENCE_ORDER[prevIndex].id);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090B] pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Subtle architectural grid & warm ambient top radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(245,158,11,0.14),transparent)]"
      />
      <div
        aria-hidden="true"
        style={{ backgroundSize: '64px 64px' }}
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ------------------------------------------------------------------
            1. TOP STAKEHOLDER AUDIENCE LENS SWITCHER
           ------------------------------------------------------------------ */}
        <div className="mb-10 flex flex-col items-center">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wider text-zinc-400 uppercase">
            <Compass className="h-3.5 w-3.5 text-amber-400" />
            <span>Select Your Ecosystem Lens</span>
          </div>

          <div
            role="tablist"
            aria-label="InteractUp Stakeholder Audience Lenses"
            onKeyDown={handleTabKeyDown}
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/90 p-1.5 shadow-2xl backdrop-blur-md"
          >
            {AUDIENCE_ORDER.map(({ id, icon: Icon }) => {
              const lens = AUDIENCE_LENSES[id];
              const isActive = activeAudience === id;

              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onSelectAudience(id)}
                  className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isActive ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeAudienceLensPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.35)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-4 w-4 ${
                      isActive ? 'text-zinc-950' : 'text-amber-400'
                    }`}
                  />
                  <span className="relative z-10 hidden sm:inline">{lens.label}</span>
                  <span className="relative z-10 sm:hidden">{lens.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ------------------------------------------------------------------
            2. ADAPTIVE HERO HEADLINE, SUBHEADLINE & CTAs
           ------------------------------------------------------------------ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeAudience}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="mx-auto max-w-4xl text-center"
          >
            {/* Eyebrow Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-amber-300 uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {currentLens.eyebrow}
            </div>

            {/* Adaptive Editorial Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.08]">
              {currentLens.headline}{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400 bg-clip-text text-transparent">
                {currentLens.accentWord}
              </span>
            </h1>

            {/* Adaptive Subheadline */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {currentLens.subheadline}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToSection(currentLens.primaryCta.targetId)}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all hover:bg-amber-300 sm:w-auto"
              >
                <span>{currentLens.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection(currentLens.secondaryCta.targetId)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:w-auto"
              >
                <span>{currentLens.secondaryCta.label}</span>
              </button>
            </div>

            {/* Contextual Spotlight Banner */}
            <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-4 py-3 text-left sm:flex-row sm:gap-3">
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                <Sparkles className="h-3 w-3" />
                {spotlight.badge}
              </span>
              <p className="text-center text-xs leading-relaxed text-zinc-300 sm:text-left sm:text-sm">
                {spotlight.text}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ------------------------------------------------------------------
            3. LIVE 4-METRIC IMPACT TELEMETRY STRIP
           ------------------------------------------------------------------ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`metrics-${activeAudience}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {currentLens.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-zinc-900/65 p-5 backdrop-blur-sm transition-colors hover:border-amber-400/30"
              >
                <div className="text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-amber-300">{metric.label}</div>
                <div className="mt-1 text-xs text-zinc-400">{metric.detail}</div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ------------------------------------------------------------------
            4. THREE CORE STAKEHOLDER VALUE PILLARS
           ------------------------------------------------------------------ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`pillars-${activeAudience}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, delay: 0.08 }}
            className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3"
          >
            {currentLens.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 transition-all hover:border-white/20"
              >
                <div>
                  <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-emerald-400 uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{pillar.tag}</span>
                  </div>
                  <h2 className="text-lg font-bold text-white">{pillar.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}