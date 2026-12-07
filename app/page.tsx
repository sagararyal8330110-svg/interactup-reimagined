'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Brain,
  Briefcase,
  Check,
  Compass,
  Flame,
  Globe,
  HeartHandshake,
  Mic,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from 'lucide-react';
import CampusNetworkScene from '@/components/three/CampusNetworkScene';
import InteractiveLabSection from '@/components/modules/InteractiveLabSection';

const IMPROMPTU_TOPICS = [
  'Why vulnerability on stage beats memorized corporate scripts every single time.',
  'How peer-led accountability circles replace toxic campus competition.',
  'Building a zero-budget student startup from a college hostel room in 30 days.',
  'What Indian university classrooms miss about spontaneous leadership.',
];

const FEATURES = [
  {
    icon: Mic,
    title: '30s Impromptu Speak Booth',
    desc: 'Throw away rehearsed scripts. Practice spontaneous table topics with real-time fluency, WPM pace, and filler-word diagnostics.',
  },
  {
    icon: Flame,
    title: 'Loss-Protected Streak Ladder',
    desc: 'Losing a round pauses your rank instead of resetting it. Climb from Bronze 2 to Gold 1 and claim LinkedIn-verified certificates.',
  },
  {
    icon: Brain,
    title: 'Mind Nutrients Casing Pods',
    desc: 'Invite-only 6-builder cohorts where students decode valuation, operations, and startup frameworks and teach them in 10 minutes.',
  },
  {
    icon: Rocket,
    title: 'Builders Startup Launchpad',
    desc: 'Turn theories into live MVPs with weekly peer check-ins, co-founder matchmaking across CA/MBA/tech wings, and weekend pitch tables.',
  },
  {
    icon: HeartHandshake,
    title: 'Non-Transactional Circles',
    desc: 'Zero business-card flexing. First-year undergrads connect directly with MBA scholars, founders, and wellness circles.',
  },
  {
    icon: ShieldCheck,
    title: 'Career Vault & Governance',
    desc: 'Transparent appreciation leaderboards, official tenure offer letters, executive LORs, and lifetime alumni endowment privileges.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'I froze during every college seminar in my first year. Three weeks inside InteractUp’s JAM 2.0 Speak Booth completely eliminated my stage anxiety and helped me win my summer internship.',
    author: 'Rohan Kulkarni',
    role: 'B.Tech Sophomore • Pune Chapter',
  },
  {
    quote:
      'Unlike typical college clubs obsessed with hierarchy, InteractUp’s Mind Nutrients pods gave me a real co-founder and sharpened how I structure business cases under pressure.',
    author: 'Ananya Sharma',
    role: 'MBA Candidate & Core Member',
  },
  {
    quote:
      'Partnering with InteractUp connected our brand directly with 45+ campus chapters and 5,000+ high-agency student builders who actually show up and execute.',
    author: 'Vikramaditya Nair',
    role: 'Startup Founder & Ecosystem Mentor',
  },
];

export default function InteractUpNeoBrutalistPage() {
  // Interactive Browser Mockup Speak Booth State
  const [topicIndex, setTopicIndex] = useState(0);
  const [simRunning, setSimRunning] = useState(false);
  const [diagnosticReady, setDiagnosticReady] = useState(true);
  const [scores, setScores] = useState({ fluency: 94, wpm: 138, confidence: 96 });

  const handleRunBoothDiagnostic = () => {
    setSimRunning(true);
    setDiagnosticReady(false);
    const nextIdx = (topicIndex + 1) % IMPROMPTU_TOPICS.length;
    setTopicIndex(nextIdx);
    setTimeout(() => {
      setScores({
        fluency: 91 + ((nextIdx * 2) % 8),
        wpm: 132 + nextIdx * 5,
        confidence: 94 + (nextIdx % 5),
      });
      setSimRunning(false);
      setDiagnosticReady(true);
    }, 650);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ffe17c] text-black">
      {/* 1. FIXED NAVIGATION (top-0, h-20, #ffe17c, border-b-2 border-black) */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-[#ffe17c] border-b-2 border-black">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: 10x10 black square icon containing a #ffe17c bolt */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-black border-2 border-black rounded-lg flex items-center justify-center shadow-nb-4 group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-transform">
              <Zap className="w-5 h-5 text-[#ffe17c] fill-[#ffe17c]" />
            </div>
            <span className="font-cabinet text-2xl font-extrabold tracking-tighter text-black">
              INTERACT UP
            </span>
          </a>

          {/* Center: Horizontal links in bold Satoshi */}
          <nav className="hidden md:flex items-center gap-7 font-satoshi font-bold text-sm">
            <a href="#problem-solution" className="hover:underline decoration-2 underline-offset-4">
              Why InteractUp
            </a>
            <a href="#features" className="hover:underline decoration-2 underline-offset-4">
              Initiatives
            </a>
            <a href="#network-3d" className="hover:underline decoration-2 underline-offset-4">
              3D Campus Map
            </a>
            <a href="#interactive-lab" className="hover:underline decoration-2 underline-offset-4">
              Streak & Simulators
            </a>
            <a href="#personas" className="hover:underline decoration-2 underline-offset-4">
              Ecosystem
            </a>
          </nav>

          {/* Right: Black CTA button (2px border, hard shadow) */}
          <div className="flex items-center gap-3">
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-black text-white font-bold text-sm border-2 border-black rounded-xl shadow-nb-4 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all"
            >
              Join Free Cohort
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION (#ffe17c with 32px x 32px radial dot pattern) */}
      <section
        id="top"
        className="pt-32 pb-20 lg:pt-36 lg:pb-24 bg-yellow-dots border-b-2 border-black"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-6">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border-2 border-black rounded-full shadow-nb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-black inline-block" />
                <span className="text-xs font-extrabold tracking-wide uppercase text-black">
                  NEW: 14+ ACTIVE INITIATIVES • 45+ CAMPUSES
                </span>
              </div>

              {/* Cabinet Grotesk 8xl Heading with outlined keyword */}
              <h1 className="font-cabinet text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-tighter text-black leading-[0.94]">
                SPEAK{' '}
                <span className="text-stroke-black block sm:inline">FEARLESS.</span>{' '}
                LEAD BOLDLY.
              </h1>

              <p className="font-satoshi text-lg sm:text-xl font-medium text-black max-w-xl leading-relaxed">
                You don&apos;t have to be great to start, but you have to start to be great.
                Conquer stage fear, join 100% free wellness &amp; casing circles, and build
                lifelong peer fellowships across 5,000+ ambitious student builders[cite: 6].
              </p>

              {/* CTA Group */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#interactive-lab"
                  className="nb-push-black px-7 py-4 font-cabinet text-lg font-extrabold flex items-center gap-2"
                >
                  Launch Streak Arena <ArrowUpRight className="w-5 h-5 text-[#ffe17c]" />
                </a>
                <a
                  href="#network-3d"
                  className="nb-push-white px-7 py-4 font-cabinet text-lg font-extrabold flex items-center gap-2"
                >
                  Explore 3D Chapters
                </a>
              </div>
            </div>

            {/* Right Column: Browser Mockup Dashboard (White, 2px border, 12px hard shadow) */}
            <div className="lg:col-span-6">
              <div className="bg-white border-2 border-black rounded-2xl shadow-nb-12 overflow-hidden">
                {/* Black Browser Header Bar with 3 circles */}
                <div className="bg-black px-4 py-3.5 flex items-center justify-between border-b-2 border-black">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] inline-block" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#febc2e] inline-block" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#28c840] inline-block" />
                  </div>
                  <div className="px-3 py-1 bg-[#171e19] text-[#b7c6c2] border border-zinc-700 rounded-lg text-xs font-bold">
                    interactup.in / speak-booth-live
                  </div>
                  <span className="text-xs font-extrabold text-[#ffe17c] uppercase">30S LIVE</span>
                </div>

                {/* Browser Content Area with Sage & Charcoal internal cards */}
                <div className="p-5 sm:p-6 space-y-4 bg-white">
                  {/* Top Metric Row */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-[#b7c6c2] border-2 border-black rounded-xl p-3.5">
                      <div className="text-xs font-extrabold uppercase text-black/75">
                        ACTIVE VOICES
                      </div>
                      <div className="font-cabinet text-2xl sm:text-3xl font-extrabold text-black mt-0.5">
                        5,000+
                      </div>
                    </div>
                    <div className="bg-[#ffe17c] border-2 border-black rounded-xl p-3.5">
                      <div className="text-xs font-extrabold uppercase text-black/75">
                        ANXIETY DROP
                      </div>
                      <div className="font-cabinet text-2xl sm:text-3xl font-extrabold text-black mt-0.5">
                        98%
                      </div>
                    </div>
                    <div className="bg-[#171e19] text-white border-2 border-black rounded-xl p-3.5">
                      <div className="text-xs font-extrabold uppercase text-[#b7c6c2]">
                        SHOWCASES
                      </div>
                      <div className="font-cabinet text-2xl sm:text-3xl font-extrabold text-[#ffe17c] mt-0.5">
                        120+
                      </div>
                    </div>
                  </div>

                  {/* Interactive 30s Impromptu Speak Booth Panel */}
                  <div className="bg-[#171e19] text-white border-2 border-black rounded-xl p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 bg-[#ffe17c] text-black text-xs font-extrabold rounded-md uppercase">
                        IMPROMPTU SPEAK BOOTH
                      </span>
                      <span className="text-xs font-bold text-[#b7c6c2]">
                        {simRunning ? 'ANALYZING WAVEFORM...' : 'DIAGNOSTIC READY'}
                      </span>
                    </div>

                    <p className="font-cabinet text-lg sm:text-xl font-extrabold text-white leading-snug mb-4">
                      &ldquo;{IMPROMPTU_TOPICS[topicIndex]}&rdquo;
                    </p>

                    {diagnosticReady && (
                      <div className="grid grid-cols-3 gap-2.5 mb-4">
                        <div className="bg-[#272727] border border-zinc-600 rounded-lg p-2.5">
                          <div className="text-[11px] font-bold text-[#b7c6c2]">FLUENCY</div>
                          <div className="font-cabinet text-xl font-extrabold text-[#ffe17c]">
                            {scores.fluency}%
                          </div>
                        </div>
                        <div className="bg-[#272727] border border-zinc-600 rounded-lg p-2.5">
                          <div className="text-[11px] font-bold text-[#b7c6c2]">PACE (WPM)</div>
                          <div className="font-cabinet text-xl font-extrabold text-white">
                            {scores.wpm}
                          </div>
                        </div>
                        <div className="bg-[#272727] border border-zinc-600 rounded-lg p-2.5">
                          <div className="text-[11px] font-bold text-[#b7c6c2]">CONFIDENCE</div>
                          <div className="font-cabinet text-xl font-extrabold text-[#b7c6c2]">
                            {scores.confidence}%
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleRunBoothDiagnostic}
                      className="nb-push-yellow w-full py-2.5 px-4 font-extrabold text-sm flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4 fill-black" />
                      {simRunning ? 'Generating New Prompt...' : 'Simulate Next 30s Topic & Score'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOCIAL PROOF MARQUEE (#171e19, border-b-2 border-black) */}
      <section className="bg-[#171e19] border-b-2 border-black py-5 overflow-hidden">
        <div className="animate-nb-marquee flex items-center gap-12">
          {[
            '45+ PREMIER CAMPUS CHAPTERS',
            '•',
            'CAIRO YOUTH SUMMIT',
            '•',
            'RIYADH GLOBAL BRIDGE',
            '•',
            'JAM 2.0 SPEAKING CLASH',
            '•',
            'MIND NUTRIENTS CASING LAB',
            '•',
            '15,000+ PEER CONNECTIONS',
            '•',
            '45+ PREMIER CAMPUS CHAPTERS',
            '•',
            'CAIRO YOUTH SUMMIT',
            '•',
            'RIYADH GLOBAL BRIDGE',
            '•',
            'JAM 2.0 SPEAKING CLASH',
            '•',
            'MIND NUTRIENTS CASING LAB',
            '•',
            '15,000+ PEER CONNECTIONS',
          ].map((item, idx) => (
            <span
              key={idx}
              className="font-cabinet text-2xl sm:text-3xl font-extrabold tracking-tight text-[#b7c6c2] opacity-50 whitespace-nowrap"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 4. PROBLEM VS SOLUTION (White background, two large 3xl-rounded cards side-by-side) */}
      <section id="problem-solution" className="bg-white py-20 lg:py-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="px-3.5 py-1 bg-[#b7c6c2] border-2 border-black rounded-full text-xs font-extrabold uppercase">
              THE ECOSYSTEM SHIFT
            </span>
            <h2 className="font-cabinet text-4xl sm:text-6xl font-extrabold tracking-tighter text-black mt-3">
              Ditch Transactional Clubs. Build Real Voice.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Card A (Problem): #f4f4f5, 2px dashed gray border, 70% opacity */}
            <div className="bg-[#f4f4f5] border-2 border-dashed border-zinc-400 opacity-70 rounded-3xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 bg-white border-2 border-zinc-400 rounded-full text-xs font-extrabold uppercase text-zinc-700 mb-4">
                  THE OLD CAMPUS REALITY
                </span>
                <h3 className="font-cabinet text-3xl font-extrabold text-zinc-800 mb-6">
                  Why Traditional Student Societies Fail Builders
                </h3>
                <ul className="space-y-4 font-bold text-zinc-700">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-zinc-300 border border-zinc-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-zinc-700" />
                    </span>
                    <span>
                      High-anxiety stage environments where nervous first-timers get sidelined
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-zinc-300 border border-zinc-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-zinc-700" />
                    </span>
                    <span>
                      Transactional LinkedIn card-swapping instead of genuine peer mentorship
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-zinc-300 border border-zinc-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-zinc-700" />
                    </span>
                    <span>
                      Punitive streaks that wipe your entire progress after one busy exam week
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-zinc-300 border border-zinc-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-4 h-4 text-zinc-700" />
                    </span>
                    <span>
                      Siloed campus clubs disconnected from national founders &amp; global summits
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card B (Solution): #ffe17c, 2px solid black border, 8px hard shadow */}
            <div className="bg-[#ffe17c] border-2 border-black shadow-nb-8 rounded-3xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase text-black mb-4">
                  THE INTERACTUP SANCTUARY
                </span>
                <h3 className="font-cabinet text-3xl font-extrabold text-black mb-6">
                  Where Nervous Talkers Become National Leaders
                </h3>
                <ul className="space-y-4 font-bold text-black">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-black border-2 border-black flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-[#ffe17c]" />
                    </span>
                    <span>
                      2-minute spontaneous table topics with instant, loving peer feedback (98% anxiety drop)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-black border-2 border-black flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-[#ffe17c]" />
                    </span>
                    <span>
                      100% free, zero-jealousy fellowship connecting undergrads, MBA scholars &amp; founders
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-black border-2 border-black flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-[#ffe17c]" />
                    </span>
                    <span>
                      Loss-Protected Certificate Streak Ladder that pauses on loss and never resets rank
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-black border-2 border-black flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-[#ffe17c]" />
                    </span>
                    <span>
                      45+ interconnected Indian campus chapters + Cairo &amp; Riyadh youth leadership bridges
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE GRID (#ffe17c, border-y-2 border-black, 3-col white cards, 16x16 #b7c6c2 icon box turning #ffe17c on hover) */}
      <section id="features" className="bg-yellow-dots border-b-2 border-black py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="px-3.5 py-1 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase">
                6 CORE ARENAS
              </span>
              <h2 className="font-cabinet text-4xl sm:text-6xl font-extrabold tracking-tighter text-black mt-3">
                Built for High-Agency Youth.
              </h2>
            </div>
            <p className="font-satoshi font-bold text-black max-w-md">
              Every module is engineered to transform stage hesitation into structured thinking,
              startup execution, and verifiable career proof.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group bg-white border-2 border-black rounded-2xl p-7 shadow-nb-4 hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* 16x16 (w-16 h-16) icon box in #b7c6c2 that turns #ffe17c on hover */}
                    <div className="w-16 h-16 bg-[#b7c6c2] group-hover:bg-[#ffe17c] border-2 border-black rounded-xl flex items-center justify-center mb-6 transition-colors">
                      <Icon className="w-8 h-8 text-black" />
                    </div>
                    <h3 className="font-cabinet text-2xl font-extrabold text-black mb-3">
                      {feat.title}
                    </h3>
                    <p className="font-satoshi text-sm font-medium text-black/85 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE 3D NETWORK & SIMULATOR LABS (White background) */}
      <section id="network-3d" className="bg-white py-20 lg:py-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* 3D Campus & Global Network */}
          <div>
            <div className="mb-10">
              <span className="px-3.5 py-1 bg-[#ffe17c] border-2 border-black rounded-full text-xs font-extrabold uppercase">
                INTERACTIVE WEBGL TELEMETRY
              </span>
              <h2 className="font-cabinet text-4xl sm:text-6xl font-extrabold tracking-tighter text-black mt-3">
                45+ Campus Chapters. Global Bridges.
              </h2>
            </div>
            <CampusNetworkScene />
          </div>

          {/* Streak Simulator, Brand/College Simulator, Summits & Core Committee */}
          <div id="interactive-lab" className="pt-8 border-t-2 border-black">
            <div className="mb-10">
              <span className="px-3.5 py-1 bg-[#b7c6c2] border-2 border-black rounded-full text-xs font-extrabold uppercase">
                HANDS-ON ECOSYSTEM SIMULATORS
              </span>
              <h2 className="font-cabinet text-4xl sm:text-6xl font-extrabold tracking-tighter text-black mt-3">
                Test Streaks, Partnerships &amp; Passes.
              </h2>
            </div>
            <InteractiveLabSection />
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS (#171e19 dark mode section, 3-step horizontal flow with 24x24 circles & #272727 line) */}
      <section className="bg-[#171e19] text-white py-20 lg:py-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3.5 py-1 bg-[#ffe17c] text-black border-2 border-black rounded-full text-xs font-extrabold uppercase">
              3-STEP GROWTH ENGINE
            </span>
            <h2 className="font-cabinet text-4xl sm:text-6xl font-extrabold tracking-tighter text-white mt-4">
              How InteractUp Accelerates You.
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Horizontal connecting line (#272727) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-[#272727] z-0"
            />

            {[
              {
                step: '01',
                title: 'Join a Circle & Speak',
                desc: 'Enter our 100% free WhatsApp & campus circles. Step into a 60-second JAM speaking round or weekend wellness table.',
                borderClass: 'border-[#b7c6c2] text-[#b7c6c2]',
              },
              {
                step: '02',
                title: 'Climb Protected Streaks',
                desc: 'Win impromptu debates and Mind Nutrients case sprints. Even if you lose a round, your streak pauses safely.',
                borderClass: 'border-[#ffe17c] text-[#ffe17c]',
              },
              {
                step: '03',
                title: 'Unlock Vault & Summits',
                desc: 'Convert streaks into LinkedIn-verified certificates, startup co-founder matches, and national summit passes.',
                borderClass: 'border-white text-white',
              },
            ].map((item) => (
              <div key={item.step} className="relative z-10 flex flex-col items-center text-center">
                {/* Large 24x24 (w-24 h-24) circle with 4px colored glow border */}
                <div
                  className={`w-24 h-24 rounded-full bg-[#171e19] border-4 ${item.borderClass} flex items-center justify-center font-cabinet text-3xl font-extrabold mb-6`}
                >
                  {item.step}
                </div>
                <h3 className="font-cabinet text-2xl font-extrabold text-white mb-3">
                  {item.title}
                </h3>
                <p className="font-satoshi text-sm font-medium text-[#b7c6c2] max-w-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. USE CASE PERSONAS (White background, 3-column bento-style grid) */}
      <section id="personas" className="bg-white py-20 lg:py-24 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="px-3.5 py-1 bg-[#ffe17c] border-2 border-black rounded-full text-xs font-extrabold uppercase">
              MULTI-STAKEHOLDER VALUE
            </span>
            <h2 className="font-cabinet text-4xl sm:text-6xl font-extrabold tracking-tighter text-black mt-3">
              One Ecosystem. Every Ambition.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Card 1: Sage (#b7c6c2) */}
            <div className="bg-[#b7c6c2] border-2 border-black rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 bg-white text-black border-2 border-black rounded-full text-xs font-extrabold uppercase mb-5">
                  STUDENTS &amp; BUILDERS
                </span>
                <h3 className="font-cabinet text-3xl font-extrabold text-black mb-4">
                  Master Speaking &amp; Land Dream Placements
                </h3>
                <p className="font-satoshi text-sm font-bold text-black/85 leading-relaxed mb-6">
                  Conquer public speaking fear, sharpen unstructured GD &amp; case interview
                  storytelling, and earn verified credentials without paying a rupee.
                </p>
              </div>
              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-push-white w-full py-3 px-4 font-extrabold text-sm text-center"
              >
                Join Student Circle →
              </a>
            </div>

            {/* Card 2: Yellow (#ffe17c) with 8px hard shadow */}
            <div className="bg-[#ffe17c] border-2 border-black rounded-2xl p-8 shadow-nb-8 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 bg-white text-black border-2 border-black rounded-full text-xs font-extrabold uppercase mb-5">
                  COLLEGES &amp; UNIVERSITIES
                </span>
                <h3 className="font-cabinet text-3xl font-extrabold text-black mb-4">
                  Launch an Official Campus Chapter
                </h3>
                <p className="font-satoshi text-sm font-bold text-black/85 leading-relaxed mb-6">
                  Plug your institution into a 45+ campus network with turnkey debate leagues,
                  placement-readiness bootcamps, and National Core Committee mentorship.
                </p>
              </div>
              <a
                href="https://forms.gle/EJ5njy2RpcLyCZdo7"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-push-black w-full py-3 px-4 font-extrabold text-sm text-center"
              >
                Start Campus Chapter →
              </a>
            </div>

            {/* Card 3: Dark Gray (#272727) with white text */}
            <div className="bg-[#272727] text-white border-2 border-black rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 bg-white text-black border-2 border-black rounded-full text-xs font-extrabold uppercase mb-5">
                  BRANDS, FOUNDERS &amp; COMMUNITIES
                </span>
                <h3 className="font-cabinet text-3xl font-extrabold text-white mb-4">
                  Co-Host Summits &amp; Hire Top Talent
                </h3>
                <p className="font-satoshi text-sm font-medium text-[#b7c6c2] leading-relaxed mb-6">
                  Sponsor national case competitions, run high-signal campus activations across
                  5,000+ builders, and recruit vetted student leaders[cite: 6].
                </p>
              </div>
              <a
                href="https://wa.me/918383848516"
                target="_blank"
                rel="noopener noreferrer"
                className="nb-push-yellow w-full py-3 px-4 font-extrabold text-sm text-center"
              >
                Partner With InteractUp →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS (Background #b7c6c2, 3 white cards with asymmetric corners & #ffbc2e 5-star rating) */}
      <section className="bg-[#b7c6c2] border-b-2 border-black py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="px-3.5 py-1 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase">
              PROOF FROM THE ARENA
            </span>
            <h2 className="font-cabinet text-4xl sm:text-6xl font-extrabold tracking-tighter text-black mt-3">
              Voices That Found Their Stage.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                className="bg-white border-2 border-black nb-testimonial-card p-8 shadow-nb-4 flex flex-col justify-between"
              >
                <div>
                  {/* 5-star rating in #ffbc2e yellow */}
                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-[#ffbc2e] fill-[#ffbc2e] stroke-black stroke-[1.5]"
                      />
                    ))}
                  </div>
                  <p className="font-satoshi text-base font-bold text-black leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-black">
                  <div className="font-cabinet text-xl font-extrabold text-black">{item.author}</div>
                  <div className="text-xs font-bold text-black/75">{item.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA (#ffe17c with radial dots) & 4-COLUMN FOOTER (#171e19) */}
      <section className="bg-yellow-dots border-b-2 border-black py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase shadow-nb-4 mb-6">
            100% FREE PEER ECOSYSTEM • ZERO GATEKEEPING
          </span>
          <h2 className="font-cabinet text-5xl sm:text-7xl font-extrabold tracking-tighter text-black leading-[0.95] mb-6">
            READY TO TAKE THE STAGE?
          </h2>
          <p className="font-satoshi text-lg sm:text-xl font-bold text-black max-w-2xl mx-auto mb-10">
            Step into your first 60-second speaking round, join a weekend Mind Nutrients pod, or
            launch an official InteractUp chapter at your university.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noopener noreferrer"
              className="nb-push-black px-8 py-4 font-cabinet text-xl font-extrabold"
            >
              Join WhatsApp Community ↗
            </a>
            <a
              href="https://forms.gle/EJ5njy2RpcLyCZdo7"
              target="_blank"
              rel="noopener noreferrer"
              className="nb-push-white px-8 py-4 font-cabinet text-xl font-extrabold"
            >
              Partner / Start a Chapter
            </a>
          </div>
        </div>
      </section>

      {/* 4-COLUMN FOOTER (#171e19) */}
      <footer className="bg-[#171e19] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b-2 border-[#272727]">
            {/* Col 1: Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#ffe17c] border-2 border-black rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-black fill-black" />
                </div>
                <span className="font-cabinet text-2xl font-extrabold tracking-tighter text-white">
                  INTERACT UP
                </span>
              </div>
              <p className="text-sm text-[#b7c6c2] leading-relaxed">
                A global community of 5,000+ student builders and creative minds upskilling,
                speaking fearlessly, and growing beyond limits.
              </p>
              {/* Social icons: 10x10 squares (#272727) with light gray borders that turn Yellow/Black on hover */}
              <div className="flex items-center gap-3 pt-2">
                {[
                  { label: 'WA', href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0', icon: Globe },
                  { label: 'SP', href: '#top', icon: Mic },
                  { label: 'CM', href: '#interactive-lab', icon: Users },
                  { label: 'AW', href: '#interactive-lab', icon: Award },
                ].map((soc) => {
                  const Icon = soc.icon;
                  return (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target={soc.href.startsWith('http') ? '_blank' : undefined}
                      rel={soc.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="w-10 h-10 bg-[#272727] border border-zinc-400 text-white hover:bg-[#ffe17c] hover:text-black hover:border-black flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Col 2: Arenas */}
            <div>
              <h4 className="font-cabinet text-lg font-extrabold text-[#ffe17c] mb-4">
                Core Arenas
              </h4>
              <ul className="space-y-2.5 text-sm text-[#b7c6c2]">
                <li>
                  <a href="#top" className="hover:text-[#ffe17c]">
                    30s Impromptu Speak Booth
                  </a>
                </li>
                <li>
                  <a href="#interactive-lab" className="hover:text-[#ffe17c]">
                    Certificate Streak Ladder
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#ffe17c]">
                    Mind Nutrients Casing Pods
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-[#ffe17c]">
                    Builders Startup Launchpad
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Network */}
            <div>
              <h4 className="font-cabinet text-lg font-extrabold text-[#ffe17c] mb-4">
                National Network
              </h4>
              <ul className="space-y-2.5 text-sm text-[#b7c6c2]">
                <li>
                  <a href="#network-3d" className="hover:text-[#ffe17c]">
                    45+ Indian Campus Chapters
                  </a>
                </li>
                <li>
                  <a href="#network-3d" className="hover:text-[#ffe17c]">
                    Cairo &amp; Riyadh Bridges
                  </a>
                </li>
                <li>
                  <a href="#interactive-lab" className="hover:text-[#ffe17c]">
                    2026–2027 Core Committee
                  </a>
                </li>
                <li>
                  <a href="#interactive-lab" className="hover:text-[#ffe17c]">
                    Delegate Pass Generator
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Direct Actions */}
            <div>
              <h4 className="font-cabinet text-lg font-extrabold text-[#ffe17c] mb-4">
                Get Involved
              </h4>
              <ul className="space-y-2.5 text-sm text-[#b7c6c2]">
                <li>
                  <a
                    href="https://forms.gle/HYiU5XBBmQqhFTzx6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ffe17c]"
                  >
                    Submit Startup Pitch Deck ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://forms.gle/LbWEk6DzjZNLBHP2A"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ffe17c]"
                  >
                    Apply to Mind Nutrients ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918383848516"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ffe17c]"
                  >
                    Direct Partnership Desk ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#b7c6c2]">
            <p>© 2026 InteractUp Community. Reimagined for the InteractUp Nexus National Hackathon[cite: 5, 6].</p>
            <p className="font-bold text-[#ffe17c]">
              Built with Next.js • TypeScript • Tailwind CSS • Three.js
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}