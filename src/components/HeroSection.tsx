import { lazy, Suspense, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { CyberPillButton } from './CyberPillButton';

const HeroAmbientCanvas = lazy(() =>
  import('./three/HeroAmbientCanvas').then((m) => ({ default: m.HeroAmbientCanvas }))
);

interface HeroSectionProps {
  onExploreWork: () => void;
  onScrollToAbout: () => void;
}

export function HeroSection({ onExploreWork, onScrollToAbout }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headWrapperRef = useRef<HTMLDivElement>(null);
  const headTiltRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const leftCopyRef = useRef<HTMLDivElement>(null);
  const rightCtaRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Rise-from-below hero load choreography
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([headWrapperRef.current, headlineRef.current, leftCopyRef.current, rightCtaRef.current], {
          opacity: 1,
          y: 0,
          yPercent: 0,
          scale: 1,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        headlineRef.current,
        { y: 36, opacity: 0, letterSpacing: '0.08em' },
        { y: 0, opacity: 1, letterSpacing: '-0.02em', duration: 0.95 }
      )
        .fromTo(
          headWrapperRef.current,
          { yPercent: 90, opacity: 0, scale: 0.9 },
          { yPercent: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power4.out' },
          '-=0.55'
        )
        .fromTo(
          leftCopyRef.current,
          { x: -28, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8 },
          '-=0.7'
        )
        .fromTo(
          rightCtaRef.current,
          { x: 28, opacity: 0, scale: 0.9 },
          { x: 0, opacity: 1, scale: 1, duration: 0.8 },
          '-=0.75'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mouse-tracked 3D perspective tilt on Ani's 3D head
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerRef.current = { x: nx, y: ny };
    };

    const tick = () => {
      currentX += (pointerRef.current.x - currentX) * 0.08;
      currentY += (pointerRef.current.y - currentY) * 0.08;

      if (headTiltRef.current) {
        headTiltRef.current.style.transform = `perspective(1200px) rotateY(${(
          currentX * 10
        ).toFixed(2)}deg) rotateX(${(-currentY * 7).toFixed(2)}deg) translate3d(${(
          currentX * 12
        ).toFixed(1)}px, ${(currentY * 8).toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#05050A] pt-24 sm:pt-28 pb-0"
    >
      {/* Ambient Cyber Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(122,59,255,0.22)_0%,rgba(0,240,255,0.1)_40%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[440px] w-[580px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,46,245,0.22)_0%,rgba(0,240,255,0.14)_45%,transparent_75%)] blur-3xl"
      />

      {/* Three.js Cyber Orbital Ring & Particle Field */}
      <Suspense fallback={null}>
        <HeroAmbientCanvas pointer={pointerRef} />
      </Suspense>

      {/* Main Hero Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8">
        {/* Top Giant Pixelated-Yet-Professional Headline */}
        <div className="relative z-10 mt-2 sm:mt-4 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
            <span className="font-pixel-micro text-[10px] tracking-[0.22em] text-[#A2A7BF]">
              {PORTFOLIO_DATA.hero.roleTitle.toUpperCase()}
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="font-pixel chrome-text select-none text-[clamp(3.3rem,12.2vw,10.5rem)] font-bold leading-[0.88] tracking-tight uppercase drop-shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
          >
            {PORTFOLIO_DATA.hero.greetingLine}{' '}
            <span className="relative inline-block">
              <span className="holo-text">{PORTFOLIO_DATA.hero.name}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 top-2 hidden sm:inline-block font-pixel-micro text-[10px] tracking-[0.2em] text-[#00F0FF]"
              >
                .01
              </span>
            </span>
          </h1>
        </div>

        {/* Lower Stage: Left Bio + Center 3D Head Rising From Bottom + Right Tilted CTA */}
        <div className="relative mt-6 sm:mt-0 flex flex-1 flex-col lg:grid lg:grid-cols-12 lg:items-end gap-8 lg:gap-4">
          {/* Left Bio Copy */}
          <div
            ref={leftCopyRef}
            className="order-2 lg:order-1 lg:col-span-4 pb-4 lg:pb-12 lg:pr-8 text-center lg:text-left z-30"
          >
            <p className="mx-auto lg:mx-0 max-w-md rounded-2xl bg-[#05050A]/65 px-4 py-3.5 backdrop-blur-sm border border-white/10 font-pixel text-[15px] sm:text-[17px] leading-[1.6] tracking-[0.02em] text-[#E6E9F5] shadow-[0_8px_30px_rgba(5,5,10,0.65)]">
              {PORTFOLIO_DATA.hero.taglineBody}
            </p>
          </div>

          {/* Center 3D Character Head Rising From Below */}
          <div className="order-1 lg:order-2 lg:col-span-4 relative flex items-end justify-center z-20 -mt-4 sm:-mt-14 lg:-mt-24">
            <div
              ref={headWrapperRef}
              className="relative flex items-end justify-center will-change-transform"
            >
              {/* Dual Neon Rim Halo Behind Ani's Head */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1/2 h-64 w-64 sm:h-80 sm:w-80 -translate-x-1/2 rounded-full bg-[conic-gradient(from_180deg,rgba(0,240,255,0.42),rgba(255,46,245,0.42),rgba(122,59,255,0.35),rgba(0,240,255,0.42))] blur-2xl opacity-75"
              />

              <div ref={headTiltRef} className="relative will-change-transform">
                <img
                  src={PORTFOLIO_DATA.hero.headImage}
                  alt="Stylized 3D cyberfunk portrait of Ani wearing holographic tinted shades"
                  className="relative z-10 h-[290px] sm:h-[390px] lg:h-[470px] w-auto object-contain select-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.95)]"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Tilted Holographic Explore CTA */}
          <div
            ref={rightCtaRef}
            className="order-3 lg:col-span-4 flex flex-col items-center lg:items-end justify-end pb-8 lg:pb-12 z-20 gap-5"
          >
            <CyberPillButton tilted onClick={onExploreWork} className="px-8 py-4 text-sm">
              {PORTFOLIO_DATA.hero.ctaLabel}
            </CyberPillButton>

            <button
              type="button"
              onClick={onScrollToAbout}
              className="cursor-pointer group inline-flex items-center gap-2 font-pixel-micro text-[10px] tracking-[0.24em] text-[#8E94B0] hover:text-[#00F0FF] transition-colors focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
            >
              <span>SCROLL TO ENTER</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-y-1">
                ↓
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Edge Seamless Fade into About Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05050A] to-transparent z-30"
      />
    </section>
  );
}
