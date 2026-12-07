'use client';

/**
 * @file components/modules/SummitsHub.tsx
 * @description Filterable Competitions, Summits & Initiatives Hub with an in-app
 * slide-over Registration Drawer. Eliminates dead-end external redirects by issuing
 * an instant, localStorage-persisted Digital Delegate Pass and downloadable .ics
 * calendar reminder before offering direct WhatsApp / form links.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  Filter,
  Globe2,
  HeartHandshake,
  MapPin,
  Mic,
  Search,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import {
  INITIATIVES_AND_EVENTS,
  InitiativeCategory,
  InteractUpInitiative,
  NetworkHubNode,
} from '@/data/interactupData';

// ============================================================================
// TYPES & CONSTANTS
// ============================================================================

export interface DelegatePass {
  passId: string;
  initiativeId: string;
  initiativeTitle: string;
  categoryLabel: string;
  fullName: string;
  organization: string;
  role: string;
  email: string;
  hubCity?: string;
  issuedAt: string;
}

interface SummitsHubProps {
  /** Optional hub selected from the 3D Campus Network globe */
  selectedHubContext?: NetworkHubNode | null;
  /** Allows clearing the active hub filter banner */
  onClearHubContext?: () => void;
  /** Notifies parent navbar whenever the user registers a new Delegate Pass */
  onPassesUpdated?: (passes: DelegatePass[]) => void;
}

const PASSES_STORAGE_KEY = 'interactup_delegate_passes_v1';

const CATEGORY_TABS: {
  id: InitiativeCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'all', label: 'All Initiatives', icon: Filter },
  { id: 'speaking', label: 'Public Speaking', icon: Mic },
  { id: 'casing', label: 'Casing & Startups', icon: Briefcase },
  { id: 'wellness', label: 'Wellness Circles', icon: HeartHandshake },
  { id: 'summits', label: 'International Summits', icon: Globe2 },
];

const APPLICANT_ROLES = [
  'Undergraduate Student',
  'MBA / CA / Postgraduate Scholar',
  'Early-Stage Founder / Builder',
  'Young Working Professional',
  'College Faculty / Institutional Lead',
];

// ============================================================================
// HELPER: DOWNLOADABLE .ICS CALENDAR INVITE
// ============================================================================

function downloadCalendarReminder(pass: DelegatePass) {
  try {
    const startDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);

    const formatICSDate = (date: Date) =>
      date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//InteractUp Ecosystem//Delegate Pass//EN',
      'BEGIN:VEVENT',
      `UID:${pass.passId}@interactup.in`,
      `DTSTAMP:${formatICSDate(new Date())}`,
      `DTSTART:${formatICSDate(startDate)}`,
      `DTEND:${formatICSDate(endDate)}`,
      `SUMMARY:InteractUp Cohort: ${pass.initiativeTitle}`,
      `DESCRIPTION:Delegate Pass ${pass.passId} for ${pass.fullName} (${pass.organization}). Official InteractUp cohort session.`,
      'LOCATION:InteractUp Live Digital Arena / Chapter Hub',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${pass.passId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Failed to generate calendar invite:', error);
  }
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

export default function SummitsHub({
  selectedHubContext,
  onClearHubContext,
  onPassesUpdated,
}: SummitsHubProps) {
  const [activeCategory, setActiveCategory] = useState<InitiativeCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [drawerInitiative, setDrawerInitiative] = useState<InteractUpInitiative | null>(null);
  const [registeredPasses, setRegisteredPasses] = useState<DelegatePass[]>([]);
  const [showPassesModal, setShowPassesModal] = useState<boolean>(false);

  // Registration form fields
  const [fullName, setFullName] = useState<string>('');
  const [organization, setOrganization] = useState<string>('');
  const [role, setRole] = useState<string>(APPLICANT_ROLES[0]);
  const [email, setEmail] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [latestIssuedPass, setLatestIssuedPass] = useState<DelegatePass | null>(null);

  // Hydrate saved Delegate Passes from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PASSES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DelegatePass[];
        if (Array.isArray(parsed)) {
          setRegisteredPasses(parsed);
          if (onPassesUpdated) onPassesUpdated(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load delegate passes:', error);
    }
  }, [onPassesUpdated]);

  // Close drawer or modal on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerInitiative(null);
        setShowPassesModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtered list of initiatives
  const filteredInitiatives = useMemo(() => {
    return INITIATIVES_AND_EVENTS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const haystack = [
        item.title,
        item.categoryLabel,
        item.description,
        item.format,
        ...item.outcomes,
      ]
        .join(' ')
        .toLowerCase();

      return matchesCategory && haystack.includes(query);
    });
  }, [activeCategory, searchQuery]);

  // Open registration drawer for a specific initiative
  const openRegistrationDrawer = (initiative: InteractUpInitiative) => {
    setFormError('');
    const existingPass = registeredPasses.find((p) => p.initiativeId === initiative.id) || null;
    setLatestIssuedPass(existingPass);
    setDrawerInitiative(initiative);
  };

  // Handle in-app registration submission
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawerInitiative) return;

    if (!fullName.trim() || !organization.trim() || !email.trim() || !email.includes('@')) {
      setFormError('Please enter your full name, college/organization, and a valid email address.');
      return;
    }

    setFormError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newPass: DelegatePass = {
      passId: `IUP-2026-${randomCode}`,
      initiativeId: drawerInitiative.id,
      initiativeTitle: drawerInitiative.title,
      categoryLabel: drawerInitiative.categoryLabel,
      fullName: fullName.trim(),
      organization: organization.trim(),
      role,
      email: email.trim(),
      hubCity: selectedHubContext?.city,
      issuedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updatedPasses = [
      newPass,
      ...registeredPasses.filter((p) => p.initiativeId !== drawerInitiative.id),
    ];

    setRegisteredPasses(updatedPasses);
    setLatestIssuedPass(newPass);
    if (onPassesUpdated) onPassesUpdated(updatedPasses);

    try {
      window.localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify(updatedPasses));
    } catch (error) {
      console.error('Failed to persist delegate pass:', error);
    }
  };

  return (
    <section
      id="summits-hub"
      className="relative border-b border-white/10 bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Zero-Fee Cohorts • Instant Digital Delegate Pass</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Competitions, Summits & Initiatives Hub
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Filter InteractUp’s active speaking battles, corporate casing sprints, wellness
              circles, and international youth summits—and register directly in-app without leaving
              the platform.
            </p>
          </div>

          {/* Saved Delegate Passes Pill Button */}
          <button
            type="button"
            onClick={() => setShowPassesModal(true)}
            className="inline-flex items-center gap-2.5 self-start rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/20 lg:self-auto"
          >
            <Ticket className="h-4 w-4 text-amber-400" />
            <span>My Delegate Passes</span>
            <span className="rounded-full bg-amber-400 px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-950">
              {registeredPasses.length}
            </span>
          </button>
        </div>

        {/* Optional Hub Context Banner (triggered when user clicks a node on the 3D Globe) */}
        {selectedHubContext && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-xs text-amber-100">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-400" />
              <span>
                Chapter context active: <strong>{selectedHubContext.city}</strong> (
                {selectedHubContext.flagshipProgram}) — your registration will be tagged to this
                chapter.
              </span>
            </div>
            {onClearHubContext && (
              <button
                type="button"
                onClick={onClearHubContext}
                className="rounded-lg border border-amber-400/30 px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-amber-400/20"
              >
                Clear Chapter Tag
              </button>
            )}
          </div>
        )}

        {/* Filter Bar + Search Input */}
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-zinc-900/80 p-1.5">
            {CATEGORY_TABS.map(({ id, label, icon: Icon }) => {
              const isActive = activeCategory === id;
              const count =
                id === 'all'
                  ? INITIATIVES_AND_EVENTS.length
                  : INITIATIVES_AND_EVENTS.filter((item) => item.category === id).length;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveCategory(id)}
                  className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="summitsCategoryPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-amber-400"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive ? 'bg-zinc-950/15 text-zinc-950' : 'bg-white/10 text-zinc-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search debates, casing, summits..."
              className="w-full rounded-xl border border-white/10 bg-zinc-900/90 py-2.5 pr-4 pl-10 text-xs text-white placeholder-zinc-500 transition-colors focus:border-amber-400/50 focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        {/* Initiatives Cards Grid */}
        {filteredInitiatives.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-zinc-900/60 p-12 text-center">
            <p className="text-base font-bold text-white">No matching initiatives found</p>
            <p className="mt-1 text-xs text-zinc-400">
              Try clearing your search filter or switching back to All Initiatives.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-xl bg-amber-400 px-4 py-2 text-xs font-semibold text-zinc-950"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredInitiatives.map((item) => {
              const isRegistered = registeredPasses.some((p) => p.initiativeId === item.id);

              return (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/85 to-zinc-950 p-6 transition-all hover:border-amber-400/35"
                >
                  <div>
                    {/* Top Category & Live Status Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-zinc-300">
                        {item.categoryLabel}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          isRegistered
                            ? 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/30'
                            : 'bg-amber-400/15 text-amber-300 border border-amber-400/25'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isRegistered ? 'bg-emerald-400' : 'bg-amber-400'
                          }`}
                        />
                        {isRegistered ? 'Pass Issued' : item.statusBadge}
                      </span>
                    </div>

                    {/* Title & Cadence */}
                    <h3 className="mt-4 text-lg font-extrabold leading-snug text-white group-hover:text-amber-200 transition-colors">
                      {item.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-amber-400" />
                        {item.cadence}
                      </span>
                      <span>•</span>
                      <span>{item.format}</span>
                    </div>

                    {/* Description */}
                    <p className="mt-3.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {item.description}
                    </p>

                    {/* Outcome Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.outcomes.map((outcome) => (
                        <span
                          key={outcome}
                          className="rounded-md border border-white/5 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-300"
                        >
                          {outcome}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="mt-6 flex items-center gap-2.5 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => openRegistrationDrawer(item)}
                      className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                        isRegistered
                          ? 'border border-emerald-400/40 bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/25'
                          : 'bg-amber-400 text-zinc-950 hover:bg-amber-300'
                      }`}
                    >
                      {isRegistered ? 'View Delegate Pass' : 'Register Now'}
                    </button>

                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.officialActionLabel}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ====================================================================
          IN-APP REGISTRATION DRAWER (SLIDE-OVER)
         ==================================================================== */}
      <AnimatePresence>
        {drawerInitiative && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerInitiative(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Slide-Over Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              role="dialog"
              aria-modal="true"
              aria-label={`Register for ${drawerInitiative.title}`}
              className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0D0D12] p-6 shadow-2xl sm:p-8"
            >
              <div>
                {/* Top Close Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
                    <Ticket className="h-4 w-4" />
                    <span>InteractUp Instant Delegate Pass</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerInitiative(null)}
                    aria-label="Close registration drawer"
                    className="rounded-lg border border-white/10 bg-zinc-900 p-1.5 text-zinc-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Initiative Summary */}
                <div className="mt-5">
                  <span className="rounded-md bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    {drawerInitiative.categoryLabel} • 100% Free Student Access
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold text-white">
                    {drawerInitiative.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {drawerInitiative.description}
                  </p>
                </div>

                {/* Conditional: Show Digital Delegate Pass OR Registration Form */}
                {latestIssuedPass ? (
                  <div className="mt-6 space-y-5">
                    {/* Verified Digital Delegate Pass Card */}
                    <div className="relative overflow-hidden rounded-3xl border border-amber-400/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-amber-950/25 p-6 shadow-xl">
                      <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <div>
                          <div className="text-[10px] font-bold tracking-widest text-amber-400 uppercase">
                            OFFICIAL DELEGATE CREDENTIAL
                          </div>
                          <div className="mt-0.5 font-mono text-lg font-extrabold text-white">
                            {latestIssuedPass.passId}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Confirmed
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <div className="text-zinc-500">Delegate Name</div>
                          <div className="mt-0.5 font-bold text-white">
                            {latestIssuedPass.fullName}
                          </div>
                        </div>
                        <div>
                          <div className="text-zinc-500">Institution / Org</div>
                          <div className="mt-0.5 font-bold text-white">
                            {latestIssuedPass.organization}
                          </div>
                        </div>
                        <div>
                          <div className="text-zinc-500">Track / Role</div>
                          <div className="mt-0.5 font-medium text-zinc-200">
                            {latestIssuedPass.role}
                          </div>
                        </div>
                        <div>
                          <div className="text-zinc-500">Issued Date</div>
                          <div className="mt-0.5 font-medium text-zinc-200">
                            {latestIssuedPass.issuedAt}
                          </div>
                        </div>
                      </div>

                      {latestIssuedPass.hubCity && (
                        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] text-amber-200">
                          Chapter Alignment: <strong>{latestIssuedPass.hubCity}</strong>
                        </div>
                      )}
                    </div>

                    {/* Pass Actions: Download .ics + Official WhatsApp/Form Link */}
                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => downloadCalendarReminder(latestIssuedPass)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-xs font-semibold text-white transition-colors hover:border-amber-400/50 hover:bg-amber-400/10"
                      >
                        <Download className="h-4 w-4 text-amber-400" />
                        <span>Download Calendar Reminder (.ics)</span>
                      </button>

                      <a
                        href={drawerInitiative.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300"
                      >
                        <span>{drawerInitiative.officialActionLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setLatestIssuedPass(null)}
                        className="w-full py-2 text-center text-xs text-zinc-400 hover:text-white"
                      >
                        Register another delegate for this cohort
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
                    {formError && (
                      <div className="rounded-xl border border-red-400/30 bg-red-950/30 px-3.5 py-2.5 text-xs text-red-200">
                        {formError}
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Aarav Sharma"
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300">
                        College, University, or Organization *
                      </label>
                      <input
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g., Delhi University / IIM Bangalore / Independent"
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300">
                        Current Role / Profile *
                      </label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                      >
                        {APPLICANT_ROLES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-300">
                        Email Address (for Streak Credential ID) *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@college.edu"
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.25)] transition-all hover:bg-amber-300"
                    >
                      <Award className="h-4 w-4" />
                      <span>Confirm & Issue Digital Delegate Pass</span>
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-[11px] text-zinc-500">
                All student cohorts are 100% free. Your Delegate Pass is saved locally in your
                browser for instant verification.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          MY DELEGATE PASSES MODAL
         ==================================================================== */}
      <AnimatePresence>
        {showPassesModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPassesModal(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              role="dialog"
              aria-modal="true"
              aria-label="My Issued Delegate Passes"
              className="relative z-10 max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0D0D12] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Ticket className="h-5 w-5 text-amber-400" />
                  <h3 className="text-lg font-extrabold text-white">
                    My Issued Delegate Passes ({registeredPasses.length})
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassesModal(false)}
                  className="rounded-lg border border-white/10 bg-zinc-900 p-1.5 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {registeredPasses.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-zinc-200">
                    No Delegate Passes issued yet
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Click &ldquo;Register Now&rdquo; on any competition, wellness circle, or summit
                    card to generate your instant pass.
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  {registeredPasses.map((pass) => (
                    <div
                      key={pass.passId}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-zinc-900/80 p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="font-mono text-xs font-bold text-amber-400">
                          {pass.passId} • {pass.issuedAt}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-white">
                          {pass.initiativeTitle}
                        </div>
                        <div className="mt-0.5 text-xs text-zinc-400">
                          {pass.fullName} ({pass.organization})
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => downloadCalendarReminder(pass)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-white hover:border-amber-400/50"
                      >
                        <Download className="h-3.5 w-3.5 text-amber-400" />
                        <span>.ICS</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}