import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA, type BuildingNowGroup, type BuildingNowItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

function BuildingNowTile({
  item,
  groupLabel,
}: {
  item: BuildingNowItem;
  groupLabel: BuildingNowGroup['label'];
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(item.image && item.image.trim().length > 0 && !imgFailed);

  return (
    <article
      className="building-reveal-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B14]/85 p-5 sm:p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25"
      style={{
        boxShadow: `0 12px 30px rgba(0, 0, 0, 0.55)`,
      }}
    >
      {/* Top specular accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-0 h-px opacity-75 transition-opacity group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${item.accentHex}, transparent)`,
        }}
      />

      <div>
        {/* Status & Group micro-bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-pixel-micro text-[9px] tracking-[0.16em] uppercase"
            style={{
              borderColor: `${item.accentHex}55`,
              backgroundColor: `${item.accentHex}14`,
              color: item.accentHex,
            }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: item.accentHex,
                boxShadow: `0 0 8px ${item.accentHex}`,
              }}
            />
            {item.status}
          </span>

          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#6C728D] uppercase">
            {groupLabel}
          </span>
        </div>

        {/* Conditional media preview slot (only renders when a real asset path is provided) */}
        {showImage && item.image && (
          <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#05050A]">
            <img
              src={item.image}
              alt={`${item.title} preview`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        )}

        <h3 className="mt-4 font-sans-body text-base sm:text-lg font-semibold leading-snug text-white">
          {item.title}
        </h3>

        <p className="mt-2 font-sans-body text-xs sm:text-sm leading-relaxed text-[#A2A7BF]">
          {item.description}
        </p>
      </div>

      {/* Footer: Tech tags + Optional Live Link */}
      <div className="mt-5 flex flex-col gap-3 pt-3 border-t border-white/[0.07]">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[11px] text-[#CBD0E6]"
            >
              {tag}
            </span>
          ))}
        </div>

        {item.liveUrl && (
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-pixel-micro text-[10px] tracking-[0.16em] text-[#00F0FF] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
          >
            <span>VISIT LIVE PREVIEW</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function BuildingNowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeGroup, setActiveGroup] = useState<'ALL' | BuildingNowGroup['id']>('ALL');

  const { eyebrow, heading, description, groups } = PORTFOLIO_DATA.buildingNow;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.building-reveal-card', {
        y: 22,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const visibleGroups =
    activeGroup === 'ALL' ? groups : groups.filter((group) => group.id === activeGroup);

  const filterOptions: Array<{ id: 'ALL' | BuildingNowGroup['id']; label: string }> = [
    { id: 'ALL', label: 'ALL' },
    ...groups.map((g) => ({ id: g.id, label: g.label })),
  ];

  return (
    <section
      id="building"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#05050A] py-24 sm:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[20%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.09)_0%,rgba(122,59,255,0.06)_50%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 border-t border-white/10 pt-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-pixel-micro text-[11px] tracking-[0.24em] text-[#00F0FF] uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-pixel chrome-text text-[clamp(2.5rem,7vw,5.4rem)] font-bold leading-[0.92] uppercase">
              {heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A2A7BF]">{description}</p>
        </div>

        {/* Interactive Group Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter building now groups"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {filterOptions.map((tab) => {
            const selected = activeGroup === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActiveGroup(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 font-pixel-micro text-[10px] tracking-[0.15em] transition-all focus-visible:outline-2 focus-visible:outline-[#00F0FF] ${
                  selected
                    ? 'bg-gradient-to-r from-[#00F0FF] via-[#7A3BFF] to-[#FF2EF5] text-white shadow-[0_0_18px_rgba(0,240,255,0.3)]'
                    : 'border border-white/15 bg-white/[0.03] text-[#A2A7BF] hover:border-white/35 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Groups Stack */}
        <div ref={contentRef} className="mt-10 flex flex-col gap-10">
          {visibleGroups.map((group) => (
            <div key={group.id} className="flex flex-col gap-4">
              {/* Subtle terminal-inspired group header */}
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/10 bg-[#080912]/90 px-4 py-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Terminal
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: group.accentHex }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono-tech text-xs font-medium truncate"
                    style={{ color: group.accentHex }}
                  >
                    {group.command}
                  </span>
                  <span className="font-pixel-micro text-[10px] tracking-[0.18em] text-white uppercase">
                    {group.label}
                  </span>
                </div>
                <p className="font-sans-body text-xs text-[#8E94B0]">{group.subtitle}</p>
              </div>

              {/* Responsive Tile Grid */}
              <div
                className={`grid grid-cols-1 gap-5 ${
                  group.items.length >= 4
                    ? 'sm:grid-cols-2 lg:grid-cols-3'
                    : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {group.items.map((item) => (
                  <BuildingNowTile key={item.id} item={item} groupLabel={group.label} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
