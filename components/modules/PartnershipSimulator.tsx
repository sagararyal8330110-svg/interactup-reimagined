'use client';

/**
 * @file components/modules/PartnershipSimulator.tsx
 * @description Interactive College & Brand Partnership Simulator built to convert corporate sponsors
 * and university leaders into active InteractUp collaborators. Computes real-time student reach,
 * estimated impressions, sprint duration, and tailored deliverables—and generates a formatted
 * Partnership Proposal Brief ready to copy or dispatch directly to InteractUp's Corporate Desk.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  FileText,
  Handshake,
  Sliders,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ACTIVATION_FORMATS,
  ActivationFormatId,
  OFFICIAL_LINKS,
  PartnerEntityType,
} from '@/data/interactupData';

// ============================================================================
// CONSTANTS & OPTIONAL ADD-ON DELIVERABLES
// ============================================================================

const STORAGE_KEY = 'interactup_partnership_sim_v1';

interface OptionalAddon {
  id: string;
  label: string;
  impactBoost: string;
}

const OPTIONAL_ADDONS: OptionalAddon[] = [
  {
    id: 'resume-book',
    label: 'Top-50 Verified Talent Resume & Pitch Book',
    impactBoost: '+Direct Hiring Pipeline',
  },
  {
    id: 'media-reels',
    label: 'Dedicated Experience Gallery Reels & Campus PR Kit',
    impactBoost: '+25% Organic Reach',
  },
  {
    id: 'linkedin-certs',
    label: 'Co-Branded Streak Certificates with LinkedIn Verification IDs',
    impactBoost: '+High Student Retention',
  },
];

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

export default function PartnershipSimulator() {
  const [entityType, setEntityType] = useState<PartnerEntityType>('brand');
  const [orgName, setOrgName] = useState<string>('');
  const [targetCampuses, setTargetCampuses] = useState<number>(20);
  const [targetStudents, setTargetStudents] = useState<number>(1500);
  const [selectedFormatId, setSelectedFormatId] = useState<ActivationFormatId>('case-challenge');
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({
    'resume-book': true,
    'linkedin-certs': true,
  });
  const [showBriefPreview, setShowBriefPreview] = useState<boolean>(false);
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);

  // Hydrate saved simulator state from localStorage if available
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.entityType === 'brand' || parsed.entityType === 'college') {
          setEntityType(parsed.entityType);
        }
        if (typeof parsed.orgName === 'string') setOrgName(parsed.orgName);
        if (typeof parsed.targetCampuses === 'number') setTargetCampuses(parsed.targetCampuses);
        if (typeof parsed.targetStudents === 'number') setTargetStudents(parsed.targetStudents);
        if (typeof parsed.selectedFormatId === 'string') {
          setSelectedFormatId(parsed.selectedFormatId as ActivationFormatId);
        }
      }
    } catch (error) {
      console.error('Failed to restore partnership simulator state:', error);
    }
  }, []);

  // Persist simulator configuration automatically
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          entityType,
          orgName,
          targetCampuses,
          targetStudents,
          selectedFormatId,
        })
      );
    } catch (error) {
      console.error('Failed to persist partnership simulator state:', error);
    }
  }, [entityType, orgName, targetCampuses, targetStudents, selectedFormatId]);

  const activeFormat = useMemo(
    () =>
      ACTIVATION_FORMATS.find((item) => item.id === selectedFormatId) || ACTIVATION_FORMATS[0],
    [selectedFormatId]
  );

  // Real-time deterministic impact calculations
  const telemetry = useMemo(() => {
    const activeAddonCount = Object.values(selectedAddons).filter(Boolean).length;
    const addonMultiplier = 1 + activeAddonCount * 0.08;

    const estimatedImpressions = Math.round(
      (targetStudents * activeFormat.impressionMultiplier + targetCampuses * 420) * addonMultiplier
    );
    const recommendedWeeks = activeFormat.recommendedWeeks + (targetCampuses >= 35 ? 1 : 0);
    const dedicatedCoreLeads = Math.max(4, Math.round(targetCampuses * 0.45));
    const engagementTier =
      targetStudents >= 3500
        ? 'National Flagship Tier'
        : targetStudents >= 1750
        ? 'Multi-City Growth Tier'
        : 'Focused Cohort Tier';

    return {
      estimatedImpressions,
      recommendedWeeks,
      dedicatedCoreLeads,
      engagementTier,
    };
  }, [targetStudents, targetCampuses, activeFormat, selectedAddons]);

  const coreDeliverables =
    entityType === 'brand' ? activeFormat.brandDeliverables : activeFormat.collegeDeliverables;

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) => ({
      ...prev,
      [addonId]: !prev[addonId],
    }));
  };

  // Build formatted Proposal Brief text
  const proposalBriefText = useMemo(() => {
    const partnerLabel =
      entityType === 'brand' ? 'Corporate Brand / Sponsor' : 'College / University Institution';
    const displayOrg = orgName.trim() ? orgName.trim() : `[Your ${entityType === 'brand' ? 'Company' : 'Institution'} Name]`;
    const activeAddonLabels = OPTIONAL_ADDONS.filter((a) => selectedAddons[a.id]).map(
      (a) => `  + ${a.label}`
    );

    return [
      `INTERACTUP PARTNERSHIP & ACTIVATION BRIEF`,
      `========================================`,
      `Partner Organization: ${displayOrg}`,
      `Stakeholder Track: ${partnerLabel}`,
      `Activation Format: ${activeFormat.label}`,
      `Scale Tier: ${telemetry.engagementTier}`,
      ``,
      `PROJECTED REACH & EXECUTION TELEMETRY`,
      `• Target Campus Footprint: ${targetCampuses} Premier Campuses`,
      `• Direct Student Engagement: ${targetStudents.toLocaleString()} Active Builders`,
      `• Estimated Campaign Impressions: ${telemetry.estimatedImpressions.toLocaleString()}+`,
      `• Execution Sprint Timeline: ${telemetry.recommendedWeeks} Weeks`,
      `• Dedicated Core Committee Ops: ${telemetry.dedicatedCoreLeads} Student Leads`,
      ``,
      `INCLUDED DELIVERABLES`,
      ...coreDeliverables.map((d) => `  • ${d}`),
      ...(activeAddonLabels.length > 0 ? ['', 'SELECTED VALUE ADD-ONS', ...activeAddonLabels] : []),
      ``,
      `Next Step: Schedule a 15-minute alignment call with InteractUp Corporate & Institutional Desk (+91 83838 48516).`,
    ].join('\n');
  }, [
    entityType,
    orgName,
    activeFormat,
    telemetry,
    targetCampuses,
    targetStudents,
    coreDeliverables,
    selectedAddons,
  ]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(proposalBriefText);
      setCopiedBrief(true);
      setShowBriefPreview(true);
      window.setTimeout(() => setCopiedBrief(false), 2600);
    } catch (error) {
      console.error('Failed to copy proposal brief:', error);
    }
  };

  const whatsappBriefHref = useMemo(() => {
    const shortMessage = encodeURIComponent(
      `Hi InteractUp Team! We explored the Partnership Simulator for ${
        orgName.trim() || 'our organization'
      } (${entityType === 'brand' ? 'Corporate Partner' : 'University Chapter'}) — Format: ${
        activeFormat.label
      }, Target: ${targetCampuses} campuses / ${targetStudents.toLocaleString()} students. Would love to connect!`
    );
    return `${OFFICIAL_LINKS.partnershipWhatsapp}?text=${shortMessage}`;
  }, [orgName, entityType, activeFormat, targetCampuses, targetStudents]);

  return (
    <section
      id="partnership-simulator"
      className="relative border-b border-white/10 bg-[#0B0B0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
              <Handshake className="h-3.5 w-3.5" />
              <span>Enterprise & Institutional Collaboration Engine</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              College & Brand Partnership Simulator
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Configure your target campus footprint, student engagement volume, and activation
              format to forecast real-time deliverables and generate a ready-to-send collaboration
              brief.
            </p>
          </div>

          {/* Partner Entity Switcher Pill */}
          <div className="inline-flex rounded-2xl border border-white/10 bg-zinc-900/90 p-1.5">
            <button
              type="button"
              onClick={() => setEntityType('brand')}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                entityType === 'brand' ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
              }`}
            >
              {entityType === 'brand' && (
                <motion.span
                  layoutId="partnerEntityPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-amber-400"
                />
              )}
              <Briefcase className="relative z-10 h-4 w-4" />
              <span className="relative z-10">Corporate Brand / Sponsor</span>
            </button>

            <button
              type="button"
              onClick={() => setEntityType('college')}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                entityType === 'college' ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
              }`}
            >
              {entityType === 'college' && (
                <motion.span
                  layoutId="partnerEntityPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-emerald-400"
                />
              )}
              <Building2 className="relative z-10 h-4 w-4" />
              <span className="relative z-10">College / University</span>
            </button>
          </div>
        </div>

        {/* Main 12-Column Interactive Simulator Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT 6 COLUMNS: Interactive Sliders & Format Controls */}
          <div className="space-y-6 rounded-3xl border border-white/10 bg-zinc-900/75 p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                <Sliders className="h-4 w-4" />
                <span>Configure Activation Parameters</span>
              </div>
              <span className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-400">
                {telemetry.engagementTier}
              </span>
            </div>

            {/* Optional Organization Name Input */}
            <div>
              <label
                htmlFor="partner-org-name"
                className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
              >
                {entityType === 'brand'
                  ? 'Company / Brand Name (Optional)'
                  : 'College / University Name (Optional)'}
              </label>
              <input
                id="partner-org-name"
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder={
                  entityType === 'brand'
                    ? 'e.g., Razorpay, Bain & Company, Zerodha...'
                    : 'e.g., SRCC Delhi, IIM Indore, BITS Pilani...'
                }
                className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-950/90 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-amber-400/60 focus:outline-none"
              />
            </div>

            {/* Slider 1: Target Campus Reach */}
            <div className="rounded-2xl border border-white/10 bg-zinc-950/75 p-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="campus-reach-slider"
                  className="text-sm font-semibold text-zinc-200"
                >
                  Target Campus Footprint
                </label>
                <span className="rounded-lg bg-amber-400/15 px-3 py-1 font-mono text-sm font-bold text-amber-300">
                  {targetCampuses} {targetCampuses === 1 ? 'Campus' : 'Campuses'}
                </span>
              </div>
              <input
                id="campus-reach-slider"
                type="range"
                min={5}
                max={45}
                step={5}
                value={targetCampuses}
                onChange={(e) => setTargetCampuses(Number(e.target.value))}
                className="mt-3.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-amber-400"
              />
              <div className="mt-2 flex justify-between text-[11px] text-zinc-500">
                <span>5 Campuses (Pilot)</span>
                <span>25 Campuses (Regional)</span>
                <span>45+ Campuses (Pan-India)</span>
              </div>
            </div>

            {/* Slider 2: Target Student Engagement */}
            <div className="rounded-2xl border border-white/10 bg-zinc-950/75 p-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="student-reach-slider"
                  className="text-sm font-semibold text-zinc-200"
                >
                  Direct Student Engagement
                </label>
                <span className="rounded-lg bg-emerald-400/15 px-3 py-1 font-mono text-sm font-bold text-emerald-300">
                  {targetStudents.toLocaleString()} Builders
                </span>
              </div>
              <input
                id="student-reach-slider"
                type="range"
                min={500}
                max={5000}
                step={250}
                value={targetStudents}
                onChange={(e) => setTargetStudents(Number(e.target.value))}
                className="mt-3.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-emerald-400"
              />
              <div className="mt-2 flex justify-between text-[11px] text-zinc-500">
                <span>500 Builders</span>
                <span>2,500 Builders</span>
                <span>5,000+ Full Network</span>
              </div>
            </div>

            {/* Activation Format Selector */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                Select Activation Format
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ACTIVATION_FORMATS.map((format) => {
                  const isSelected = format.id === selectedFormatId;
                  return (
                    <button
                      key={format.id}
                      type="button"
                      onClick={() => setSelectedFormatId(format.id)}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        isSelected
                          ? 'border-amber-400/60 bg-amber-400/10'
                          : 'border-white/10 bg-zinc-950/70 hover:border-white/25'
                      }`}
                    >
                      <div className="text-xs font-bold text-white sm:text-sm">{format.label}</div>
                      <div className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">
                        {format.tagline}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Add-ons */}
            <div>
              <div className="mb-2.5 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                Custom Value Add-Ons
              </div>
              <div className="space-y-2">
                {OPTIONAL_ADDONS.map((addon) => {
                  const checked = Boolean(selectedAddons[addon.id]);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                        checked
                          ? 'border-emerald-400/40 bg-emerald-950/25 text-white'
                          : 'border-white/10 bg-zinc-950/60 text-zinc-400 hover:border-white/20'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-emerald-400 bg-emerald-400 text-zinc-950'
                              : 'border-zinc-600'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span className="font-medium">{addon.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-semibold text-emerald-300">
                        {addon.impactBoost}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT 6 COLUMNS: Forecasted Output & Proposal Brief Generator */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-950 p-6 sm:p-8 lg:col-span-6">
            <div>
              {/* Output Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
                    Projected Activation Forecast
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-white">{activeFormat.label}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Zero-Fee NGO Co-Execution</span>
                </span>
              </div>

              {/* 4 Live Calculated KPI Cards */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Eye className="h-3.5 w-3.5 text-amber-400" />
                    <span>Estimated Impressions</span>
                  </div>
                  <div className="mt-1.5 text-2xl font-extrabold text-white tabular-nums">
                    {telemetry.estimatedImpressions.toLocaleString()}+
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Users className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Direct Student Builders</span>
                  </div>
                  <div className="mt-1.5 text-2xl font-extrabold text-white tabular-nums">
                    {targetStudents.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <CalendarClock className="h-3.5 w-3.5 text-amber-400" />
                    <span>Sprint Duration</span>
                  </div>
                  <div className="mt-1.5 text-2xl font-extrabold text-white tabular-nums">
                    {telemetry.recommendedWeeks} Weeks
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Handshake className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Core Ops Leads Assigned</span>
                  </div>
                  <div className="mt-1.5 text-2xl font-extrabold text-white tabular-nums">
                    {telemetry.dedicatedCoreLeads} Leads
                  </div>
                </div>
              </div>

              {/* Included Deliverables List */}
              <div className="mt-6">
                <div className="mb-3 text-xs font-bold tracking-wider text-zinc-300 uppercase">
                  Included{' '}
                  {entityType === 'brand'
                    ? 'Corporate Sponsor Deliverables'
                    : 'University Chapter Deliverables'}
                </div>
                <ul className="space-y-2.5">
                  {coreDeliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-zinc-950/50 p-3 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expandable Proposal Brief Preview */}
              <AnimatePresence>
                {showBriefPreview && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-5 overflow-hidden"
                  >
                    <div className="rounded-2xl border border-amber-400/30 bg-zinc-950 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                          Generated Partnership Brief
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowBriefPreview(false)}
                          className="text-xs text-zinc-400 hover:text-white"
                        >
                          Hide
                        </button>
                      </div>
                      <pre className="max-h-44 overflow-y-auto font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-zinc-300">
                        {proposalBriefText}
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:border-amber-400/50 hover:bg-amber-400/10"
                >
                  {copiedBrief ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">Proposal Brief Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-amber-400" />
                      <span>Generate & Copy Brief</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowBriefPreview((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-3.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                >
                  <FileText className="h-4 w-4 text-zinc-400" />
                  <span>{showBriefPreview ? 'Hide Brief' : 'Preview Brief'}</span>
                </button>
              </div>

              <a
                href={whatsappBriefHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(245,158,11,0.25)] transition-all hover:bg-amber-300"
              >
                <span>Connect with InteractUp Partnerships Desk</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}