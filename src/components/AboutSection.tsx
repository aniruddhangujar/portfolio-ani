import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { CyberPillButton } from './CyberPillButton';

const AboutSculpturesCanvas = lazy(() =>
  import('./three/AboutSculpturesCanvas').then((m) => ({
    default: m.AboutSculpturesCanvas,
  }))
);

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onExploreWork: () => void;
}

export function AboutSection({ onExploreWork }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [selectedLike, setSelectedLike] = useState<string | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        scrollProgressRef.current = 0.55;
        return;
      }

      ScrollTrigger.create({
        trigger: stageRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      gsap.from('.about-reveal-item', {
        y: 28,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: bentoRef.current,
          start: 'top 84%',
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

  return (
    <section id="about" ref={sectionRef} className="relative w-full bg-[#05050A]">
      {/* Part 1: Scroll-Into-Frame 3D Stage */}
      <div
        ref={stageRef}
        className="relative flex min-h-[78vh] w-full items-center justify-center overflow-hidden px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-20"
      >
        {/* Ambient Radial Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(122,59,255,0.16)_0%,rgba(0,240,255,0.08)_40%,transparent_72%)] blur-3xl"
        />

        {/* Real-time 3D Sculptures Gliding Into Frame on Scroll */}
        <Suspense fallback={null}>
          <AboutSculpturesCanvas scrollProgress={scrollProgressRef} />
        </Suspense>

        {/* Centered Editorial Bio & Pill CTA */}
        <div className="relative z-20 mx-auto max-w-2xl text-center">
          <p className="mb-3 font-pixel-micro text-[11px] tracking-[0.26em] text-[#00F0FF] uppercase">
            01 // WHO IS ANI
          </p>

          <h2 className="font-pixel chrome-text text-[clamp(3rem,9vw,6.8rem)] font-bold leading-[0.9] tracking-tight uppercase">
            {PORTFOLIO_DATA.about.heading}
          </h2>

          <p className="mt-6 text-base sm:text-xl leading-relaxed text-[#E7E9F4] font-medium">
            {PORTFOLIO_DATA.about.leadParagraph}
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A2A7BF]">
            {PORTFOLIO_DATA.about.secondaryParagraph}
          </p>

          <div className="mt-8 flex justify-center">
            <CyberPillButton onClick={onExploreWork} className="px-8 py-3.5">
              {PORTFOLIO_DATA.about.ctaLabel}
            </CyberPillButton>
          </div>
        </div>
      </div>

      {/* Part 2: Personal Story & "What I Like" Bento Grid */}
      <div ref={bentoRef} className="relative z-20 mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-t border-white/10 pt-10">
          <div>
            <p className="font-pixel-micro text-[11px] tracking-[0.22em] text-[#FF2EF5]">
              HOW I THINK &amp; BUILD
            </p>
            <h3 className="mt-2 font-pixel text-3xl sm:text-5xl font-bold text-white uppercase">
              THE STORY BEHIND THE CODE
            </h3>
          </div>
          <p className="max-w-md text-sm text-[#A2A7BF]">
            Art-school instincts meet engineering curiosity — building web apps, AI experiments,
            and interactive worlds from Mumbai.
          </p>
        </div>

        {/* Bento Grid: Personal Story Cards + What I Like Cluster */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: 3 Personal Story Cards */}
          <div className="about-reveal-item lg:col-span-7 grid grid-cols-1 gap-4">
            {PORTFOLIO_DATA.about.storyCards.map((card) => (
              <div
                key={card.code}
                className="cyber-glass rounded-2xl p-6 transition-colors hover:border-[#FF2EF5]/40"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-md border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-2.5 py-0.5 font-pixel-micro text-[10px] tracking-[0.18em] text-[#00F0FF]">
                    {card.code}
                  </span>
                  <h4 className="font-pixel text-xl sm:text-2xl font-bold text-white">
                    {card.title}
                  </h4>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A2A7BF]">{card.text}</p>
              </div>
            ))}
          </div>

          {/* Right 5 Cols: "WHAT I LIKE" Interactive Visual Cluster */}
          <div className="about-reveal-item cyber-glass lg:col-span-5 flex flex-col justify-between rounded-2xl p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-pixel-micro text-[11px] tracking-[0.2em] text-[#00F0FF]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF2EF5]" />
                  <span>WHAT I LIKE</span>
                </span>
                <span className="font-mono-tech text-[11px] text-white/45">
                  {PORTFOLIO_DATA.about.likes.length} THINGS
                </span>
              </div>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#A2A7BF]">
                The creative hobbies and obsessions that fuel my side projects and visual style.
              </p>

              {/* Visual Cards / Interactive Tags Grid */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PORTFOLIO_DATA.about.likes.map((like) => {
                  const isActive = selectedLike === like.label;
                  return (
                    <button
                      key={like.label}
                      type="button"
                      onClick={() =>
                        setSelectedLike((prev) => (prev === like.label ? null : like.label))
                      }
                      aria-pressed={isActive}
                      className={`group cursor-pointer flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#00F0FF] ${
                        isActive
                          ? 'bg-white/[0.08] text-white'
                          : 'border-white/10 bg-white/[0.03] text-[#E5E8F2] hover:border-white/25 hover:bg-white/[0.06]'
                      }`}
                      style={
                        isActive
                          ? {
                              borderColor: `${like.accentHex}88`,
                              boxShadow: `0 0 20px ${like.accentHex}24`,
                            }
                          : undefined
                      }
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
                          style={{ backgroundColor: like.accentHex }}
                        />
                        <span className="font-pixel text-sm sm:text-[15px] leading-snug text-white">
                          {like.label}
                        </span>
                      </span>
                      <span
                        className="shrink-0 rounded-md px-1.5 py-0.5 font-pixel-micro text-[8px] tracking-[0.14em]"
                        style={{
                          color: like.accentHex,
                          backgroundColor: `${like.accentHex}18`,
                        }}
                      >
                        {like.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#8E94B0]">
              <span>Sketchbook + VS Code + curiosity</span>
              <span className="font-pixel-micro text-[10px] text-[#FF944D]">MUMBAI // IN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
