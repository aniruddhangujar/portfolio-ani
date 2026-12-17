import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Volume2, VolumeX } from 'lucide-react';
import { PORTFOLIO_DATA, type JourneyMilestone } from '../data/portfolio';
import { MiniAniSprite, type MiniAniState } from './MiniAniSprite';
import {
  JOURNEY_ACHIEVEMENTS,
  JourneyAchievementPopup,
  type JourneyAchievement,
} from './JourneyAchievementPopup';
import { playMilestoneChime, unlockChimeAudio } from '../utils/chimeAudio';

const JourneySculpturesCanvas = lazy(() =>
  import('./three/JourneySculpturesCanvas').then((m) => ({
    default: m.JourneySculpturesCanvas,
  }))
);

gsap.registerPlugin(ScrollTrigger);

/** Subtle cyan/violet graduation cap icon (Milestone 01: Foundations) */
function GraduationCapIcon() {
  const uid = useId();
  const capGradId = `${uid}-capGrad`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 52"
      fill="none"
      className="h-11 w-12 shrink-0 sm:h-12 sm:w-14 drop-shadow-[0_0_8px_rgba(0,240,255,0.28)]"
    >
      <defs>
        <linearGradient id={capGradId} x1="8" y1="8" x2="56" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00F0FF" />
          <stop offset="60%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <polygon
        points="32,8 56,19 32,30 8,19"
        fill="rgba(0,240,255,0.08)"
        stroke={`url(#${capGradId})`}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M18 24.5V35C18 38.2 24.3 41 32 41C39.7 41 46 38.2 46 35V24.5"
        fill="rgba(122,59,255,0.08)"
        stroke={`url(#${capGradId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M51 22V34" stroke="#FF2EF5" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="51" cy="36.2" r="2.2" fill="#FF2EF5" />
      <circle cx="32" cy="19" r="2" fill="#00F0FF" />
    </svg>
  );
}

/** Subtle cyan/violet </> laptop icon (Milestone 02: Industry Experience) */
function CodingLaptopIcon() {
  const uid = useId();
  const laptopGradId = `${uid}-laptopGrad`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 58"
      fill="none"
      className="h-12 w-16 shrink-0 sm:h-14 sm:w-18 drop-shadow-[0_0_8px_rgba(0,240,255,0.25)]"
    >
      <defs>
        <linearGradient id={laptopGradId} x1="10" y1="8" x2="70" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00F0FF" />
          <stop offset="55%" stopColor="#7A3BFF" />
          <stop offset="100%" stopColor="#FF2EF5" />
        </linearGradient>
      </defs>
      <rect
        x="16"
        y="8"
        width="48"
        height="30"
        rx="4"
        fill="rgba(0,240,255,0.06)"
        stroke={`url(#${laptopGradId})`}
        strokeWidth="1.8"
      />
      <path
        d="M33 19L27.5 23L33 27"
        stroke="#00F0FF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M47 19L52.5 23L47 27"
        stroke="#00F0FF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M42 17.5L38 28.5" stroke="#D8B4FE" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M10 41H70L74.5 47.5C75 48.2 74.5 49.2 73.6 49.2H6.4C5.5 49.2 5 48.2 5.5 47.5L10 41Z"
        fill="rgba(122,59,255,0.08)"
        stroke={`url(#${laptopGradId})`}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="33" y1="45" x2="47" y2="45" stroke="#00F0FF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Subtle architectural spire icon (Milestone 03: Engineering / Current Position) */
function CollegeSpireIcon() {
  const uid = useId();
  const spireGradId = `${uid}-spireGrad`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 84 66"
      fill="none"
      className="h-13 w-16 shrink-0 sm:h-15 sm:w-20 drop-shadow-[0_0_10px_rgba(255,46,245,0.25)]"
    >
      <defs>
        <linearGradient id={spireGradId} x1="12" y1="6" x2="72" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00F0FF" />
          <stop offset="50%" stopColor="#7A3BFF" />
          <stop offset="100%" stopColor="#FF2EF5" />
        </linearGradient>
      </defs>
      <path
        d="M42 6L49 22H35L42 6Z"
        fill="rgba(122,59,255,0.1)"
        stroke={`url(#${spireGradId})`}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect
        x="34"
        y="22"
        width="16"
        height="36"
        fill="rgba(122,59,255,0.08)"
        stroke={`url(#${spireGradId})`}
        strokeWidth="1.6"
      />
      <path
        d="M14 35L24 26L34 35V58H14V35Z"
        fill="rgba(0,240,255,0.05)"
        stroke={`url(#${spireGradId})`}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M50 35L60 26L70 35V58H50V35Z"
        fill="rgba(255,46,245,0.05)"
        stroke={`url(#${spireGradId})`}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="42" cy="31" r="3" stroke="#00F0FF" strokeWidth="1.4" fill="rgba(0,240,255,0.16)" />
      <path
        d="M39.5 47C39.5 44.5 44.5 44.5 44.5 47V58H39.5V47Z"
        fill="rgba(0,240,255,0.16)"
        stroke="#00F0FF"
        strokeWidth="1.3"
      />
      <line x1="8" y1="58" x2="76" y2="58" stroke={`url(#${spireGradId})`} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function JourneyMilestoneCard({
  milestone,
  isCurrentActive = false,
  className = '',
}: {
  milestone: JourneyMilestone;
  isCurrentActive?: boolean;
  className?: string;
}) {
  const isFoundations = milestone.id === 'foundations';
  const isIndustry = milestone.id === 'industry-experience';
  const isEngineering = milestone.id === 'engineering';

  return (
    <article
      className={`journey-card group relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 ${
        isEngineering
          ? 'border-[#7A3BFF]/40 hover:border-[#FF2EF5]/50 shadow-[0_14px_34px_rgba(0,0,0,0.68),0_0_22px_rgba(255,46,245,0.1)]'
          : 'border-[#00F0FF]/25 hover:border-[#00F0FF]/45 shadow-[0_14px_32px_rgba(0,0,0,0.65)]'
      } ${className}`}
      style={{
        background: isEngineering
          ? 'linear-gradient(145deg, rgba(13, 12, 24, 0.86) 0%, rgba(8, 9, 16, 0.82) 100%)'
          : 'linear-gradient(145deg, rgba(11, 13, 24, 0.84) 0%, rgba(7, 8, 15, 0.8) 100%)',
      }}
    >
      {/* Subtle top-edge specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-0 h-px"
        style={{
          background: isEngineering
            ? 'linear-gradient(90deg, transparent, rgba(0,240,255,0.45), rgba(255,46,245,0.55), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(0,240,255,0.42), transparent)',
        }}
      />

      <div className="relative px-4 py-4 sm:px-5 sm:py-4.5">
        {/* Milestone 01: Foundations */}
        {isFoundations && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              <GraduationCapIcon />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-1.5 py-0.5 font-pixel-micro text-[9px] tracking-[0.16em] text-[#00F0FF]">
                    {milestone.index}
                  </span>
                  <span className="font-mono-tech text-xs font-medium text-[#7CF7FF]">
                    {milestone.period}
                  </span>
                  <span className="font-pixel-micro text-[9px] tracking-[0.16em] text-[#6C728D] uppercase">
                    · {milestone.category}
                  </span>
                </div>
                <h3 className="mt-1.5 font-sans-body text-[15px] sm:text-base font-semibold leading-snug text-white">
                  {milestone.role}
                </h3>
                <p className="mt-0.5 font-sans-body text-xs text-[#A2A7BF]">
                  {milestone.institution}
                </p>
              </div>
            </div>

            <div className="shrink-0 self-start sm:self-center rounded-xl border border-[#00F0FF]/40 bg-[#00F0FF]/[0.06] px-3 py-1.5 text-left sm:text-right">
              <span className="block font-pixel-micro text-[8px] tracking-[0.16em] text-[#7CF7FF]/80 uppercase">
                {milestone.highlightLabel}
              </span>
              <span className="font-mono-tech text-base sm:text-lg font-bold tracking-tight text-[#4CF5FF]">
                {milestone.highlightValue}
              </span>
            </div>
          </div>
        )}

        {/* Milestone 02: Industry Experience */}
        {isIndustry && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-1.5 py-0.5 font-pixel-micro text-[9px] tracking-[0.16em] text-[#00F0FF]">
                  {milestone.index}
                </span>
                <span className="font-mono-tech text-xs font-medium text-[#7CF7FF]">
                  {milestone.period}
                </span>
                <span className="font-pixel-micro text-[9px] tracking-[0.16em] text-[#6C728D] uppercase">
                  · {milestone.category}
                </span>
              </div>
              <h3 className="mt-1.5 font-sans-body text-[15px] sm:text-base font-semibold leading-snug text-white">
                {milestone.role}
              </h3>
              <p className="mt-0.5 font-sans-body text-xs font-medium text-[#CBD0E6]">
                {milestone.institution}
              </p>
              <p className="mt-1.5 font-sans-body text-xs text-[#9AA0BA]">
                {milestone.details}
              </p>
              <p className="mt-1 font-sans-body text-xs font-medium text-[#7CF7FF]">
                Recognition: {milestone.highlightValue}
              </p>
            </div>
            <div className="self-end sm:self-center">
              <CodingLaptopIcon />
            </div>
          </div>
        )}

        {/* Milestone 03: Engineering / Current Position (Integrated YOU ARE HERE) */}
        {isEngineering && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#FF2EF5]/40 bg-[#FF2EF5]/12 px-1.5 py-0.5 font-pixel-micro text-[9px] tracking-[0.16em] text-[#FF8AF9]">
                  {milestone.index}
                </span>
                <span className="font-mono-tech text-xs font-medium text-[#D8B4FE]">
                  {milestone.period}
                </span>
                <span className="font-pixel-micro text-[9px] tracking-[0.16em] text-[#8E7DB3] uppercase">
                  · {milestone.category}
                </span>
              </div>

              {/* Integrated illuminated YOU ARE HERE marker */}
              {milestone.badge && (
                <div className="mt-2">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-0.5 font-pixel-micro text-[9px] tracking-[0.2em] text-[#7CF7FF] transition-all duration-300 ${
                      isCurrentActive
                        ? 'border-[#FF2EF5] bg-[#180A26]/95 shadow-[0_0_24px_rgba(255,46,245,0.55)]'
                        : 'border-[#FF2EF5]/55 bg-[#090914]/90 shadow-[0_0_16px_rgba(255,46,245,0.28)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-[#FF2EF5] ${
                        isCurrentActive
                          ? 'shadow-[0_0_12px_#FF2EF5] scale-125'
                          : 'shadow-[0_0_8px_#FF2EF5]'
                      }`}
                    />
                    {milestone.badge}
                  </span>
                </div>
              )}

              <h3 className="mt-2 font-sans-body text-[15px] sm:text-base font-semibold leading-snug text-white">
                {milestone.role}
              </h3>
              <p className="mt-0.5 font-sans-body text-xs text-[#CBD0E6]">
                {milestone.institution}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7A3BFF]/55 bg-[#7A3BFF]/15 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#E9D5FF]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_6px_#00F0FF]"
                  />
                  {milestone.highlightValue}
                </span>
                <span className="font-sans-body text-xs text-[#A2A7BF]">
                  {milestone.details}
                </span>
              </div>
            </div>
            <div className="self-end sm:self-center">
              <CollegeSpireIcon />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function TimelineMarker({
  milestone,
  isBright = false,
}: {
  milestone: JourneyMilestone;
  isBright?: boolean;
}) {
  if (milestone.markerType === 'orbital-active') {
    return (
      <div className="journey-marker relative flex h-11 w-11 items-center justify-center">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute h-7 w-16 -rotate-[26deg] rounded-full border transition-all duration-300 ${
            isBright
              ? 'border-[#FF2EF5]/85 shadow-[0_0_22px_rgba(255,46,245,0.65)]'
              : 'border-[#7A3BFF]/60 shadow-[0_0_12px_rgba(122,59,255,0.35)]'
          }`}
        />
        <span
          aria-hidden="true"
          className={`journey-orbital-pulse absolute inset-0 rounded-full border transition-all duration-300 ${
            isBright
              ? 'border-[#FF2EF5] bg-[#FF2EF5]/24 shadow-[0_0_30px_rgba(255,46,245,0.75)]'
              : 'border-[#FF2EF5]/75 bg-[#FF2EF5]/12 shadow-[0_0_20px_rgba(255,46,245,0.45)]'
          }`}
        />
        <span
          aria-hidden="true"
          className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#E9D5FF] bg-[#7A3BFF] transition-all duration-300 ${
            isBright
              ? 'shadow-[0_0_26px_rgba(255,46,245,0.95)] scale-110'
              : 'shadow-[0_0_16px_rgba(255,46,245,0.75)]'
          }`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_8px_#FFFFFF]" />
        </span>
      </div>
    );
  }

  if (milestone.markerType === 'diamond-tech') {
    return (
      <div className="journey-marker relative flex h-8 w-8 items-center justify-center">
        <span
          aria-hidden="true"
          className="h-4.5 w-4.5 rotate-45 rounded-[3px] border-2 border-[#7CF7FF] bg-[#071522] shadow-[0_0_14px_rgba(0,240,255,0.55)]"
        />
        <span
          aria-hidden="true"
          className="absolute h-2 w-2 rotate-45 rounded-[1px] bg-[#00F0FF]"
        />
      </div>
    );
  }

  return (
    <div className="journey-marker relative flex h-7 w-7 items-center justify-center">
      <span
        aria-hidden="true"
        className="h-4 w-4 rounded-[3px] border-2 border-[#7CF7FF] bg-[#091120] shadow-[0_0_14px_rgba(0,240,255,0.5)]"
      />
      <span
        aria-hidden="true"
        className="absolute h-1.5 w-1.5 bg-white"
      />
    </div>
  );
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const mobileLineRef = useRef<SVGLineElement>(null);
  const desktopAniRef = useRef<HTMLDivElement>(null);
  const mobileAniRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [aniState, setAniState] = useState<MiniAniState>('idle');
  const [aniFacing, setAniFacing] = useState<'right' | 'left'>('right');
  const [activeMilestone, setActiveMilestone] = useState<0 | 1 | 2 | null>(null);
  const [popupAchievement, setPopupAchievement] = useState<JourneyAchievement | null>(null);
  const [popupVisible, setPopupVisible] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Refs for low-overhead scroll state transitions (no re-renders per scroll frame)
  const soundEnabledRef = useRef(false);
  const aniStateRef = useRef<MiniAniState>('idle');
  const aniFacingRef = useRef<'right' | 'left'>('right');
  const activeMilestoneRef = useRef<0 | 1 | 2 | null>(null);
  const lastProgressRef = useRef(0);
  const lastPopupTimeRef = useRef(0);
  const scrollStopTimerRef = useRef<number | null>(null);
  const celebrateTimerRef = useRef<number | null>(null);
  const popupHideTimerRef = useRef<number | null>(null);

  const { capsule, subtitle, milestones } = PORTFOLIO_DATA.journey;
  const [m1, m2, m3] = milestones;

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEnabledRef.current = next;
      if (next) {
        unlockChimeAudio();
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReducedMotion);

    const setStateIfChanged = (next: MiniAniState) => {
      if (aniStateRef.current !== next) {
        aniStateRef.current = next;
        setAniState(next);
      }
    };

    const setFacingIfChanged = (next: 'right' | 'left') => {
      if (aniFacingRef.current !== next) {
        aniFacingRef.current = next;
        setAniFacing(next);
      }
    };

    const clearTimers = () => {
      if (scrollStopTimerRef.current !== null) {
        window.clearTimeout(scrollStopTimerRef.current);
        scrollStopTimerRef.current = null;
      }
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
        celebrateTimerRef.current = null;
      }
      if (popupHideTimerRef.current !== null) {
        window.clearTimeout(popupHideTimerRef.current);
        popupHideTimerRef.current = null;
      }
    };

    const triggerMilestone = (index: 0 | 1 | 2, movingForward: boolean) => {
      const prev = activeMilestoneRef.current;
      if (prev === index) return;

      activeMilestoneRef.current = index;
      setActiveMilestone(index);

      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
        celebrateTimerRef.current = null;
      }

      if (index === 0) {
        setStateIfChanged('celebrate');
        celebrateTimerRef.current = window.setTimeout(() => {
          if (activeMilestoneRef.current === 0) {
            setStateIfChanged('idle');
          }
        }, 1500);
      } else if (index === 1) {
        setStateIfChanged('work');
      } else {
        setStateIfChanged('arrive');
      }

      // Avoid popup/chime flicker when rapidly toggling around a boundary or scrolling back
      const now = Date.now();
      if (movingForward && now - lastPopupTimeRef.current > 850) {
        lastPopupTimeRef.current = now;
        setPopupAchievement(JOURNEY_ACHIEVEMENTS[index]);
        setPopupVisible(true);

        if (soundEnabledRef.current) {
          playMilestoneChime(index);
        }

        if (popupHideTimerRef.current !== null) {
          window.clearTimeout(popupHideTimerRef.current);
        }
        popupHideTimerRef.current = window.setTimeout(() => {
          setPopupVisible(false);
        }, 4200);
      } else if (!movingForward) {
        // When scrolling backwards, update popup content quietly without stacking/flickering
        setPopupAchievement(JOURNEY_ACHIEVEMENTS[index]);
        setPopupVisible(false);
      }
    };

    const updateCharacterForProgress = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const delta = clamped - lastProgressRef.current;
      const movingForward = delta >= -0.0005;
      const isMoving = Math.abs(delta) > 0.0012;
      lastProgressRef.current = clamped;

      if (isMoving) {
        setFacingIfChanged(movingForward ? 'right' : 'left');
      }

      // Determine milestone zone with hysteresis so boundaries don't flicker
      const currentM = activeMilestoneRef.current;
      let nextM: 0 | 1 | 2 | null = currentM;

      if (clamped <= 0.18) {
        nextM = 0;
      } else if (clamped >= 0.44 && clamped <= 0.60) {
        nextM = 1;
      } else if (clamped >= 0.86) {
        nextM = 2;
      } else if (
        (currentM === 0 && clamped > 0.23) ||
        (currentM === 1 && (clamped < 0.39 || clamped > 0.65)) ||
        (currentM === 2 && clamped < 0.81)
      ) {
        nextM = null;
      }

      if (nextM !== null && nextM !== currentM) {
        triggerMilestone(nextM, movingForward);
      } else if (nextM === null) {
        if (currentM !== null) {
          activeMilestoneRef.current = null;
          setActiveMilestone(null);
        }
        if (isMoving) {
          setStateIfChanged('walk');
        }
      }

      // Settle into an appropriate pose shortly after scrolling stops
      if (scrollStopTimerRef.current !== null) {
        window.clearTimeout(scrollStopTimerRef.current);
      }
      scrollStopTimerRef.current = window.setTimeout(() => {
        const m = activeMilestoneRef.current;
        if (m === 0) {
          if (aniStateRef.current !== 'celebrate') setStateIfChanged('idle');
        } else if (m === 1) {
          setStateIfChanged('work');
        } else if (m === 2) {
          setStateIfChanged('arrive');
        } else if (clamped > 0.22 && clamped < 0.42) {
          setStateIfChanged('study');
        } else if (clamped > 0.62 && clamped < 0.84) {
          setStateIfChanged('think');
        } else {
          setStateIfChanged('idle');
        }
      }, 170);
    };

    if (prefersReducedMotion) {
      scrollProgressRef.current = 0.52;
      activeMilestoneRef.current = 2;
      setActiveMilestone(2);
      setAniState('arrive');
      setPopupAchievement(JOURNEY_ACHIEVEMENTS[2]);
      setPopupVisible(true);

      // Position Mini Ani statically at the start/end of existing SVG geometry
      if (desktopPathRef.current && desktopAniRef.current) {
        const len = desktopPathRef.current.getTotalLength();
        const pt = desktopPathRef.current.getPointAtLength(len);
        desktopAniRef.current.style.left = `${(pt.x / 900) * 100}%`;
        desktopAniRef.current.style.top = `${(pt.y / 720) * 100}%`;
      }
      if (mobileLineRef.current && mobileAniRef.current) {
        const len = mobileLineRef.current.getTotalLength();
        const pt = mobileLineRef.current.getPointAtLength(len);
        mobileAniRef.current.style.top = `${(pt.y / 600) * 100}%`;
      }
      return;
    }

    const mm = gsap.matchMedia();

    // Drive 3D sculptures scroll-into-frame progress identically to AboutSection
    const scrollCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, sectionRef);

    // Desktop: synchronized ascending path + markers + 3 milestone cards + Mini Ani on SVG path
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const pathEl = desktopPathRef.current;
        const aniEl = desktopAniRef.current;
        const cards = gsap.utils.toArray<HTMLElement>('.journey-desktop .journey-card');
        const markers = gsap.utils.toArray<HTMLElement>('.journey-desktop .journey-marker');

        const pathLength = pathEl ? pathEl.getTotalLength() : 0;

        const positionAniOnDesktopPath = (progress: number) => {
          if (!pathEl || !aniEl || pathLength <= 0) return;
          const pt = pathEl.getPointAtLength(Math.max(0, Math.min(1, progress)) * pathLength);
          aniEl.style.left = `${(pt.x / 900) * 100}%`;
          aniEl.style.top = `${(pt.y / 720) * 100}%`;
        };

        // Initial position at the start of the timeline
        positionAniOnDesktopPath(0);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=1800',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onEnter: () => {
              positionAniOnDesktopPath(0);
              updateCharacterForProgress(0);
            },
            onUpdate: (self) => {
              positionAniOnDesktopPath(self.progress);
              if (self.isActive || self.progress > 0) {
                updateCharacterForProgress(self.progress);
              }
            },
          },
        });

        if (pathEl) {
          gsap.set(pathEl, {
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
          });
          // Draw path smoothly from 0 -> 1 across the pinned timeline
          tl.to(pathEl, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
        }

        // Synchronize each marker and card with Mini Ani reaching its node (0%, ~50%, ~90%+)
        // Node 01 (Diploma) is immediately visible at the start of the pinned stage.
        const nodeStarts = [0.0, 0.38, 0.74];
        cards.forEach((card, index) => {
          if (index === 0) {
            gsap.set(card, { y: 0, opacity: 1 });
            return;
          }
          const startAt = nodeStarts[index] ?? index * 0.35;
          tl.fromTo(
            card,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.18, ease: 'power3.out' },
            startAt
          );
        });

        markers.forEach((marker, index) => {
          if (index === 0) {
            gsap.set(marker, { scale: 1, opacity: 1 });
            return;
          }
          const startAt = nodeStarts[index] ?? index * 0.35;
          tl.fromTo(
            marker,
            { scale: 0.6, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.16, ease: 'back.out(1.6)' },
            startAt
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile: synchronized vertical line + markers + 3 milestone cards + Mini Ani on vertical line
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        const lineEl = mobileLineRef.current;
        const aniEl = mobileAniRef.current;

        if (lineEl) {
          const length = lineEl.getTotalLength();
          gsap.set(lineEl, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          const positionAniOnMobileLine = (progress: number) => {
            if (!aniEl || length <= 0) return;
            const pt = lineEl.getPointAtLength(Math.max(0, Math.min(1, progress)) * length);
            aniEl.style.top = `${(pt.y / 600) * 100}%`;
          };

          positionAniOnMobileLine(0);

          gsap.to(lineEl, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 80%',
              scrub: 0.5,
              onUpdate: (self) => {
                positionAniOnMobileLine(self.progress);
                if (self.isActive || self.progress > 0) {
                  updateCharacterForProgress(self.progress);
                }
              },
            },
          });
        }

        const cards = gsap.utils.toArray<HTMLElement>('.journey-mobile .journey-card');
        cards.forEach((card) => {
          gsap.from(card, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          });
        });

        const markers = gsap.utils.toArray<HTMLElement>('.journey-mobile .journey-marker');
        markers.forEach((marker) => {
          gsap.from(marker, {
            scale: 0.65,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.6)',
            immediateRender: false,
            scrollTrigger: {
              trigger: marker,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimers();
      scrollCtx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#05050A] py-20 sm:py-24 lg:flex lg:min-h-screen lg:items-center lg:py-16"
    >
      {/* Subtle Technical Grid Layer */}
      <div
        aria-hidden="true"
        className="cyber-grid-overlay pointer-events-none absolute inset-0 opacity-40"
      />

      {/* Restrained Localized Ambient Accents (obsidian stays dominant) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] bottom-[12%] h-[280px] w-[280px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,240,255,0.08) 0%, rgba(122,59,255,0.04) 55%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[14%] top-[14%] h-[300px] w-[300px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,46,245,0.08) 0%, rgba(122,59,255,0.05) 50%, transparent 74%)',
        }}
      />

      {/* Accessible live region for milestone notifications */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {popupAchievement
          ? `${popupAchievement.tag}: ${popupAchievement.title} — ${popupAchievement.subtitle} (${popupAchievement.meta})`
          : ''}
      </div>

      {/* Real-time 3D Sculptures Entering from Viewport Edges (matching AboutSection) */}
      <Suspense fallback={null}>
        <JourneySculpturesCanvas scrollProgress={scrollProgressRef} reducedMotion={reducedMotion} />
      </Suspense>

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        {/* DESKTOP: Deliberate 35% Editorial / 65% Ascending Timeline Composition (lg+) */}
        <div className="journey-desktop relative hidden lg:grid lg:grid-cols-[35%_65%] lg:items-stretch lg:min-h-[700px] xl:min-h-[740px] w-full">
          {/* Left Editorial Region (~35%) */}
          <div className="relative z-20 flex flex-col justify-start pr-8 pt-6 xl:pr-12 xl:pt-8">
            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 bg-[#090B16]/85 px-4 py-1.5 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
              />
              <span className="font-pixel-micro text-[10px] tracking-[0.22em] uppercase">
                <span className="text-[#00F0FF]">MY JOURNEY</span>
                <span className="text-[#A2A7BF]"> / 2023 — PRESENT</span>
              </span>
            </div>

            <h2 className="mt-5 font-pixel text-[clamp(2.5rem,3.6vw,3.75rem)] font-bold leading-[0.94] uppercase tracking-tight">
              <span className="block chrome-text">FROM LEARNING</span>
              <span className="block">
                <span className="chrome-text">TO </span>
                <span className="holo-cyan-magenta">BUILDING.</span>
              </span>
            </h2>

            <p className="mt-4 max-w-[360px] font-sans-body text-[15px] leading-relaxed text-[#A2A7BF]">
              {subtitle}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 shrink-0 text-white/80"
                fill="currentColor"
              >
                <path d="M8 0 L9.4 6.6 L16 8 L9.4 9.4 L8 16 L6.6 9.4 L0 8 L6.6 6.6 Z" />
              </svg>
              <div className="h-px w-52 bg-gradient-to-r from-white/25 via-white/10 to-transparent" />
            </div>

            {/* Optional milestone chime toggle (muted by default) */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Mute journey milestone chimes' : 'Enable journey milestone chimes'}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#090B16]/85 px-3 py-1 font-pixel-micro text-[9px] tracking-[0.16em] text-[#A2A7BF] transition-colors hover:border-[#00F0FF]/45 hover:text-[#7CF7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3 w-3 text-[#00F0FF]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3 w-3 text-[#6C728D]" aria-hidden="true" />
                )}
                <span>CHIME: {soundEnabled ? 'ON' : 'MUTED'}</span>
              </button>
            </div>

            {/* Compact retro-Cyberfunk achievement notification (renders above 3D canvas, non-overlapping with cards) */}
            <div className="relative z-30 mt-8 min-h-[88px]">
              <JourneyAchievementPopup
                achievement={popupAchievement}
                visible={popupVisible}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          {/* Right Timeline Region (~65%): Ascending Trajectory + 3 Milestone Cards */}
          <div className="relative min-h-[700px] xl:min-h-[740px] w-full">
            {/* Ascending Curved SVG Path Connecting All 3 Milestone Markers */}
            <svg
              viewBox="0 0 900 720"
              preserveAspectRatio="none"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="journeyPathGrad"
                  x1="63"
                  y1="590"
                  x2="270"
                  y2="158"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#00F0FF" />
                  <stop offset="50%" stopColor="#7A3BFF" />
                  <stop offset="100%" stopColor="#FF2EF5" />
                </linearGradient>

                <filter id="journeyGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle Base Guide Curve through all 3 nodes */}
              <path
                d="M 63 590 C 108 518, 144 444, 180 374 C 216 300, 240 226, 270 158"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="2"
              />

              {/* Animated Glowing Ascending Cyan-to-Violet-to-Magenta Curve */}
              <path
                ref={desktopPathRef}
                d="M 63 590 C 108 518, 144 444, 180 374 C 216 300, 240 226, 270 158"
                stroke="url(#journeyPathGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#journeyGlow)"
              />
            </svg>

            {/* Mini Ani Pixel Character Traveling Along the Existing SVG Timeline Path */}
            <div
              ref={desktopAniRef}
              className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-[82%] will-change-[left,top]"
              style={{ left: '7%', top: '82%' }}
            >
              <MiniAniSprite
                state={aniState}
                facing={aniFacing}
                reducedMotion={reducedMotion}
                showParticles={!reducedMotion}
              />
            </div>

            {/* 1. Milestone 01 — Foundations */}
            {m1 && (
              <>
                <div
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: '7%', top: '82%' }}
                >
                  <TimelineMarker milestone={m1} />
                </div>
                <div
                  className="absolute z-10 w-[55%] max-w-[460px]"
                  style={{ left: '12%', top: '71%' }}
                >
                  <JourneyMilestoneCard milestone={m1} />
                </div>
              </>
            )}

            {/* 2. Milestone 02 — Industry Experience */}
            {m2 && (
              <>
                <div
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: '20%', top: '52%' }}
                >
                  <TimelineMarker milestone={m2} />
                </div>
                <div
                  className="absolute z-10 w-[56%] max-w-[475px]"
                  style={{ left: '25%', top: '40%' }}
                >
                  <JourneyMilestoneCard milestone={m2} />
                </div>
              </>
            )}

            {/* 3. Milestone 03 — Engineering / Current Position (YOU ARE HERE) */}
            {m3 && (
              <>
                <div
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: '30%', top: '22%' }}
                >
                  <TimelineMarker milestone={m3} isBright={activeMilestone === 2} />
                </div>
                <div
                  className="absolute z-10 w-[53%] max-w-[455px]"
                  style={{ left: '35%', top: '8%' }}
                >
                  <JourneyMilestoneCard milestone={m3} isCurrentActive={activeMilestone === 2} />
                </div>
              </>
            )}
          </div>
        </div>

        {/* MOBILE / TABLET: Clean Vertical Glowing Timeline (< lg) */}
        <div className="journey-mobile lg:hidden">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#090B16]/85 px-4 py-1.5 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
              />
              <span className="font-pixel-micro text-[10px] tracking-[0.2em] text-[#9EF8FF] uppercase">
                {capsule}
              </span>
            </div>

            <h2 className="mt-5 font-pixel text-[clamp(2.1rem,8.5vw,3.2rem)] font-bold leading-[0.95] uppercase tracking-tight">
              <span className="block chrome-text">FROM LEARNING</span>
              <span className="block">
                <span className="chrome-text">TO </span>
                <span className="holo-cyan-magenta">BUILDING.</span>
              </span>
            </h2>

            <p className="mt-4 font-sans-body text-sm leading-relaxed text-[#A2A7BF]">
              {subtitle}
            </p>

            {/* Mobile optional chime toggle */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Mute journey milestone chimes' : 'Enable journey milestone chimes'}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#090B16]/85 px-3 py-1 font-pixel-micro text-[9px] tracking-[0.16em] text-[#A2A7BF] transition-colors hover:border-[#00F0FF]/45 hover:text-[#7CF7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3 w-3 text-[#00F0FF]" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3 w-3 text-[#6C728D]" aria-hidden="true" />
                )}
                <span>CHIME: {soundEnabled ? 'ON' : 'MUTED'}</span>
              </button>
            </div>
          </div>

          {/* Non-overlapping mobile achievement notification above timeline cards */}
          <div className="pointer-events-none relative z-30 mt-4 flex min-h-[76px] justify-end">
            <JourneyAchievementPopup
              achievement={popupAchievement}
              visible={popupVisible}
              compact
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="relative mt-4">
            {/* Vertical Glowing Cyan-to-Violet-to-Magenta SVG Line */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-5 top-2 h-[calc(100%-16px)] w-2 -translate-x-1/2"
              preserveAspectRatio="none"
              viewBox="0 0 8 600"
            >
              <defs>
                <linearGradient id="journeyMobileGrad" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00F0FF" />
                  <stop offset="50%" stopColor="#7A3BFF" />
                  <stop offset="100%" stopColor="#FF2EF5" />
                </linearGradient>
              </defs>
              <line
                x1="4"
                y1="0"
                x2="4"
                y2="600"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2"
              />
              <line
                ref={mobileLineRef}
                x1="4"
                y1="0"
                x2="4"
                y2="600"
                stroke="url(#journeyMobileGrad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* Mobile Mini Ani Traveling Along the Vertical Timeline */}
            <div
              ref={mobileAniRef}
              className="pointer-events-none absolute left-5 z-20 -translate-x-1/2 -translate-y-1/2 will-change-[top]"
              style={{ top: '2%' }}
            >
              <MiniAniSprite
                state={aniState}
                facing={aniFacing}
                reducedMotion={reducedMotion}
                compact
                showParticles={false}
              />
            </div>

            <div className="flex flex-col gap-7">
              {milestones.map((milestone) => (
                <div key={milestone.id} className="relative flex items-start gap-4">
                  <div className="relative z-10 mt-4 flex w-10 shrink-0 flex-col items-center">
                    <TimelineMarker
                      milestone={milestone}
                      isBright={milestone.id === 'engineering' && activeMilestone === 2}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <JourneyMilestoneCard
                      milestone={milestone}
                      isCurrentActive={milestone.id === 'engineering' && activeMilestone === 2}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
