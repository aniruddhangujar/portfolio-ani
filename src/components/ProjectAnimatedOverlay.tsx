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

  if (reducedMotion) return null;

  if (projectId === 'sapling-groove') {
    return <SaplingInPlaceOverlay />;
  }
  if (projectId === 'counseldesk') {
    return <CounselDeskInPlaceOverlay />;
  }
  if (projectId === 'stix-studio') {
    return <StixInPlaceOverlay />;
  }
  if (projectId === 'civiclens') {
    return <CivicLensInPlaceOverlay />;
  }

  return null;
}

/**
 * 02 SAPLING GROOVE:
 * - Subtle swaying bonsai leaves overlay clipped to the dome canopy + firefly shimmer
 * - Live ticking 25:00 countdown directly over the timer digits in the screenshot
 */
function SaplingInPlaceOverlay() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 24 * 60 ? 25 * 60 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Gently swaying leaf canopy shimmer directly over the bonsai tree */}
      <div
        className="absolute inset-0 origin-[30%_62%]"
        style={{
          clipPath: 'ellipse(13% 18% at 30.5% 47%)',
          animation: 'sapling-leaves-sway 4.2s ease-in-out infinite alternate',
        }}
      >
        <img
          src="/images/project-sapling.png"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Firefly sparkles drifting around the leaves */}
      <span
        className="absolute left-[26%] top-[36%] h-1.5 w-1.5 rounded-full bg-[#72FFCB] shadow-[0_0_8px_#72FFCB] animate-pulse"
        style={{ animationDuration: '2.1s' }}
      />
      <span
        className="absolute left-[36%] top-[44%] h-1.5 w-1.5 rounded-full bg-[#38F8B8] shadow-[0_0_8px_#38F8B8] animate-ping"
        style={{ animationDuration: '3s' }}
      />
      <span
        className="absolute left-[23%] top-[53%] h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] animate-pulse"
        style={{ animationDuration: '2.6s' }}
      />

      {/* Live ticking countdown directly over the 25:00 digits */}
      <div
        className="absolute flex items-center justify-center rounded-md bg-[#091313]"
        style={{ left: '64.5%', top: '19.5%', width: '30%', height: '16.5%' }}
      >
        <span
          className="font-mono-tech font-bold tracking-[0.06em] text-[#9BFFCF] drop-shadow-[0_0_12px_rgba(92,255,202,0.55)]"
          style={{ fontSize: 'clamp(1.35rem, 3.1vw, 2.55rem)', lineHeight: 1 }}
        >
          {mins}:{secs}
        </span>
      </div>
    </div>
  );
}

/**
 * 04 COUNSELDESK:
 * - Sliding active highlight bar toggling between left sidebar sections (CASES -> CLIENTS -> DOCUMENTS -> CALENDAR -> TASKS)
 * - Animated glowing wave & traveling point directly over the Billable Hours area graph
 */
function CounselDeskInPlaceOverlay() {
  const sidebarTops = [13.5, 20.5, 27.5, 34.5, 41.5];
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveRow((prev) => (prev + 1) % sidebarTops.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, [sidebarTops.length]);

  const wavePaths = [
    'M 0 58 Q 22 65 40 34 T 78 44 T 100 18 L 100 100 L 0 100 Z',
    'M 0 52 Q 22 44 40 24 T 78 36 T 100 26 L 100 100 L 0 100 Z',
    'M 0 60 Q 22 52 40 38 T 78 24 T 100 14 L 100 100 L 0 100 Z',
    'M 0 48 Q 22 60 40 28 T 78 40 T 100 22 L 100 100 L 0 100 Z',
    'M 0 55 Q 22 48 40 30 T 78 32 T 100 16 L 100 100 L 0 100 Z',
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Sliding active sidebar section highlight */}
      <div
        className="absolute rounded-md border border-[#00F0FF]/40 bg-[#00F0FF]/12 shadow-[0_0_14px_rgba(0,240,255,0.22)] transition-all duration-500 ease-out"
        style={{
          left: '1.1%',
          width: '16.2%',
          height: '6.2%',
          top: `${sidebarTops[activeRow]}%`,
        }}
      >
        <span className="absolute right-0 top-1 bottom-1 w-[2.5px] rounded-full bg-[#00F0FF]" />
      </div>

      {/* Animated Billable Hours graph overlay directly over the chart area */}
      <div
        className="absolute overflow-hidden rounded-sm"
        style={{ left: '22.4%', top: '67%', width: '21.5%', height: '19.5%' }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="cdGraphGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#7A3BFF" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FF2EF5" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path
            d={wavePaths[activeRow]}
            fill="url(#cdGraphGlow)"
            className="transition-all duration-700 ease-in-out"
          />
        </svg>
      </div>
    </div>
  );
}

/**
 * 05 STIX AI STUDIO:
 * - Subtle bob/breathe on the central cyber-fox sticker
 * - Natural fur-shaded, angled eyelid blink directly over the fox's two amber eyes
 */
function StixInPlaceOverlay() {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    let timeoutId = 0;
    const scheduleBlink = () => {
      const delay = 2400 + Math.random() * 1800;
      timeoutId = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 170);
      }, delay);
    };
    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Gently breathing/bobbing fox sticker layer */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: 'inset(18% 36% 20% 36% round 12px)',
          animation: 'stix-fox-bob 3.2s ease-in-out infinite alternate',
        }}
      >
        <img
          src="/images/project-stix.png"
          alt=""
          className="h-full w-full object-cover"
        />

        {/* Left eye: soft fur-shaded angled eyelid */}
        <div
          className="absolute origin-top transition-transform duration-150 ease-in-out"
          style={{
            left: '42.9%',
            top: '44.6%',
            width: '3.1%',
            height: '5.1%',
            borderRadius: '48% 52% 45% 45% / 35% 35% 65% 65%',
            background: 'linear-gradient(180deg, #F28C38 0%, #D96824 70%, #8C3B18 100%)',
            borderBottom: '2px solid #1C1120',
            boxShadow: 'inset 0 2px 3px rgba(255, 200, 140, 0.35), 0 1px 2px rgba(15, 8, 20, 0.5)',
            transform: blinking ? 'rotate(10deg) scaleY(1)' : 'rotate(10deg) scaleY(0)',
          }}
        />
        {/* Right eye: soft fur-shaded angled eyelid */}
        <div
          className="absolute origin-top transition-transform duration-150 ease-in-out"
          style={{
            left: '49.6%',
            top: '44.4%',
            width: '3.7%',
            height: '5.2%',
            borderRadius: '52% 48% 45% 45% / 35% 35% 65% 65%',
            background: 'linear-gradient(180deg, #F28C38 0%, #D96824 70%, #8C3B18 100%)',
            borderBottom: '2px solid #1C1120',
            boxShadow: 'inset 0 2px 3px rgba(255, 200, 140, 0.35), 0 1px 2px rgba(15, 8, 20, 0.5)',
            transform: blinking ? 'rotate(-9deg) scaleY(1)' : 'rotate(-9deg) scaleY(0)',
          }}
        />
      </div>
    </div>
  );
}

/**
 * 06 CIVICLENS AI:
 * - Blinking/pulsing radar rings directly on the exact map hotspot coordinates
 */
function CivicLensInPlaceOverlay() {
  const hotspots = [
    { left: '19.9%', top: '33.6%', color: '#00F0FF', size: 22, delay: '0ms' },
    { left: '14.5%', top: '58.9%', color: '#FF944D', size: 20, delay: '450ms' },
    { left: '45.6%', top: '35.3%', color: '#FF944D', size: 22, delay: '900ms' },
    { left: '45.3%', top: '69.0%', color: '#00F0FF', size: 22, delay: '1350ms' },
    { left: '33.3%', top: '20.3%', color: '#00F0FF', size: 10, delay: '300ms' },
    { left: '31.2%', top: '31.3%', color: '#00F0FF', size: 10, delay: '700ms' },
    { left: '29.5%', top: '44.8%', color: '#00F0FF', size: 10, delay: '1100ms' },
    { left: '34.6%', top: '55.2%', color: '#FF944D', size: 10, delay: '1500ms' },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {hotspots.map((spot, idx) => (
        <div
          key={idx}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: spot.left, top: spot.top }}
        >
          <span
            className="absolute inset-0 rounded-full animate-ping opacity-75"
            style={{
              width: `${spot.size}px`,
              height: `${spot.size}px`,
              marginLeft: `-${spot.size / 2}px`,
              marginTop: `-${spot.size / 2}px`,
              border: `1.5px solid ${spot.color}`,
              backgroundColor: `${spot.color}22`,
              animationDelay: spot.delay,
              animationDuration: '2.2s',
            }}
          />
          <span
            className="block rounded-full animate-pulse"
            style={{
              width: '6px',
              height: '6px',
              marginLeft: '-3px',
              marginTop: '-3px',
              backgroundColor: spot.color,
              boxShadow: `0 0 10px ${spot.color}`,
              animationDelay: spot.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}
