import { useEffect, useState } from 'react';

export type MiniAniState =
  | 'idle'
  | 'walk'
  | 'celebrate'
  | 'study'
  | 'work'
  | 'think'
  | 'arrive';

export interface MiniAniSpriteProps {
  state: MiniAniState;
  facing?: 'right' | 'left';
  reducedMotion?: boolean;
  compact?: boolean;
  showParticles?: boolean;
  className?: string;
}

const FRAME_INTERVAL_MS: Record<MiniAniState, number> = {
  idle: 520,
  walk: 140,
  celebrate: 200,
  study: 480,
  work: 180,
  think: 540,
  arrive: 240,
};

/**
 * Mini Ani — Original 24x24 pixel-art chibi sprite of Ani.
 * - Messy dark hair with indigo highlights
 * - Signature glasses with cyan lens glint
 * - Cyberfunk dark hoodie with cyan, violet, and restrained magenta accents
 * - 7 animation states: idle, walk, celebrate, study, work, think, arrive
 */
export function MiniAniSprite({
  state,
  facing = 'right',
  reducedMotion = false,
  compact = false,
  showParticles = true,
  className = '',
}: MiniAniSpriteProps) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    setFrame(0);
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      setFrame((prev) => (prev + 1) % 4);
    }, FRAME_INTERVAL_MS[state]);

    return () => window.clearInterval(interval);
  }, [state, reducedMotion]);

  const f = reducedMotion ? 0 : frame;

  // Vertical bob offset in pixel-grid units
  const bodyY =
    state === 'walk'
      ? f % 2 === 1
        ? -1
        : 0
      : state === 'celebrate'
        ? f % 2 === 1
          ? -2
          : 0
        : state === 'idle'
          ? f === 2
            ? 0.4
            : 0
          : 0;

  const isBlinking = state === 'idle' && f === 3 && !reducedMotion;
  const isHappyEyes = state === 'celebrate' || state === 'arrive';
  const isFocusedEyes = state === 'work' || state === 'study';

  // Leg offsets for walk cycle
  const leftLegY = state === 'walk' ? (f === 1 ? -1 : 0) : 0;
  const rightLegY = state === 'walk' ? (f === 3 ? -1 : 0) : 0;
  const leftLegX = state === 'walk' ? (f === 1 ? -1 : f === 3 ? 1 : 0) : 0;
  const rightLegX = state === 'walk' ? (f === 3 ? 1 : f === 1 ? -1 : 0) : 0;

  const sizeClass = compact ? 'h-10 w-10' : 'h-14 w-14';
  const particlesEnabled = showParticles && !reducedMotion;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none pointer-events-none ${sizeClass} ${className}`}
      aria-hidden="true"
    >
      {/* Subtle grounded neon shadow */}
      <span
        className="absolute bottom-0.5 h-1.5 w-7 rounded-full blur-[2px]"
        style={{
          background:
            state === 'arrive'
              ? 'radial-gradient(circle, rgba(255,46,245,0.6) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(0,240,255,0.55) 0%, transparent 72%)',
        }}
      />

      {/* Restrained pixel particles for celebrate / arrive / work */}
      {particlesEnabled && state === 'celebrate' && (
        <div className="pointer-events-none absolute -inset-2">
          <span
            className="absolute left-0.5 top-0.5 h-1.5 w-1.5 bg-[#00F0FF] shadow-[0_0_6px_#00F0FF] transition-transform duration-200"
            style={{ transform: `translateY(${f % 2 === 0 ? -2 : 0}px)` }}
          />
          <span
            className="absolute right-0.5 top-1 h-1.5 w-1.5 bg-[#FF2EF5] shadow-[0_0_6px_#FF2EF5] transition-transform duration-200"
            style={{ transform: `translateY(${f % 2 === 1 ? -3 : 0}px)` }}
          />
          {!compact && (
            <span
              className="absolute left-1/2 -top-1 h-1 w-1 bg-[#E9D5FF] shadow-[0_0_5px_#7A3BFF]"
              style={{ transform: `translateY(${f % 2 === 0 ? -2 : 1}px)` }}
            />
          )}
        </div>
      )}

      {particlesEnabled && state === 'arrive' && (
        <div className="pointer-events-none absolute -inset-2">
          <span
            className="absolute right-0 top-0 h-1.5 w-1.5 bg-[#FF2EF5] shadow-[0_0_8px_#FF2EF5]"
            style={{ opacity: f % 2 === 0 ? 1 : 0.4 }}
          />
          <span
            className="absolute left-0.5 top-1.5 h-1 w-1 bg-[#00F0FF] shadow-[0_0_6px_#00F0FF]"
            style={{ opacity: f % 2 === 1 ? 1 : 0.4 }}
          />
        </div>
      )}

      <svg
        viewBox="0 0 28 28"
        shapeRendering="crispEdges"
        className="h-full w-full overflow-visible drop-shadow-[0_0_8px_rgba(0,240,255,0.35)]"
        style={{
          transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
          transition: reducedMotion ? 'none' : 'transform 160ms ease-out',
        }}
      >
        <g transform={`translate(2, ${2 + bodyY})`}>
          {/* Backpack accessory for ARRIVE state */}
          {state === 'arrive' && (
            <g>
              <rect x="4" y="13" width="3" height="6" fill="#4C1D95" />
              <rect x="3" y="14" width="1" height="4" fill="#7A3BFF" />
              <rect x="4" y="14" width="2" height="1" fill="#00F0FF" />
            </g>
          )}

          {/* === MESSY DARK HAIR (Back & Top Silhouette) === */}
          <rect x="7" y="1" width="9" height="2" fill="#141224" />
          <rect x="6" y="2" width="11" height="3" fill="#141224" />
          {/* Messy hair tufts */}
          <rect x="5" y="3" width="2" height="3" fill="#141224" />
          <rect x="16" y="2" width="2" height="3" fill="#141224" />
          <rect x="8" y="0" width="2" height="1" fill="#1D1936" />
          <rect x="13" y="0" width="2" height="1" fill="#1D1936" />
          <rect x="17" y="4" width="1" height="2" fill="#141224" />
          {/* Subtle violet-indigo hair highlight */}
          <rect x="8" y="2" width="3" height="1" fill="#2E2754" />
          <rect x="13" y="2" width="2" height="1" fill="#2E2754" />

          {/* === FACE (Chibi Proportions) === */}
          <rect x="7" y="5" width="9" height="6" fill="#F2C6A6" />
          <rect x="6" y="6" width="1" height="4" fill="#E3AE8C" />
          <rect x="16" y="6" width="1" height="4" fill="#F2C6A6" />
          {/* Messy front bangs */}
          <rect x="7" y="4" width="2" height="2" fill="#141224" />
          <rect x="10" y="4" width="3" height="1" fill="#141224" />
          <rect x="14" y="4" width="2" height="2" fill="#141224" />

          {/* === GLASSES & EXPRESSIVE EYES === */}
          {/* Glasses frame */}
          <rect x="7" y="6" width="4" height="3" fill="#090A14" />
          <rect x="12" y="6" width="4" height="3" fill="#090A14" />
          <rect x="11" y="7" width="1" height="1" fill="#090A14" />
          {/* Cyan-tinted lenses */}
          <rect x="8" y="7" width="2" height="1" fill="#0E2A3A" />
          <rect x="13" y="7" width="2" height="1" fill="#0E2A3A" />

          {isBlinking ? (
            <>
              <rect x="8" y="7" width="2" height="1" fill="#7CF7FF" />
              <rect x="13" y="7" width="2" height="1" fill="#7CF7FF" />
            </>
          ) : isHappyEyes ? (
            <>
              <rect x="8" y="7" width="1" height="1" fill="#00F0FF" />
              <rect x="9" y="6" width="1" height="1" fill="#7CF7FF" />
              <rect x="13" y="7" width="1" height="1" fill="#00F0FF" />
              <rect x="14" y="6" width="1" height="1" fill="#7CF7FF" />
            </>
          ) : isFocusedEyes ? (
            <>
              <rect x="9" y="7" width="1" height="1" fill="#00F0FF" />
              <rect x="14" y="7" width="1" height="1" fill="#00F0FF" />
            </>
          ) : (
            <>
              <rect x="8" y="7" width="1" height="1" fill="#7CF7FF" />
              <rect x="9" y="7" width="1" height="1" fill="#FFFFFF" />
              <rect x="13" y="7" width="1" height="1" fill="#7CF7FF" />
              <rect x="14" y="7" width="1" height="1" fill="#FFFFFF" />
            </>
          )}

          {/* Subtle blush & friendly smile */}
          <rect x="7" y="9" width="1" height="1" fill="#E89A9A" opacity="0.65" />
          <rect x="15" y="9" width="1" height="1" fill="#E89A9A" opacity="0.65" />
          {state === 'celebrate' || state === 'arrive' ? (
            <rect x="10" y="9" width="3" height="1" fill="#A65E52" />
          ) : state === 'think' ? (
            <rect x="11" y="9" width="1" height="1" fill="#A65E52" />
          ) : (
            <rect x="10" y="9" width="2" height="1" fill="#A65E52" />
          )}

          {/* === CYBERFUNK OUTFIT (Dark Hoodie + Cyan/Violet/Magenta Trim) === */}
          {/* Collar / Hoodie neck */}
          <rect x="8" y="11" width="7" height="1" fill="#7A3BFF" />
          <rect x="10" y="11" width="3" height="1" fill="#FF2EF5" />
          {/* Torso */}
          <rect x="7" y="12" width="9" height="7" fill="#121426" />
          {/* Cyan center zipper & trim */}
          <rect x="11" y="12" width="1" height="7" fill="#00F0FF" />
          <rect x="7" y="18" width="9" height="1" fill="#7A3BFF" />
          {/* Subtle chest badge */}
          <rect x="13" y="14" width="2" height="1" fill="#00F0FF" />

          {/* === ARMS (State-Specific) === */}
          {state === 'celebrate' ? (
            <>
              {/* Both arms raised in victory */}
              <rect x="5" y="9" width="2" height="4" fill="#121426" />
              <rect x="5" y="8" width="2" height="1" fill="#F2C6A6" />
              <rect x="16" y="9" width="2" height="4" fill="#121426" />
              <rect x="16" y="8" width="2" height="1" fill="#F2C6A6" />
              {/* Mini Diploma / Certificate object */}
              <g transform={`translate(17, ${f % 2 === 0 ? 4 : 3})`}>
                <rect x="0" y="0" width="5" height="4" fill="#E5E8F2" />
                <rect x="0" y="0" width="5" height="1" fill="#00F0FF" />
                <rect x="1" y="2" width="3" height="1" fill="#7A3BFF" />
                <rect x="2" y="3" width="1" height="2" fill="#FF2EF5" />
              </g>
            </>
          ) : state === 'arrive' ? (
            <>
              {/* Left arm relaxed, right arm waving */}
              <rect x="5" y="13" width="2" height="4" fill="#121426" />
              <rect x="5" y="17" width="2" height="1" fill="#F2C6A6" />
              <rect x="16" y={f % 2 === 0 ? 9 : 10} width="2" height="4" fill="#121426" />
              <rect x="16" y={f % 2 === 0 ? 8 : 9} width="2" height="1" fill="#F2C6A6" />
            </>
          ) : state === 'work' ? (
            <>
              {/* Typing arms forward */}
              <rect x="6" y="13" width="2" height="3" fill="#121426" />
              <rect x="15" y="13" width="3" height="2" fill="#121426" />
              <rect x="17" y={f % 2 === 0 ? 14 : 15} width="2" height="1" fill="#F2C6A6" />
              {/* Mini Pixel Laptop + Glowing Terminal Effect */}
              <g transform="translate(18, 12)">
                {/* Screen */}
                <rect x="1" y="0" width="5" height="4" fill="#0A1020" />
                <rect x="0" y="0" width="1" height="4" fill="#7A3BFF" />
                <rect x="6" y="0" width="1" height="4" fill="#00F0FF" />
                {/* Animated code lines */}
                <rect x="2" y="1" width={f % 2 === 0 ? 3 : 2} height="1" fill="#00F0FF" />
                <rect x="2" y="2" width={f % 2 === 1 ? 3 : 2} height="1" fill="#FF2EF5" />
                {/* Base */}
                <rect x="-1" y="4" width="8" height="1" fill="#94A3B8" />
                <rect x="0" y="5" width="6" height="1" fill="#1E293B" />
              </g>
            </>
          ) : state === 'study' ? (
            <>
              {/* Holding a glowing cyan/violet document */}
              <rect x="6" y="13" width="2" height="4" fill="#121426" />
              <rect x="15" y="13" width="2" height="3" fill="#121426" />
              <rect x="16" y="15" width="2" height="1" fill="#F2C6A6" />
              <g transform="translate(17, 11)">
                <rect x="0" y="0" width="4" height="5" fill="#0B1324" />
                <rect x="0" y="0" width="4" height="1" fill="#00F0FF" />
                <rect x="1" y="2" width="2" height="1" fill="#7CF7FF" />
                <rect x="1" y="3" width="2" height="1" fill="#A855F7" />
              </g>
            </>
          ) : state === 'think' ? (
            <>
              {/* One hand near chin, subtle pixel thought indicator */}
              <rect x="5" y="13" width="2" height="4" fill="#121426" />
              <rect x="5" y="17" width="2" height="1" fill="#F2C6A6" />
              <rect x="15" y="11" width="2" height="3" fill="#121426" />
              <rect x="14" y="10" width="2" height="1" fill="#F2C6A6" />
              <rect
                x="18"
                y={f % 2 === 0 ? 3 : 4}
                width="2"
                height="2"
                fill="#00F0FF"
                opacity="0.85"
              />
              <rect x="17" y="6" width="1" height="1" fill="#7A3BFF" opacity="0.8" />
            </>
          ) : (
            <>
              {/* Default IDLE / WALK swinging arms */}
              <rect
                x={5 + (state === 'walk' && f === 1 ? 1 : 0)}
                y="13"
                width="2"
                height="4"
                fill="#121426"
              />
              <rect
                x={5 + (state === 'walk' && f === 1 ? 1 : 0)}
                y="17"
                width="2"
                height="1"
                fill="#F2C6A6"
              />
              <rect
                x={16 + (state === 'walk' && f === 3 ? -1 : 0)}
                y="13"
                width="2"
                height="4"
                fill="#121426"
              />
              <rect
                x={16 + (state === 'walk' && f === 3 ? -1 : 0)}
                y="17"
                width="2"
                height="1"
                fill="#F2C6A6"
              />
            </>
          )}

          {/* === LEGS & SNEAKERS === */}
          {/* Left leg */}
          <rect x={8 + leftLegX} y={19 + leftLegY} width="3" height="3" fill="#0B0C18" />
          <rect x={8 + leftLegX} y={22 + leftLegY} width="3" height="1" fill="#00F0FF" />
          {/* Right leg */}
          <rect x={12 + rightLegX} y={19 + rightLegY} width="3" height="3" fill="#0B0C18" />
          <rect x={12 + rightLegX} y={22 + rightLegY} width="3" height="1" fill="#00F0FF" />
        </g>
      </svg>
    </div>
  );
}
