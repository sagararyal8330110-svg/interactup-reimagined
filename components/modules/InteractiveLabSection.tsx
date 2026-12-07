'use client';

import React, { useState } from 'react';
import {
  Award,
  Building2,
  Calendar,
  Check,
  Copy,
  Flame,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trophy,
  Users,
} from 'lucide-react';

type LabTab = 'streak' | 'simulator' | 'summits' | 'committee';

const STREAK_LEVELS = [
  { level: 0, title: 'Newcomer', badge: 'Entry Cohort', winsRequired: 0 },
  { level: 1, title: 'Bronze 2', badge: 'Bronze Medal Level 2', winsRequired: 1 },
  { level: 2, title: 'Bronze 1', badge: 'Bronze Medal Level 1', winsRequired: 2 },
  { level: 3, title: 'Silver 2', badge: 'Silver Medal Level 2', winsRequired: 3 },
  { level: 4, title: 'Silver 1', badge: 'Silver Medal Level 1', winsRequired: 4 },
  { level: 5, title: 'Gold 2', badge: 'Gold Medal Level 2', winsRequired: 5 },
  { level: 6, title: 'Gold 1 (Max)', badge: 'Verified Sovereign Certificate', winsRequired: 6 },
];

const SUMMITS_LIST = [
  {
    id: 'jam-clash',
    badge: 'ACTIVE COMPETITION',
    title: 'JAM 2.0 Impromptu Speaking Clash',
    date: 'Every Saturday • 6:00 PM IST',
    format: '60-Second Live Stage Rounds',
    spots: '48 Open Slots',
  },
  {
    id: 'mind-nutrients',
    badge: 'INVITE-ONLY BATCH',
    title: 'Mind Nutrients Peer Casing Sprint',
    date: 'Sundays • 11:00 AM IST',
    format: '6-Builder Valuation & Strategy Pods',
    spots: '18 Open Slots',
  },
  {
    id: 'wellness-mixer',
    badge: 'WELLNESS CIRCLE',
    title: 'Connect Circle Sanctuary & Peer Mixer',
    date: 'Wednesdays • 8:00 PM IST',
    format: 'Zero-Judgment Burnout & Balance Table',
    spots: 'Open to All Chapters',
  },
  {
    id: 'global-summit',
    badge: 'INTERNATIONAL BRIDGE',
    title: 'Cairo & Riyadh Youth Leadership Forum',
    date: 'Q3 2026 Delegate Cohort',
    format: 'Cross-Border Policy & Startup Immersion',
    spots: '25 Delegate Passes',
  },
];

const CORE_COMMITTEE = [
  { name: 'Megha', role: 'President', trait: 'Energetic | People-oriented | Cultivated mind', pts: 250 },
  { name: 'Nayna', role: 'General Secretary', trait: 'Stoic | Levelheaded optimistic voice', pts: 250 },
  { name: 'Farahan', role: 'Core Member', trait: 'Curious Initiator | Vocal Visionary', pts: 110 },
  { name: 'Sai', role: 'Core Member', trait: 'Meticulous Planner | Operational Anchor', pts: 80 },
  { name: 'Ananya', role: 'Core Member', trait: 'Eloquent Communicator | Community Builder', pts: 80 },
  { name: 'Somyaditya', role: 'Core Member', trait: 'Proactive Networker | Growth Catalyst', pts: 65 },
  { name: 'Nishita', role: 'Core Member', trait: 'Driven Dreamer | Articulate Organizer', pts: 60 },
  { name: 'Deven', role: 'Core Member', trait: 'Resourceful Strategist | Collaborator', pts: 50 },
  { name: 'Vedika', role: 'Core Member', trait: 'Empathetic Mentor | Creative Thinker', pts: 35 },
];

export default function InteractiveLabSection() {
  const [activeTab, setActiveTab] = useState<LabTab>('streak');

  // 1. Streak Simulator State
  const [streakRank, setStreakRank] = useState(2);
  const [streakStatus, setStreakStatus] = useState<'ACTIVE' | 'PAUSED'>('ACTIVE');
  const [feedMessage, setFeedMessage] = useState(
    'Streak active at Bronze 1! Win a match to climb to Silver 2 — or test a loss to see our Loss-Protected Lock.'
  );
  const [copiedPost, setCopiedPost] = useState(false);

  // 2. Partnership Simulator State
  const [partnerType, setPartnerType] = useState<'brand' | 'college'>('brand');
  const [campusCount, setCampusCount] = useState(12);
  const [studentReach, setStudentReach] = useState(2500);
  const [copiedProposal, setCopiedProposal] = useState(false);

  // 3. Summits & Delegate Pass State
  const [selectedSummit, setSelectedSummit] = useState(SUMMITS_LIST[0]);
  const [delegateName, setDelegateName] = useState('');
  const [delegateOrg, setDelegateOrg] = useState('');
  const [issuedPassId, setIssuedPassId] = useState<string | null>(null);

  const currentRankObj = STREAK_LEVELS[streakRank];

  const handleWinMatch = () => {
    const nextRank = Math.min(STREAK_LEVELS.length - 1, streakRank + 1);
    setStreakRank(nextRank);
    setStreakStatus('ACTIVE');
    setFeedMessage(
      nextRank === STREAK_LEVELS.length - 1
        ? 'MAX RANK UNLOCKED! Gold 1 Verified Sovereign Certificate & LinkedIn ID issued.'
        : `Victory logged! Promoted to ${STREAK_LEVELS[nextRank].title} (${STREAK_LEVELS[nextRank].badge}).`
    );
  };

  const handleLoseMatch = () => {
    setStreakStatus('PAUSED');
    setFeedMessage(
      `Match lost — Streak PAUSED at ${currentRankObj.title}! Your rank did NOT reset. Next win resumes from Level ${streakRank}.`
    );
  };

  const handleResetStreak = () => {
    setStreakRank(0);
    setStreakStatus('ACTIVE');
    setFeedMessage('Simulator reset to Newcomer. Win soft-skill rounds to climb the ladder.');
  };

  const linkedinPostText = `Just hit ${currentRankObj.title} (${currentRankObj.badge}) on @InteractUp's Loss-Protected Certificate Streak Ladder! 🚀\n\nPracticing 60-second impromptu speaking & peer case sprints alongside 5,000+ student builders across 45+ Indian campuses.\n\n#InteractUp #PublicSpeaking #YouthLeadership #StudentBuilders`;

  const copyLinkedInPost = () => {
    navigator.clipboard.writeText(linkedinPostText);
    setCopiedPost(true);
    setTimeout(() => setCopiedPost(false), 2000);
  };

  const proposalBrief =
    partnerType === 'brand'
      ? `INTERACTUP BRAND ACTIVATION BRIEF\n• Target Footprint: ${campusCount} Premier Campus Chapters (${studentReach.toLocaleString()}+ Student Builders)\n• Format: Co-branded Case Competition + JAM 2.0 Speaking Showcase\n• Deliverables: Direct student hiring pipeline, live campus booth, digital leaderboard branding & verified post-event impact telemetry.`
      : `INTERACTUP UNIVERSITY CHAPTER CHARTER\n• Institution Cohort Size: ${studentReach.toLocaleString()}+ Students across ${campusCount} Departments\n• Format: Official Campus Chapter + Weekly Speak Booth & Mind Nutrients Circles\n• Deliverables: Zero-cost student leadership training, national summit delegate seats & verified placement-readiness certificates.`;

  const copyProposalBrief = () => {
    navigator.clipboard.writeText(proposalBrief);
    setCopiedProposal(true);
    setTimeout(() => setCopiedProposal(false), 2000);
  };

  const handleIssuePass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!delegateName.trim()) return;
    const code = `IUP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setIssuedPassId(code);
  };

  return (
    <div className="space-y-8">
      {/* Neo-Brutalist Module Switcher Bar */}
      <div className="flex flex-wrap gap-3">
        {[
          { id: 'streak', label: '01. Streak Ladder & LinkedIn Studio', icon: Flame },
          { id: 'simulator', label: '02. Brand & College Simulator', icon: Building2 },
          { id: 'summits', label: '03. Summits & Delegate Pass', icon: Ticket },
          { id: 'committee', label: '04. 2026–2027 Core Committee', icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as LabTab)}
              className={`px-5 py-3 font-cabinet text-base font-extrabold border-2 border-black rounded-xl flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-black text-[#ffe17c] translate-x-[3px] translate-y-[3px] shadow-none'
                  : 'bg-white text-black shadow-nb-4 hover:bg-[#ffe17c]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: LOSS-PROTECTED STREAK SIMULATOR & LINKEDIN GENERATOR */}
      {activeTab === 'streak' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#ffe17c] border-2 border-black rounded-2xl p-6 sm:p-8 shadow-nb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <span className="px-3 py-1 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase">
                  PAUSES ON LOSS • NEVER RESETS
                </span>
                <h3 className="font-cabinet text-3xl font-extrabold text-black mt-2">
                  Certificate Streak Simulator
                </h3>
              </div>
              <div
                className={`px-4 py-2 border-2 border-black rounded-xl font-extrabold text-xs uppercase ${
                  streakStatus === 'ACTIVE'
                    ? 'bg-[#28c840] text-black'
                    : 'bg-[#ff5f57] text-white'
                }`}
              >
                STATUS: {streakStatus}
              </div>
            </div>

            {/* 7-Step Ladder */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
              {STREAK_LEVELS.map((item) => {
                const unlocked = item.level <= streakRank;
                const current = item.level === streakRank;
                return (
                  <div
                    key={item.level}
                    className={`p-3 border-2 border-black rounded-xl flex items-center justify-between ${
                      current
                        ? 'bg-black text-[#ffe17c] shadow-nb-4'
                        : unlocked
                        ? 'bg-[#b7c6c2] text-black'
                        : 'bg-white text-black/60'
                    }`}
                  >
                    <div>
                      <div className="font-cabinet font-extrabold text-base">{item.title}</div>
                      <div className="text-xs font-bold opacity-85">{item.badge}</div>
                    </div>
                    {unlocked ? (
                      <Award className="w-5 h-5 shrink-0" />
                    ) : (
                      <span className="text-xs font-extrabold px-2 py-0.5 border border-black rounded">
                        LVL {item.level}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Simulation Feed */}
            <div className="bg-white border-2 border-black rounded-xl p-4 mb-6 font-bold text-sm text-black">
              {feedMessage}
            </div>

            {/* Push Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleWinMatch}
                className="nb-push-black px-5 py-3 font-bold text-sm flex items-center gap-2"
              >
                <Trophy className="w-4 h-4 text-[#ffe17c]" /> Win Speaking Match (+1 Rank)
              </button>
              <button
                type="button"
                onClick={handleLoseMatch}
                className="nb-push-white px-5 py-3 font-bold text-sm flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" /> Test Loss (Pause Streak)
              </button>
              <button
                type="button"
                onClick={handleResetStreak}
                className="px-4 py-3 bg-white border-2 border-black rounded-xl font-bold text-sm hover:bg-[#b7c6c2] flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> Reset
              </button>
            </div>
          </div>

          {/* Right 5 cols: Viral LinkedIn Portfolio Builder */}
          <div className="lg:col-span-5 bg-[#171e19] text-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-nb-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#b7c6c2] text-black border-2 border-black rounded-full text-xs font-extrabold uppercase mb-4">
                <Share2 className="w-3.5 h-3.5" /> VIRAL LINKEDIN BUILDER
              </div>
              <h3 className="font-cabinet text-3xl font-extrabold text-white mb-2">
                Instant Credential Post
              </h3>
              <p className="text-sm text-[#b7c6c2] mb-5">
                Every rank on the InteractUp ladder generates a verified database ID ready for resumes and LinkedIn showcases.
              </p>

              <div className="bg-white text-black border-2 border-black rounded-xl p-4 text-sm font-medium whitespace-pre-line mb-5 shadow-nb-4">
                {linkedinPostText}
              </div>
            </div>

            <button
              type="button"
              onClick={copyLinkedInPost}
              className="nb-push-yellow w-full py-3.5 px-5 font-extrabold text-sm flex items-center justify-center gap-2"
            >
              {copiedPost ? (
                <>
                  <Check className="w-4 h-4" /> Copied LinkedIn Showcase!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Copy Verified LinkedIn Post
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: BRAND & COLLEGE PARTNERSHIP SIMULATOR */}
      {activeTab === 'simulator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-nb-8">
            <span className="px-3 py-1 bg-[#b7c6c2] border-2 border-black rounded-full text-xs font-extrabold uppercase">
              LIVE REACH & DELIVERABLE CONFIGURATOR
            </span>
            <h3 className="font-cabinet text-3xl font-extrabold text-black mt-3 mb-6">
              Configure Your Campus Impact
            </h3>

            {/* Entity Toggle */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => setPartnerType('brand')}
                className={`py-3 px-4 font-extrabold text-sm border-2 border-black rounded-xl ${
                  partnerType === 'brand'
                    ? 'bg-black text-[#ffe17c]'
                    : 'bg-[#ffe17c] text-black shadow-nb-4'
                }`}
              >
                Corporate Brand / Sponsor
              </button>
              <button
                type="button"
                onClick={() => setPartnerType('college')}
                className={`py-3 px-4 font-extrabold text-sm border-2 border-black rounded-xl ${
                  partnerType === 'college'
                    ? 'bg-black text-[#ffe17c]'
                    : 'bg-[#ffe17c] text-black shadow-nb-4'
                }`}
              >
                College / University Chapter
              </button>
            </div>

            {/* Sliders */}
            <div className="space-y-5 mb-6">
              <div className="bg-[#ffe17c] border-2 border-black rounded-xl p-4">
                <div className="flex justify-between font-extrabold text-sm mb-2">
                  <span>{partnerType === 'brand' ? 'Target Campus Chapters' : 'Academic Departments'}</span>
                  <span className="px-2.5 py-0.5 bg-white border-2 border-black rounded-lg">
                    {campusCount} {partnerType === 'brand' ? 'Campuses' : 'Depts'}
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={45}
                  value={campusCount}
                  onChange={(e) => setCampusCount(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              <div className="bg-[#b7c6c2] border-2 border-black rounded-xl p-4">
                <div className="flex justify-between font-extrabold text-sm mb-2">
                  <span>Active Student Builder Reach</span>
                  <span className="px-2.5 py-0.5 bg-white border-2 border-black rounded-lg">
                    {studentReach.toLocaleString()}+ Students
                  </span>
                </div>
                <input
                  type="range"
                  min={300}
                  max={5000}
                  step={100}
                  value={studentReach}
                  onChange={(e) => setStudentReach(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white border-2 border-black rounded-xl p-3 shadow-nb-4">
                <div className="font-cabinet text-2xl font-extrabold">{campusCount * 3}</div>
                <div className="text-xs font-bold">Live Showcases</div>
              </div>
              <div className="bg-white border-2 border-black rounded-xl p-3 shadow-nb-4">
                <div className="font-cabinet text-2xl font-extrabold">98%</div>
                <div className="text-xs font-bold">Engagement Rate</div>
              </div>
              <div className="bg-white border-2 border-black rounded-xl p-3 shadow-nb-4">
                <div className="font-cabinet text-2xl font-extrabold">
                  {Math.round(studentReach * 0.42).toLocaleString()}
                </div>
                <div className="text-xs font-bold">Certified Leads</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#ffe17c] border-2 border-black rounded-2xl p-6 sm:p-8 shadow-nb-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5" /> INSTANT PARTNERSHIP CHARTER
              </div>
              <h3 className="font-cabinet text-3xl font-extrabold text-black mb-3">
                Generated Proposal Brief
              </h3>
              <pre className="bg-white border-2 border-black rounded-xl p-4 text-sm font-satoshi font-bold text-black whitespace-pre-wrap shadow-nb-4 mb-6">
                {proposalBrief}
              </pre>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyProposalBrief}
                className="nb-push-black flex-1 py-3.5 px-5 font-extrabold text-sm flex items-center justify-center gap-2"
              >
                {copiedProposal ? (
                  <>
                    <Check className="w-4 h-4 text-[#ffe17c]" /> Proposal Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#ffe17c]" /> Copy Proposal Brief
                  </>
                )}
              </button>
              <a
                href="https://forms.gle/EJ5njy2RpcLyCZdo7"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-push-white py-3.5 px-5 font-extrabold text-sm flex items-center justify-center"
              >
                Launch Official Partner Form ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COMPETITIONS, SUMMITS & INSTANT DELEGATE PASS */}
      {activeTab === 'summits' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUMMITS_LIST.map((summit) => {
              const isSelected = selectedSummit.id === summit.id;
              return (
                <div
                  key={summit.id}
                  onClick={() => {
                    setSelectedSummit(summit);
                    setIssuedPassId(null);
                  }}
                  className={`cursor-pointer border-2 border-black rounded-2xl p-5 transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#ffe17c] shadow-nb-8'
                      : 'bg-white shadow-nb-4 hover:bg-[#b7c6c2]'
                  }`}
                >
                  <div>
                    <span className="inline-block px-3 py-1 bg-black text-[#ffe17c] text-xs font-extrabold rounded-full mb-3">
                      {summit.badge}
                    </span>
                    <h4 className="font-cabinet text-xl font-extrabold text-black mb-2">
                      {summit.title}
                    </h4>
                    <p className="text-xs font-bold text-black/80 flex items-center gap-1.5 mb-1">
                      <Calendar className="w-3.5 h-3.5" /> {summit.date}
                    </p>
                    <p className="text-xs font-bold text-black/80">{summit.format}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t-2 border-black flex items-center justify-between text-xs font-extrabold">
                    <span>{summit.spots}</span>
                    <span>{isSelected ? 'SELECTED ✓' : 'SELECT →'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-[#171e19] text-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-nb-8">
            <span className="px-3 py-1 bg-[#ffe17c] text-black border-2 border-black rounded-full text-xs font-extrabold uppercase">
              INSTANT DELEGATE PASS GENERATOR
            </span>
            <h3 className="font-cabinet text-2xl font-extrabold text-white mt-3 mb-1">
              {selectedSummit.title}
            </h3>
            <p className="text-xs font-bold text-[#b7c6c2] mb-5">{selectedSummit.date}</p>

            <form onSubmit={handleIssuePass} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#b7c6c2] mb-1">
                  Builder Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={delegateName}
                  onChange={(e) => setDelegateName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full px-4 py-3 bg-white text-black border-2 border-black rounded-xl font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#b7c6c2] mb-1">
                  College / Organization
                </label>
                <input
                  type="text"
                  value={delegateOrg}
                  onChange={(e) => setDelegateOrg(e.target.value)}
                  placeholder="e.g., IIT Delhi / NMIMS Mumbai"
                  className="w-full px-4 py-3 bg-white text-black border-2 border-black rounded-xl font-bold text-sm"
                />
              </div>
              <button
                type="submit"
                className="nb-push-yellow w-full py-3.5 px-5 font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <Ticket className="w-4 h-4" /> Issue Instant Digital Delegate Pass
              </button>
            </form>

            {issuedPassId && (
              <div className="mt-5 bg-[#b7c6c2] text-black border-2 border-black rounded-xl p-4 shadow-nb-4">
                <div className="flex items-center justify-between text-xs font-extrabold uppercase border-b-2 border-black pb-2 mb-2">
                  <span>VERIFIED PASS</span>
                  <span>{issuedPassId}</span>
                </div>
                <div className="font-cabinet text-xl font-extrabold">{delegateName}</div>
                <div className="text-xs font-bold">
                  {delegateOrg || 'Independent Student Builder'} • {selectedSummit.title}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: 2026-2027 NATIONAL CORE COMMITTEE DIRECTORY */}
      {activeTab === 'committee' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_COMMITTEE.map((member, idx) => {
            const bgColors = ['bg-[#ffe17c]', 'bg-white', 'bg-[#b7c6c2]'];
            const cardBg = bgColors[idx % bgColors.length];
            return (
              <div
                key={member.name}
                className={`${cardBg} border-2 border-black rounded-2xl p-5 shadow-nb-4 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase">
                      {member.role}
                    </span>
                    <span className="px-2.5 py-1 bg-black text-[#ffe17c] rounded-lg text-xs font-extrabold">
                      {member.pts} PTS
                    </span>
                  </div>
                  <h4 className="font-cabinet text-2xl font-extrabold text-black mb-1">
                    {member.name}
                  </h4>
                  <p className="text-xs font-bold text-black/80">{member.trait}</p>
                </div>
                <div className="mt-4 pt-3 border-t-2 border-black text-xs font-extrabold uppercase tracking-wider">
                  TENURE 2026 – 2027 • @INTERACTUP
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}