import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-reveal-card', {
        y: 24,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: gridRef.current,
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

  const tabs = ['ALL', ...PORTFOLIO_DATA.skills.groups.map((g) => g.category)];
  const visibleGroups =
    activeCategory === 'ALL'
      ? PORTFOLIO_DATA.skills.groups
      : PORTFOLIO_DATA.skills.groups.filter((g) => g.category === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full bg-[#05050A] py-24 sm:py-28 overflow-x-clip"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.1)_0%,rgba(255,46,245,0.08)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 border-t border-white/10 pt-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-pixel-micro text-[11px] tracking-[0.24em] text-[#00F0FF] uppercase">
              {PORTFOLIO_DATA.skills.eyebrow}
            </p>
            <h2 className="mt-2 font-pixel chrome-text text-[clamp(2.5rem,7vw,5.4rem)] font-bold leading-[0.92] uppercase">
              {PORTFOLIO_DATA.skills.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A2A7BF]">
            {PORTFOLIO_DATA.skills.description}
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {tabs.map((tab) => {
            const selected = activeCategory === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`cursor-pointer rounded-full px-4 py-1.5 font-pixel-micro text-[10px] tracking-[0.15em] transition-all focus-visible:outline-2 focus-visible:outline-[#00F0FF] ${
                  selected
                    ? 'bg-gradient-to-r from-[#7A3BFF] to-[#FF2EF5] text-white shadow-[0_0_18px_rgba(255,46,245,0.38)]'
                    : 'border border-white/15 bg-white/[0.03] text-[#A2A7BF] hover:border-white/35 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div
          ref={gridRef}
          className={`mt-8 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-12'
          }`}
        >
          {visibleGroups.map((group, idx) => {
            const colSpan =
              visibleGroups.length === 1
                ? 'lg:col-span-1'
                : idx === 0
                  ? 'lg:col-span-12'
                  : 'lg:col-span-6';

            return (
              <div
                key={group.id}
                className={`skills-reveal-card cyber-glass rounded-2xl p-6 sm:p-7 transition-colors hover:border-white/25 ${colSpan}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: group.accentHex }}
                    />
                    <h3
                      className="font-pixel-micro text-[11px] sm:text-xs tracking-[0.2em]"
                      style={{ color: group.accentHex }}
                    >
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-[11px] text-white/45">
                    {group.items.length} {group.items.length === 1 ? 'ITEM' : 'ITEMS'}
                  </span>
                </div>

                <p className="mt-2 text-xs sm:text-sm text-[#8E94B0]">{group.subtitle}</p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono-tech text-xs sm:text-[13px] text-[#E5E8F2] transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
