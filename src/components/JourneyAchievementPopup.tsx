export interface JourneyAchievement {
  index: 0 | 1 | 2;
  tag: string;
  title: string;
  subtitle: string;
  meta: string;
  accent: 'cyan' | 'violet' | 'magenta';
}

export const JOURNEY_ACHIEVEMENTS: readonly JourneyAchievement[] = [
  {
    index: 0,
    tag: '✦ ACHIEVEMENT UNLOCKED',
    title: 'FOUNDATION BUILT',
    subtitle: 'Diploma in Computer Engineering',
    meta: '89.71%',
    accent: 'cyan',
  },
  {
    index: 1,
    tag: '✦ ACHIEVEMENT UNLOCKED',
    title: 'FIRST INDUSTRY EXPERIENCE',
    subtitle: 'Hertzsoft Technologies · 2025',
    meta: 'Star Performer / Outstanding Contributor',
    accent: 'violet',
  },
  {
    index: 2,
    tag: '✦ CURRENT CHAPTER',
    title: 'ENGINEERING IN PROGRESS',
    subtitle: 'Xavier Institute of Engineering',
    meta: '2026–2029',
    accent: 'magenta',
  },
] as const;

interface JourneyAchievementPopupProps {
  achievement: JourneyAchievement | null;
  visible: boolean;
  compact?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

function PixelBadgeIcon({ accent }: { accent: JourneyAchievement['accent'] }) {
  const color =
    accent === 'magenta' ? '#FF2EF5' : accent === 'violet' ? '#A855F7' : '#00F0FF';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="h-4 w-4 shrink-0"
      style={{ filter: `drop-shadow(0 0 6px ${color})` }}
    >
      {accent === 'cyan' && (
        <>
          <rect x="2" y="2" width="8" height="6" fill="#0E172A" />
          <rect x="2" y="2" width="8" height="1" fill="#00F0FF" />
          <rect x="3" y="4" width="6" height="1" fill="#7CF7FF" />
          <rect x="3" y="6" width="4" height="1" fill="#7A3BFF" />
          <rect x="5" y="8" width="2" height="2" fill="#FF2EF5" />
        </>
      )}
      {accent === 'violet' && (
        <>
          <rect x="1" y="2" width="10" height="6" fill="#0E1024" />
          <rect x="1" y="2" width="10" height="1" fill="#7A3BFF" />
          <rect x="3" y="4" width="3" height="1" fill="#00F0FF" />
          <rect x="3" y="6" width="5" height="1" fill="#FF2EF5" />
          <rect x="0" y="8" width="12" height="1" fill="#94A3B8" />
        </>
      )}
      {accent === 'magenta' && (
        <>
          <rect x="5" y="1" width="2" height="2" fill="#FF2EF5" />
          <rect x="5" y="9" width="2" height="2" fill="#FF2EF5" />
          <rect x="1" y="5" width="2" height="2" fill="#00F0FF" />
          <rect x="9" y="5" width="2" height="2" fill="#00F0FF" />
          <rect x="4" y="4" width="4" height="4" fill="#E9D5FF" />
        </>
      )}
    </svg>
  );
}

export function JourneyAchievementPopup({
  achievement,
  visible,
  compact = false,
  reducedMotion = false,
  className = '',
}: JourneyAchievementPopupProps) {
  if (!achievement) return null;

  const borderClass =
    achievement.accent === 'magenta'
      ? 'border-[#FF2EF5]/55 shadow-[0_10px_28px_rgba(0,0,0,0.72),0_0_18px_rgba(255,46,245,0.22)]'
      : achievement.accent === 'violet'
        ? 'border-[#7A3BFF]/60 shadow-[0_10px_28px_rgba(0,0,0,0.72),0_0_18px_rgba(122,59,255,0.22)]'
        : 'border-[#00F0FF]/55 shadow-[0_10px_28px_rgba(0,0,0,0.72),0_0_18px_rgba(0,240,255,0.2)]';

  const tagColor =
    achievement.accent === 'magenta'
      ? 'text-[#FF8AF9]'
      : achievement.accent === 'violet'
        ? 'text-[#D8B4FE]'
        : 'text-[#7CF7FF]';

  return (
    <div
      className={`relative pointer-events-none select-none rounded-xl border bg-[#070914]/92 backdrop-blur-md ${borderClass} ${
        compact ? 'px-3 py-2 max-w-[260px]' : 'px-3.5 py-2.5 w-[245px]'
      } ${
        reducedMotion
          ? visible
            ? 'opacity-100'
            : 'opacity-0'
          : `transition-all duration-300 ease-out ${
              visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-1.5 scale-95'
            }`
      } ${className}`}
      aria-hidden="true"
    >
      {/* Restrained pixel particles on active notification */}
      {visible && !reducedMotion && !compact && (
        <div className="pointer-events-none absolute -inset-1.5">
          <span
            className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 bg-[#00F0FF] shadow-[0_0_6px_#00F0FF]"
          />
          <span
            className="absolute right-3 -top-1 h-1 w-1 bg-[#FF2EF5] shadow-[0_0_5px_#FF2EF5]"
          />
          <span
            className="absolute -left-0.5 -bottom-0.5 h-1 w-1 bg-[#7A3BFF] shadow-[0_0_5px_#7A3BFF]"
          />
        </div>
      )}

      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04]">
          <PixelBadgeIcon accent={achievement.accent} />
        </div>
        <div className="min-w-0">
          <p className={`font-pixel-micro text-[8px] tracking-[0.16em] uppercase ${tagColor}`}>
            {achievement.tag}
          </p>
          <p className="mt-0.5 font-pixel text-xs font-bold tracking-wide text-white leading-tight">
            {achievement.title}
          </p>
          <p className="mt-0.5 font-sans-body text-[11px] text-[#CBD0E6] leading-snug">
            {achievement.subtitle}
          </p>
          <p className="mt-0.5 font-mono-tech text-[10px] font-medium text-[#7CF7FF]">
            {achievement.meta}
          </p>
        </div>
      </div>
    </div>
  );
}
