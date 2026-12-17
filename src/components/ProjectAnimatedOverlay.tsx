import { useEffect, useState } from 'react';

interface ProjectAnimatedOverlayProps {
  projectId: string;
}

export function ProjectAnimatedOverlay({ projectId }: ProjectAnimatedOverlayProps) {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (projectId === 'sapling-groove') {
    return <SaplingOverlay reducedMotion={reducedMotion} />;
  }
  if (projectId === 'counseldesk') {
    return <CounselDeskOverlay reducedMotion={reducedMotion} />;
  }
  if (projectId === 'stix-studio') {
    return <StixOverlay reducedMotion={reducedMotion} />;
  }
  if (projectId === 'civiclens') {
    return <CivicLensOverlay reducedMotion={reducedMotion} />;
  }

  return null;
}

function SaplingOverlay({ reducedMotion }: { reducedMotion: boolean }) {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 24 * 60 ? 25 * 60 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Swaying glowing leaves & firefly spores over the terrarium */}
      <div className="absolute left-[18%] top-[28%] h-24 w-24">
        <span
          className={`absolute left-3 top-2 h-2.5 w-2.5 rounded-full bg-[#38F8B8] shadow-[0_0_10px_#38F8B8] ${
            reducedMotion ? '' : 'animate-pulse'
          }`}
        />
        <span
          className={`absolute right-4 top-6 h-2 w-2 rounded-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF] ${
            reducedMotion ? '' : 'animate-bounce'
          }`}
          style={{ animationDuration: '3.2s' }}
        />
        <span
          className={`absolute left-8 bottom-3 h-1.5 w-1.5 rounded-full bg-[#80FFDB] shadow-[0_0_8px_#80FFDB] ${
            reducedMotion ? '' : 'animate-ping'
          }`}
          style={{ animationDuration: '2.8s' }}
        />
      </div>

      {/* Live ticking Pomodoro timer pill */}
      <div className="absolute right-4 top-4 rounded-lg border border-[#38F8B8]/40 bg-[#061311]/85 px-2.5 py-1 backdrop-blur-md shadow-[0_0_16px_rgba(56,248,184,0.2)]">
        <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold text-[#5CFFCA]">
          <span
            className={`h-1.5 w-1.5 rounded-full bg-[#38F8B8] ${
              reducedMotion ? '' : 'animate-pulse'
            }`}
          />
          <span>
            {mins}:{secs}
          </span>
        </div>
      </div>

      {/* Subtle animated soundscape equalizer bars */}
      <div className="absolute right-4 bottom-12 flex items-end gap-1 rounded-md border border-white/10 bg-[#05050A]/75 px-2 py-1.5 backdrop-blur-sm">
        {[10, 16, 8, 14, 11].map((h, i) => (
          <span
            key={i}
            className={`w-1 rounded-full bg-[#00F0FF] ${
              reducedMotion ? '' : 'animate-pulse'
            }`}
            style={{
              height: `${h}px`,
              animationDelay: `${i * 180}ms`,
              animationDuration: '1.1s',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function CounselDeskOverlay({ reducedMotion }: { reducedMotion: boolean }) {
  const sections = ['CASES', 'CLIENTS', 'DOCUMENTS', 'TASKS'] as const;
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % sections.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [reducedMotion, sections.length]);

  const barHeights = [
    [35, 65, 50, 82, 60],
    [60, 42, 85, 55, 74],
    [48, 78, 40, 68, 90],
    [72, 54, 66, 45, 78],
  ][activeIdx];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Auto-toggling section switcher */}
      <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full border border-[#FF2EF5]/35 bg-[#090A14]/85 p-1 backdrop-blur-md">
        {sections.map((sec, idx) => (
          <span
            key={sec}
            className={`rounded-full px-2 py-0.5 font-pixel-micro text-[8px] tracking-[0.12em] transition-all duration-300 ${
              idx === activeIdx
                ? 'bg-[#FF2EF5] text-[#05050A] font-bold shadow-[0_0_10px_rgba(255,46,245,0.5)]'
                : 'text-white/55'
            }`}
          >
            {sec}
          </span>
        ))}
      </div>

      {/* Animated analytics bar graph */}
      <div className="absolute right-4 bottom-12 flex items-end gap-1.5 rounded-xl border border-white/15 bg-[#090A14]/85 px-3 py-2 backdrop-blur-md">
        {barHeights.map((pct, i) => (
          <div key={i} className="flex h-10 w-2 items-end rounded-sm bg-white/10 overflow-hidden">
            <span
              className="w-full rounded-sm bg-gradient-to-t from-[#7A3BFF] to-[#FF2EF5] transition-all duration-500"
              style={{ height: `${pct}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function StixOverlay({ reducedMotion }: { reducedMotion: boolean }) {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 180);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Animated blinking & bobbing chibi fox companion badge */}
      <div
        className={`absolute right-4 top-4 flex items-center gap-2 rounded-2xl border border-[#FF944D]/45 bg-[#120D14]/85 px-3 py-2 backdrop-blur-md shadow-[0_0_18px_rgba(255,148,77,0.22)] ${
          reducedMotion ? '' : 'animate-bounce'
        }`}
        style={{ animationDuration: '3.2s' }}
      >
        <svg width="28" height="26" viewBox="0 0 28 26" fill="none">
          {/* Fox ears */}
          <path d="M4 10L7 2L12 8Z" fill="#FF944D" />
          <path d="M24 10L21 2L16 8Z" fill="#FF944D" />
          {/* Fox head */}
          <ellipse cx="14" cy="15" rx="10" ry="8" fill="#FF944D" />
          <ellipse cx="14" cy="17.5" rx="6.5" ry="4.5" fill="#FFF3E6" />
          {/* Blinking eyes */}
          {blinking ? (
            <>
              <line x1="9" y1="14" x2="12" y2="14" stroke="#18121E" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="16" y1="14" x2="19" y2="14" stroke="#18121E" strokeWidth="1.8" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="10.5" cy="14" r="1.5" fill="#18121E" />
              <circle cx="17.5" cy="14" r="1.5" fill="#18121E" />
            </>
          )}
          {/* Nose */}
          <circle cx="14" cy="17" r="1.2" fill="#18121E" />
        </svg>
        <span className="font-pixel-micro text-[9px] tracking-[0.14em] text-[#FF944D]">
          STIX
        </span>
      </div>
    </div>
  );
}

function CivicLensOverlay({ reducedMotion }: { reducedMotion: boolean }) {
  const pins = [
    { left: '24%', top: '34%', color: '#00F0FF', delay: '0ms' },
    { left: '56%', top: '46%', color: '#FF2EF5', delay: '450ms' },
    { left: '72%', top: '28%', color: '#7A3BFF', delay: '900ms' },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {pins.map((pin, idx) => (
        <div
          key={idx}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: pin.left, top: pin.top }}
        >
          {!reducedMotion && (
            <span
              className="absolute inset-0 -m-2 rounded-full animate-ping opacity-75"
              style={{ backgroundColor: pin.color, animationDelay: pin.delay, animationDuration: '2s' }}
            />
          )}
          <span
            className="relative block h-3 w-3 rounded-full border-2 border-white shadow-[0_0_12px_rgba(0,240,255,0.8)]"
            style={{ backgroundColor: pin.color }}
          />
        </div>
      ))}
    </div>
  );
}
