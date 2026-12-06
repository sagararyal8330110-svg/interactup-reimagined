'use client';

/**
 * @file components/modules/PathwayExplorer.tsx
 * @description Zero-permission interactive 4-Week Leadership & Opportunity Pathway Explorer.
 * Replaces hardware-gated microphone booths with an instant, PC-first personalized roadmap
 * generator across 4 core InteractUp tracks and 3 career stages, complete with stateful
 * milestone checkboxes (persisted in localStorage) and one-click clipboard export.
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Globe2,
  Mic,
  Rocket,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  CAREER_STAGES,
  CareerStageId,
  LEADERSHIP_PATHWAYS,
  PathwayTrackId,
} from '@/data/interactupData';

// ============================================================================
// CONSTANTS & TRACK ICON MAPPING
// ============================================================================

const TRACK_ORDER: {
  id: PathwayTrackId;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'speaking', icon: Mic },
  { id: 'casing', icon: Briefcase },
  { id: 'startup', icon: Rocket },
  { id: 'diplomacy', icon: Globe2 },
];

const STORAGE_KEY = 'interactup_pathway_progress_v1';

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

export default function PathwayExplorer() {
  const [selectedTrack, setSelectedTrack] = useState<PathwayTrackId>('speaking');
  const [selectedStage, setSelectedStage] = useState<CareerStageId>('undergrad');
  const [completedWeeks, setCompletedWeeks] = useState<Record<string, boolean>>({});
  const [copiedRoadmap, setCopiedRoadmap] = useState<boolean>(false);

  // Hydrate saved milestone progress from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        if (parsed && typeof parsed === 'object') {
          setCompletedWeeks(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to read pathway progress from localStorage:', error);
    }
  }, []);

  const currentTrack = LEADERSHIP_PATHWAYS[selectedTrack];
  const currentMilestones = currentTrack.roadmaps[selectedStage];
  const currentStageObj =
    CAREER_STAGES.find((stage) => stage.id === selectedStage) || CAREER_STAGES[0];

  // Toggle individual week completion and persist to localStorage
  const toggleWeekCompletion = (weekIndex: number) => {
    const key = `${selectedTrack}:${selectedStage}:${weekIndex}`;
    setCompletedWeeks((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to save pathway progress:', error);
      }
      return updated;
    });
  };

  // Compute progress percentage for active track + stage
  const completedCount = currentMilestones.filter(
    (_, idx) => Boolean(completedWeeks[`${selectedTrack}:${selectedStage}:${idx}`])
  ).length;
  const progressPercent = Math.round((completedCount / currentMilestones.length) * 100);

  // Format and copy personalized 4-week roadmap to clipboard
  const handleCopyRoadmap = async () => {
    const lines = [
      `INTERACTUP 4-WEEK LEADERSHIP ROADMAP`,
      `Track: ${currentTrack.title}`,
      `Stage: ${currentStageObj.label}`,
      `Mentor Focus: ${currentTrack.mentorHighlight}`,
      ``,
      ...currentMilestones.map(
        (m, idx) =>
          `${m.week} [${completedWeeks[`${selectedTrack}:${selectedStage}:${idx}`] ? 'DONE' : 'PLANNED'}]: ${m.title}\n` +
          `  • Program: ${m.interactupProgram}\n` +
          `  • Deliverable: ${m.deliverable}\n` +
          `  • Credential: ${m.streakBadge}`
      ),
      ``,
      `Explore more at www.interactup.in`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedRoadmap(true);
      window.setTimeout(() => setCopiedRoadmap(false), 2500);
    } catch (error) {
      console.error('Clipboard write failed:', error);
    }
  };

  const scrollToSummits = () => {
    const el = document.getElementById('summits-hub');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="pathway-explorer"
      className="relative border-b border-white/10 bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>Zero-Permission Growth Blueprint</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Leadership & Opportunity Pathway Explorer
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Choose your target skill track and current academic or career stage to generate an
              actionable 28-day InteractUp sprint—complete with real cohorts, deliverables, and
              Streak Ladder credentials.
            </p>
          </div>

          {/* Live Progress Pill */}
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-900/80 px-5 py-3.5">
            <div>
              <div className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                Sprint Readiness
              </div>
              <div className="mt-0.5 text-lg font-extrabold text-white tabular-nums">
                {completedCount} / {currentMilestones.length} Milestones ({progressPercent}%)
              </div>
            </div>
            <div className="h-2.5 w-24 overflow-hidden rounded-full bg-zinc-800">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Step 1 & Step 2 Configuration Controls */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT 5 COLUMNS: Track & Stage Selectors */}
          <div className="space-y-6 lg:col-span-5">
            {/* Step 1: Track Selector */}
            <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                  Step 01 • Select Skill Track
                </span>
                <span className="text-xs text-zinc-500">4 Tracks</span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {TRACK_ORDER.map(({ id, icon: Icon }) => {
                  const track = LEADERSHIP_PATHWAYS[id];
                  const isActive = selectedTrack === id;

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedTrack(id)}
                      className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                        isActive
                          ? 'border-amber-400/60 bg-amber-400/10 shadow-[0_0_24px_rgba(245,158,11,0.12)]'
                          : 'border-white/10 bg-zinc-950/70 hover:border-white/25 hover:bg-zinc-900'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isActive
                            ? 'bg-amber-400 text-zinc-950'
                            : 'bg-zinc-900 text-amber-400 border border-white/10'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{track.title}</div>
                        <div className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                          {track.tagline}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Career Stage Selector */}
            <div className="rounded-3xl border border-white/10 bg-zinc-900/70 p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
                  Step 02 • Select Current Stage
                </span>
                <UserCheck className="h-4 w-4 text-emerald-400" />
              </div>

              <div className="space-y-2.5">
                {CAREER_STAGES.map((stage) => {
                  const isActive = selectedStage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStage(stage.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        isActive
                          ? 'border-emerald-400/60 bg-emerald-400/10'
                          : 'border-white/10 bg-zinc-950/70 hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{stage.label}</div>
                        <div className="text-xs text-zinc-400">{stage.subtitle}</div>
                      </div>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          isActive
                            ? 'border-emerald-400 bg-emerald-400 text-zinc-950'
                            : 'border-zinc-600'
                        }`}
                      >
                        {isActive && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLUMNS: Generated 4-Week Interactive Roadmap */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/85 to-zinc-950 p-6 sm:p-8 lg:col-span-7">
            <div>
              {/* Roadmap Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{currentTrack.mentorHighlight}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-extrabold text-white">
                    {currentTrack.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Tailored for <span className="font-semibold text-zinc-200">{currentStageObj.label}</span> • Click any week to mark completed
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyRoadmap}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-amber-400/50 hover:bg-amber-400/10"
                >
                  {copiedRoadmap ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">Roadmap Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-amber-400" />
                      <span>Copy Roadmap</span>
                    </>
                  )}
                </button>
              </div>

              {/* 4-Week Milestone Timeline Cards */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedTrack}-${selectedStage}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6 space-y-3.5"
                >
                  {currentMilestones.map((milestone, index) => {
                    const isDone = Boolean(
                      completedWeeks[`${selectedTrack}:${selectedStage}:${index}`]
                    );

                    return (
                      <div
                        key={milestone.week}
                        onClick={() => toggleWeekCompletion(index)}
                        role="checkbox"
                        aria-checked={isDone}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleWeekCompletion(index);
                          }
                        }}
                        className={`group cursor-pointer rounded-2xl border p-4 transition-all sm:p-5 ${
                          isDone
                            ? 'border-emerald-400/40 bg-emerald-950/20'
                            : 'border-white/10 bg-zinc-950/75 hover:border-amber-400/35'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5">
                            {/* Interactive Completion Checkbox */}
                            <div
                              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                isDone
                                  ? 'border-emerald-400 bg-emerald-400 text-zinc-950'
                                  : 'border-zinc-600 bg-zinc-900 group-hover:border-amber-400'
                              }`}
                            >
                              {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                            </div>

                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs font-bold text-amber-400 uppercase">
                                  {milestone.week}
                                </span>
                                <span className="text-zinc-600">•</span>
                                <span className="text-xs font-medium text-zinc-300">
                                  {milestone.interactupProgram}
                                </span>
                              </div>

                              <h4
                                className={`mt-1 text-base font-bold ${
                                  isDone ? 'text-emerald-200 line-through decoration-emerald-500/50' : 'text-white'
                                }`}
                              >
                                {milestone.title}
                              </h4>

                              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                                <strong className="font-semibold text-zinc-300">Deliverable:</strong>{' '}
                                {milestone.deliverable}
                              </p>
                            </div>
                          </div>

                          {/* Streak Credential Badge */}
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                            <Award className="h-3 w-3" />
                            <span className="hidden sm:inline">{milestone.streakBadge}</span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Action Bar */}
            <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
              <p className="text-xs text-zinc-400">
                100% free student cohorts • Your progress saves automatically in this browser.
              </p>

              <button
                type="button"
                onClick={scrollToSummits}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300 sm:w-auto"
              >
                <span>Enroll in Matching Cohort</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}