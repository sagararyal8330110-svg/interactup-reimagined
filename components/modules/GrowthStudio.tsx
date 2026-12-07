'use client';

/**
 * @file components/modules/GrowthStudio.tsx
 * @description Unified Student Growth & Governance Studio consolidating InteractUp's signature
 * community mechanics into four crisp, zero-clutter interactive tabs:
 * 1. Loss-Protected Certificate Streak Simulator
 * 2. Viral LinkedIn Portfolio Builder
 * 3. Find Your Perfect Circle 3-Step Matchmaker
 * 4. 2026–2027 National Core Committee & Career Vault
 */

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  Copy,
  Flame,
  Linkedin,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Unlock,
  Users,
  X,
} from 'lucide-react';
import {
  CIRCLE_QUIZ_QUESTIONS,
  CORE_COMMITTEE_2026,
  EXECUTIVE_PRIVILEGES,
  INITIATIVES_AND_EVENTS,
  LINKEDIN_ACCOMPLISHMENTS,
  OFFICIAL_LINKS,
  STREAK_TIERS,
} from '@/data/interactupData';

// ============================================================================
// TYPES & CONSTANTS
// ============================================================================

type StudioTabId = 'streak' | 'linkedin' | 'matchmaker' | 'committee';

const STREAK_STORAGE_KEY = 'interactup_streak_sim_v1';

const STUDIO_TABS: {
  id: StudioTabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'streak', label: 'Certificate Streak Ladder', shortLabel: 'Streak Ladder', icon: Flame },
  { id: 'linkedin', label: 'LinkedIn Post Builder', shortLabel: 'LinkedIn Builder', icon: Linkedin },
  { id: 'matchmaker', label: 'Find Your Perfect Circle', shortLabel: 'Circle Quiz', icon: Compass },
  {
    id: 'committee',
    label: 'Core Committee & Career Vault',
    shortLabel: 'Committee & Vault',
    icon: ShieldCheck,
  },
];

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

export default function GrowthStudio() {
  const [activeTab, setActiveTab] = useState<StudioTabId>('streak');

  // --------------------------------------------------------------------------
  // TAB 1 STATE: LOSS-PROTECTED STREAK SIMULATOR
  // --------------------------------------------------------------------------
  const [streakLevel, setStreakLevel] = useState<number>(0);
  const [winStreak, setWinStreak] = useState<number>(0);
  const [isPausedOnLoss, setIsPausedOnLoss] = useState<boolean>(false);
  const [streakLogs, setStreakLogs] = useState<string[]>([
    'Simulator ready. Win debates or casing rounds to climb from Newcomer to Gold 1 (Max).',
  ]);

  // Hydrate streak progress from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STREAK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.streakLevel === 'number') setStreakLevel(parsed.streakLevel);
        if (typeof parsed.winStreak === 'number') setWinStreak(parsed.winStreak);
        if (typeof parsed.isPausedOnLoss === 'boolean') setIsPausedOnLoss(parsed.isPausedOnLoss);
      }
    } catch (error) {
      console.error('Failed to restore streak state:', error);
    }
  }, []);

  const persistStreak = (level: number, streak: number, paused: boolean) => {
    try {
      window.localStorage.setItem(
        STREAK_STORAGE_KEY,
        JSON.stringify({ streakLevel: level, winStreak: streak, isPausedOnLoss: paused })
      );
    } catch (error) {
      console.error('Failed to save streak state:', error);
    }
  };

  const handleWinMatch = () => {
    const nextLevel = Math.min(STREAK_TIERS.length - 1, streakLevel + 1);
    const nextStreak = winStreak + 1;
    const tierName = STREAK_TIERS[nextLevel].name;

    setStreakLevel(nextLevel);
    setWinStreak(nextStreak);
    setIsPausedOnLoss(false);
    persistStreak(nextLevel, nextStreak, false);

    setStreakLogs((prev) => [
      `Victory! Streak is now ${nextStreak}. Rank ${
        nextLevel > streakLevel ? `promoted to ${tierName}` : `held at ${tierName} (Max)`
      }.`,
      ...prev.slice(0, 4),
    ]);
  };

  const handleLoseMatch = () => {
    const currentTierName = STREAK_TIERS[streakLevel].name;
    setIsPausedOnLoss(true);
    persistStreak(streakLevel, winStreak, true);

    setStreakLogs((prev) => [
      `Round lost — Streak Paused! Your ${currentTierName} rank is 100% locked and protected.`,
      ...prev.slice(0, 4),
    ]);
  };

  const handleResetStreak = () => {
    setStreakLevel(0);
    setWinStreak(0);
    setIsPausedOnLoss(false);
    persistStreak(0, 0, false);
    setStreakLogs(['Simulator reset to Newcomer (0 Wins).']);
  };

  const currentTier = STREAK_TIERS[streakLevel];

  // --------------------------------------------------------------------------
  // TAB 2 STATE: VIRAL LINKEDIN PORTFOLIO BUILDER
  // --------------------------------------------------------------------------
  const [selectedAccomplishment, setSelectedAccomplishment] = useState<string>(
    LINKEDIN_ACCOMPLISHMENTS[0]
  );
  const [winSentence, setWinSentence] = useState<string>(
    'I finally conquered my stage fear and delivered a structured 2-minute impromptu pitch without hesitating!'
  );
  const [copiedLinkedInPost, setCopiedLinkedInPost] = useState<boolean>(false);

  const generatedLinkedInPost = useMemo(() => {
    const cleanWin =
      winSentence.trim() ||
      'Stepped outside my comfort zone in a live peer-led speaking and leadership session.';

    return [
      `Most students wait until placement week to work on communication and executive presence. I decided to start now.`,
      ``,
      `Milestone unlocked at InteractUp: ${selectedAccomplishment}.`,
      ``,
      `My biggest takeaway this week:`,
      `"${cleanWin}"`,
      ``,
      `What makes InteractUp different from traditional college clubs is simple—zero ego, zero business-card flexing, and real peer accountability across 45+ campuses.`,
      ``,
      `Grateful to the mentors and fellow student builders pushing each other forward every single week.`,
      ``,
      `#StudentLeadership #PublicSpeaking #PersonalGrowth #InteractUp #CommunicationSkills #CampusToCorporate`,
    ].join('\n');
  }, [selectedAccomplishment, winSentence]);

  const handleCopyLinkedInPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedLinkedInPost);
      setCopiedLinkedInPost(true);
      window.setTimeout(() => setCopiedLinkedInPost(false), 2500);
    } catch (error) {
      console.error('Clipboard copy failed:', error);
    }
  };

  // --------------------------------------------------------------------------
  // TAB 3 STATE: FIND YOUR PERFECT CIRCLE MATCHMAKER
  // --------------------------------------------------------------------------
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({
    profile: 'undergrad',
    priority: 'speaking',
    commitment: 'high',
  });

  const matchedInitiatives = useMemo(() => {
    const scoreMap = new Map<string, number>();

    CIRCLE_QUIZ_QUESTIONS.forEach((q) => {
      const selectedOptionId = quizAnswers[q.id];
      const chosenOption = q.options.find((opt) => opt.id === selectedOptionId);
      chosenOption?.recommendedInitiativeIds.forEach((initId) => {
        scoreMap.set(initId, (scoreMap.get(initId) || 0) + 1);
      });
    });

    const ranked = [...INITIATIVES_AND_EVENTS]
      .map((item) => ({
        initiative: item,
        score: scoreMap.get(item.id) || 0,
      }))
      .sort((a, b) => b.score - a.score);

    return ranked.slice(0, 3).map((entry) => entry.initiative);
  }, [quizAnswers]);

  // --------------------------------------------------------------------------
  // TAB 4 STATE: CORE COMMITTEE & CAREER VAULT PREVIEW
  // --------------------------------------------------------------------------
  const [simulatedPoints, setSimulatedPoints] = useState<number>(110);
  const [showVolunteerModal, setShowVolunteerModal] = useState<boolean>(false);

  return (
    <section
      id="growth-studio"
      className="relative border-b border-white/10 bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Interactive Community & Governance Studio</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Gamified Upskilling, Circle Matchmaker & Core Governance
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Test InteractUp’s loss-protected Certificate Streak Ladder, generate a LinkedIn proof
              post, match with your ideal peer circle, or inspect the 2026–2027 National Core
              Committee and Career Vault.
            </p>
          </div>
        </div>

        {/* Studio Navigation Tabs */}
        <div
          role="tablist"
          aria-label="InteractUp Interactive Studio Tabs"
          className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-zinc-900/85 p-1.5"
        >
          {STUDIO_TABS.map(({ id, label, shortLabel, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="growthStudioActiveTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-amber-400"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10 hidden sm:inline">{label}</span>
                <span className="relative z-10 sm:hidden">{shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* ====================================================================
            TAB CONTENT PANELS
           ==================================================================== */}
        <AnimatePresence mode="wait">
          {/* ------------------------------------------------------------------
              TAB 1: LOSS-PROTECTED CERTIFICATE STREAK SIMULATOR
             ------------------------------------------------------------------ */}
          {activeTab === 'streak' && (
            <motion.div
              key="tab-streak"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* Left 7 Columns: Ladder & Controls */}
              <div className="rounded-3xl border border-white/10 bg-zinc-900/75 p-6 sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">
                      Loss-Protected Certificate Streak Ladder
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Winning climbs the rank ladder. Losing pauses your streak without ever
                      resetting your earned rank.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleWinMatch}
                      className="rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-emerald-300"
                    >
                      Win Match
                    </button>
                    <button
                      type="button"
                      onClick={handleLoseMatch}
                      className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/20"
                    >
                      Lose Match
                    </button>
                    <button
                      type="button"
                      onClick={handleResetStreak}
                      title="Reset simulator"
                      className="rounded-xl border border-white/10 bg-zinc-950 p-2 text-zinc-400 hover:text-white"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* 7-Tier Visual Ladder */}
                <div className="mt-6 space-y-2.5">
                  {STREAK_TIERS.map((tier) => {
                    const isCurrent = tier.level === streakLevel;
                    const isUnlocked = tier.level <= streakLevel;

                    return (
                      <div
                        key={tier.name}
                        className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all ${
                          isCurrent
                            ? 'border-amber-400 bg-amber-400/15 shadow-[0_0_20px_rgba(245,158,11,0.14)]'
                            : isUnlocked
                            ? 'border-emerald-400/30 bg-emerald-950/20'
                            : 'border-white/10 bg-zinc-950/60 opacity-65'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                              isCurrent
                                ? 'bg-amber-400 text-zinc-950'
                                : isUnlocked
                                ? 'bg-emerald-400 text-zinc-950'
                                : 'bg-zinc-900 text-zinc-500'
                            }`}
                          >
                            {tier.level}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-white">{tier.name}</span>
                              {isCurrent && (
                                <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold text-zinc-950 uppercase">
                                  {isPausedOnLoss ? 'Rank Locked (Paused)' : 'Current Rank'}
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-zinc-400">{tier.perk}</div>
                          </div>
                        </div>

                        <span className="shrink-0 font-mono text-xs font-semibold text-zinc-300">
                          {tier.requirement}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right 5 Columns: Live Credential Preview & Feed */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                    Live Credential Telemetry
                  </span>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-zinc-950 p-4">
                      <div className="text-xs text-zinc-400">Current Standing</div>
                      <div className="mt-1 text-lg font-extrabold text-white">
                        {currentTier.name}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-zinc-950 p-4">
                      <div className="text-xs text-zinc-400">Protected Win Streak</div>
                      <div className="mt-1 text-lg font-extrabold text-emerald-400 tabular-nums">
                        {winStreak} {winStreak === 1 ? 'Win' : 'Wins'}
                      </div>
                    </div>
                  </div>

                  {/* Verified Certificate Preview Box */}
                  <div className="mt-5 rounded-2xl border border-amber-400/30 bg-zinc-950 p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-widest text-amber-400 uppercase">
                        LINKEDIN VERIFICATION PREVIEW
                      </span>
                      <Award className="h-5 w-5 text-amber-400" />
                    </div>
                    <div className="mt-3 text-base font-extrabold text-white">
                      {streakLevel === 0
                        ? 'Win 1 Match to Unlock Bronze 2 Credential'
                        : `InteractUp ${currentTier.name} Orator Credential`}
                    </div>
                    <div className="mt-1 font-mono text-xs text-zinc-400">
                      Verification ID:{' '}
                      {streakLevel === 0
                        ? 'PENDING-FIRST-WIN'
                        : `IUP-RANK-0${streakLevel}-${1040 + winStreak * 17}`}
                    </div>
                  </div>

                  {/* Simulation Feed */}
                  <div className="mt-5">
                    <div className="mb-2 text-xs font-bold tracking-wider text-zinc-400 uppercase">
                      Simulation Feed
                    </div>
                    <div className="space-y-2">
                      {streakLogs.map((log, idx) => (
                        <div
                          key={`${log}-${idx}`}
                          className="rounded-xl border border-white/5 bg-zinc-950/80 px-3.5 py-2.5 text-xs text-zinc-300"
                        >
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ------------------------------------------------------------------
              TAB 2: VIRAL LINKEDIN PORTFOLIO BUILDER
             ------------------------------------------------------------------ */}
          {activeTab === 'linkedin' && (
            <motion.div
              key="tab-linkedin"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* Left 5 Columns: Inputs */}
              <div className="space-y-5 rounded-3xl border border-white/10 bg-zinc-900/75 p-6 sm:p-8 lg:col-span-5">
                <div>
                  <h3 className="text-xl font-extrabold text-white">
                    LinkedIn Portfolio Builder
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Turn your weekly fluency sessions, casing wins, and Streak Ladder credentials
                    into a crisp, high-signal LinkedIn post.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    1. Select Your InteractUp Milestone
                  </label>
                  <select
                    value={selectedAccomplishment}
                    onChange={(e) => setSelectedAccomplishment(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  >
                    {LINKEDIN_ACCOMPLISHMENTS.map((acc) => (
                      <option key={acc} value={acc}>
                        {acc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300">
                    2. Describe Your Key Takeaway in 1 Sentence
                  </label>
                  <textarea
                    rows={4}
                    value={winSentence}
                    onChange={(e) => setWinSentence(e.target.value)}
                    placeholder="Share what clicked for you during this session..."
                    className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Right 7 Columns: Live Post Preview */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-extrabold text-zinc-950">
                        IB
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">
                          InteractUp Student Builder
                        </div>
                        <div className="text-xs text-zinc-400">
                          Upskilling in Leadership, Casing & Impromptu Speaking
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyLinkedInPost}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300"
                    >
                      {copiedLinkedInPost ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Copied to Clipboard!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Post Content</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="mt-5 rounded-2xl border border-white/10 bg-zinc-950 p-5 font-sans text-xs leading-relaxed whitespace-pre-wrap text-zinc-200 sm:text-sm">
                    {generatedLinkedInPost}
                  </pre>
                </div>
              </div>
            </motion.div>
          )}

          {/* ------------------------------------------------------------------
              TAB 3: FIND YOUR PERFECT CIRCLE MATCHMAKER
             ------------------------------------------------------------------ */}
          {activeTab === 'matchmaker' && (
            <motion.div
              key="tab-matchmaker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* Left 7 Columns: 3-Question Interactive Selector */}
              <div className="space-y-6 rounded-3xl border border-white/10 bg-zinc-900/75 p-6 sm:p-8 lg:col-span-7">
                {CIRCLE_QUIZ_QUESTIONS.map((q) => (
                  <div key={q.id}>
                    <div className="mb-3 text-sm font-bold text-white">{q.question}</div>
                    <div className="flex flex-wrap gap-2">
                      {q.options.map((opt) => {
                        const isSelected = quizAnswers[q.id] === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({
                                ...prev,
                                [q.id]: opt.id,
                              }))
                            }
                            className={`rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-all ${
                              isSelected
                                ? 'border-amber-400 bg-amber-400/15 text-amber-200 font-semibold'
                                : 'border-white/10 bg-zinc-950/80 text-zinc-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Right 5 Columns: Instant Curated Cohort Matches */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
                    Curated Circle Recommendations
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-white">
                    Your Top 3 Matching Circles
                  </h3>

                  <div className="mt-5 space-y-3">
                    {matchedInitiatives.map((init, idx) => (
                      <div
                        key={init.id}
                        className="rounded-2xl border border-white/10 bg-zinc-950/90 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-amber-400">
                            MATCH #0{idx + 1} • {init.categoryLabel}
                          </span>
                          <a
                            href={init.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 hover:underline"
                          >
                            <span>Join</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                        <div className="mt-1 text-sm font-bold text-white">{init.title}</div>
                        <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                          {init.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <a
                    href={OFFICIAL_LINKS.whatsappCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-xs font-bold text-zinc-950 transition-colors hover:bg-emerald-300"
                  >
                    <Users className="h-4 w-4" />
                    <span>Connect with Active Peers on Official WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {/* ------------------------------------------------------------------
              TAB 4: 2026–2027 NATIONAL CORE COMMITTEE & CAREER VAULT
             ------------------------------------------------------------------ */}
          {activeTab === 'committee' && (
            <motion.div
              key="tab-committee"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Top Row: 2026-2027 National Core Committee & Appreciation Leaderboard */}
              <div className="rounded-3xl border border-white/10 bg-zinc-900/75 p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                      Tenure 2026 – 2027 • Transparent Merit & Governance
                    </span>
                    <h3 className="mt-1 text-2xl font-extrabold text-white">
                      National Core Committee & Appreciation Ledger
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowVolunteerModal(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300"
                  >
                    <span>Volunteer & Apply for Core Committee</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {CORE_COMMITTEE_2026.map((member, index) => (
                    <div
                      key={member.id}
                      className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/85 p-4 transition-colors hover:border-amber-400/35"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-zinc-500">
                            #{index + 1}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 font-mono text-xs font-bold text-amber-300">
                            <Trophy className="h-3 w-3" />
                            {member.appreciationPoints} pts
                          </span>
                        </div>

                        <div className="mt-3 text-base font-extrabold text-white">
                          {member.name}
                        </div>
                        <div className="text-xs font-semibold text-emerald-300">{member.role}</div>
                        <div className="mt-1 text-[11px] text-zinc-400">{member.trait}</div>
                      </div>

                      <div className="mt-3 border-t border-white/10 pt-2.5 text-[11px] leading-relaxed text-zinc-400">
                        “{member.recentCitation}”
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Row: Interactive Career Vault & Sovereign Privileges Simulator */}
              <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
                      Career Vault & Tenure Endowments Preview
                    </span>
                    <h3 className="mt-1 text-xl font-extrabold text-white">
                      Executive Milestone Unlock Simulator
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Adjust the Appreciation Points slider to see how Core Committee members
                      unlock their Official Offer Letter at 100 pts and post-tenure privileges.
                    </p>
                  </div>

                  {/* Interactive Points Slider */}
                  <div className="w-full rounded-2xl border border-white/10 bg-zinc-950 p-4 lg:w-80">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-400">Simulated Appreciation Points</span>
                      <span className="font-mono font-bold text-amber-300">
                        {simulatedPoints} pts
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={250}
                      step={10}
                      value={simulatedPoints}
                      onChange={(e) => setSimulatedPoints(Number(e.target.value))}
                      className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-400"
                    />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {EXECUTIVE_PRIVILEGES.map((priv) => {
                    const isUnlocked = priv.unlockedAt100Pts && simulatedPoints >= 100;
                    return (
                      <div
                        key={priv.id}
                        className={`rounded-2xl border p-5 transition-all ${
                          isUnlocked
                            ? 'border-emerald-400/45 bg-emerald-950/20'
                            : 'border-white/10 bg-zinc-950/75'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                            {priv.stageBadge}
                          </span>
                          {isUnlocked ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                              <Unlock className="h-3 w-3" />
                              Unlocked
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                              <Lock className="h-3 w-3" />
                              {priv.unlockRule}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-3 text-base font-bold text-white">{priv.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                          {priv.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ====================================================================
          VOLUNTEERING & CORE COMMITTEE INQUIRY MODAL
         ==================================================================== */}
      <AnimatePresence>
        {showVolunteerModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVolunteerModal(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              role="dialog"
              aria-modal="true"
              aria-label="Confirm Volunteering Inquiry"
              className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#0D0D12] p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-lg font-extrabold text-white">
                  Confirm Volunteering Inquiry
                </h3>
                <button
                  type="button"
                  onClick={() => setShowVolunteerModal(false)}
                  className="rounded-lg border border-white/10 bg-zinc-900 p-1.5 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                Connect directly with InteractUp’s National Core Committee desk on WhatsApp (
                <strong className="text-white">+91 83838 48516</strong>) with your pre-filled Round
                1 selection inquiry:
              </p>

              <div className="mt-3 rounded-2xl border border-amber-400/25 bg-amber-400/10 p-3.5 text-xs italic text-amber-100">
                “I want to volunteer for the NGO, please let me know if there is any space and also
                let me know Round 1 of selection process.”
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowVolunteerModal(false)}
                  className="flex-1 rounded-xl border border-white/15 bg-zinc-900 py-3 text-xs font-semibold text-zinc-300 hover:text-white"
                >
                  Cancel
                </button>
                <a
                  href={OFFICIAL_LINKS.volunteeringWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowVolunteerModal(false)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-400 py-3 text-xs font-bold text-zinc-950 hover:bg-amber-300"
                >
                  <span>Proceed to WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}