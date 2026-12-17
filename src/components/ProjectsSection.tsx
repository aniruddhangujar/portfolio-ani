import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { ProjectAnimatedOverlay } from './ProjectAnimatedOverlay';

const ClayboundPreviewCanvas = lazy(() => import('./three/ClayboundPreviewCanvas'));

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onScrollToY: (y: number) => void;
}

export function ProjectsSection({ onSelectProject, onScrollToY }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleProjects = useMemo(
    () => PORTFOLIO_DATA.projects.filter((project) => project.visible && project.title.trim().length > 0),
    []
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const stage = stageRef.current;
      const rail = railRef.current;
      if (!stage || !rail) return;

      const updatePerspectiveCards = () => {
        const viewportCenter = window.innerWidth / 2;
        let closestIdx = 0;
        let closestDist = Infinity;

        cardRefs.current.slice(0, visibleProjects.length).forEach((card, idx) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const normOffset = Math.max(
            -1.4,
            Math.min(1.4, (cardCenter - viewportCenter) / (window.innerWidth * 0.55))
          );
          const absDist = Math.abs(cardCenter - viewportCenter);

          if (absDist < closestDist) {
            closestDist = absDist;
            closestIdx = idx;
          }

          const rotateY = -normOffset * 18;
          const scale = 1 - Math.min(0.14, Math.abs(normOffset) * 0.11);
          const translateY = Math.abs(normOffset) * 18;

          card.style.transform = `perspective(1400px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)}) translateY(${translateY.toFixed(1)}px)`;
        });

        setActiveIndex(closestIdx);
      };

      const getTravel = () => Math.max(0, rail.scrollWidth - stage.clientWidth);

      const tween = gsap.to(rail, {
        x: () => -getTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${Math.max(900, getTravel() * 1.15)}`,
          invalidateOnRefresh: true,
          onUpdate: () => {
            updatePerspectiveCards();
          },
          onRefresh: () => {
            updatePerspectiveCards();
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;
      updatePerspectiveCards();

      return () => {
        scrollTriggerRef.current = null;
        cardRefs.current.forEach((card) => {
          if (card) card.style.transform = '';
        });
      };
    });

    return () => mm.revert();
  }, [visibleProjects.length]);

  const scrollToProject = (index: number) => {
    if (visibleProjects.length === 0) return;
    const clamped = Math.max(0, Math.min(visibleProjects.length - 1, index));
    setActiveIndex(clamped);

    const st = scrollTriggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const progress =
        visibleProjects.length > 1 ? clamped / (visibleProjects.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * progress;
      onScrollToY(targetY);
      return;
    }

    const card = cardRefs.current[clamped];
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const activeProject = visibleProjects[activeIndex];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-[#05050A] overflow-x-clip"
    >
      {/* Ambient Stage Backdrop Glow reacting to active project's personality */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[760px] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: activeProject
            ? `radial-gradient(circle, ${activeProject.accentHex}24 0%, ${activeProject.accentSecondaryHex}1A 45%, transparent 72%)`
            : 'radial-gradient(circle, rgba(0,240,255,0.12) 0%, rgba(255,46,245,0.1) 45%, transparent 72%)',
        }}
      />

      {/* Pinned Stage Container on Desktop */}
      <div
        ref={stageRef}
        className="relative flex min-h-screen w-full flex-col justify-between pt-20 pb-8 lg:pt-20 lg:pb-7"
      >
        {/* Top Stage Header + Stepper Controls */}
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-pixel-micro text-[11px] tracking-[0.24em] text-[#FF2EF5] uppercase">
              02 // SELECTED PROJECTS
            </p>
            <h2 className="mt-2 font-pixel chrome-text text-[clamp(2.4rem,6.6vw,5.1rem)] font-bold leading-[0.92] uppercase">
              DYNAMIC WORK
            </h2>
          </div>

          {/* Interactive Project Stepper / Index Pills */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] p-1">
              {visibleProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToProject(idx)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-pixel-micro text-[10px] tracking-[0.15em] transition-all focus-visible:outline-2 focus-visible:outline-[#00F0FF] ${
                    activeIndex === idx
                      ? 'bg-gradient-to-r from-[#00F0FF] to-[#7A3BFF] text-[#05050A] font-bold'
                      : 'text-[#A2A7BF] hover:text-white'
                  }`}
                >
                  {proj.index}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => scrollToProject(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF] disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => scrollToProject(activeIndex + 1)}
                disabled={activeIndex >= visibleProjects.length - 1}
                className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF] disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Kinetic 3D Browser Rail (Desktop) / Swipeable Row (Mobile) */}
        <div className="relative mt-5 lg:mt-4 w-full overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
          <div
            ref={railRef}
            className="flex flex-nowrap items-center gap-6 sm:gap-10 px-5 sm:px-8 lg:px-[18vw] w-max lg:w-max"
          >
            {visibleProjects.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="group relative w-[86vw] sm:w-[68vw] md:w-[54vw] lg:w-[44vw] max-w-[650px] shrink-0 will-change-transform transition-shadow duration-300"
              >
                <article
                  className="cyber-glass relative overflow-hidden rounded-3xl border border-white/15 shadow-[0_30px_70px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:border-white/35"
                  style={{
                    boxShadow: `0 30px 70px rgba(0, 0, 0, 0.8), 0 0 36px ${project.accentHex}14`,
                  }}
                >
                  {/* Per-Project Personality Top Accent Bar */}
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full"
                    style={{
                      background: `linear-gradient(90deg, ${project.accentHex} 0%, ${project.accentSecondaryHex} 100%)`,
                    }}
                  />

                  {/* Cyber-Browser Window Chrome */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#090A14]/90 px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/25 group-hover:bg-[#FF5F56] transition-colors" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/25 group-hover:bg-[#FFBD2E] transition-colors" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/25 group-hover:bg-[#27C93F] transition-colors" />
                      </div>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="truncate rounded-md border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono-tech text-[11px] text-[#A2A7BF] transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF]"
                      >
                        {project.urlDisplay} ↗
                      </a>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="hidden sm:inline-block rounded-full border px-2.5 py-0.5 font-pixel-micro text-[9px] tracking-[0.16em]"
                        style={{
                          borderColor: `${project.accentHex}55`,
                          color: project.accentHex,
                          backgroundColor: `${project.accentHex}14`,
                        }}
                      >
                        {project.vibeTag}
                      </span>
                      <span className="font-pixel-micro text-[10px] text-white/45">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Website Preview Screen (Mouse, Touch & Keyboard Accessible) */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${project.title} project details`}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden bg-[#06060D] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#00F0FF]"
                  >
                    {project.id === 'claybound' ? (
                      <Suspense
                        fallback={
                          <img
                            src={project.image}
                            alt={`${project.title} project preview`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        }
                      >
                        <ClayboundPreviewCanvas />
                      </Suspense>
                    ) : (
                      <>
                        <img
                          src={project.image}
                          alt={`${project.title} project preview`}
                          loading="lazy"
                          className="project-img-drift h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />
                        <ProjectAnimatedOverlay projectId={project.id} />
                      </>
                    )}
                    {/* Subtle Vignette & Hover Live Preview Badge */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050A]/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-35"
                    />
                    <div className="pointer-events-none absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#05050A]/85 px-3.5 py-1.5 font-pixel-micro text-[10px] tracking-[0.14em] text-white backdrop-blur-md">
                        <ExternalLink className="h-3 w-3" style={{ color: project.accentHex }} />
                        <span>OPEN PROJECT</span>
                      </span>
                    </div>
                  </div>

                  {/* Project Metadata & Action Row */}
                  <div className="flex flex-col gap-4 p-5 sm:p-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className="font-pixel text-2xl font-bold"
                          style={{ color: project.accentHex }}
                        >
                          {project.index}
                        </span>
                        <h3 className="font-pixel text-2xl sm:text-3xl font-bold text-white uppercase">
                          {project.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 max-w-md text-xs sm:text-sm text-[#A2A7BF]">
                        {project.tagline}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[10px] text-[#C8CCE0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span
                        className="font-pixel-micro text-[10px] tracking-[0.14em]"
                        style={{ color: project.accentHex }}
                      >
                        {project.impactMetric}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border px-3.5 py-2 font-pixel-micro text-[10px] tracking-[0.14em] transition-all focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
                          style={{
                            borderColor: `${project.accentHex}55`,
                            backgroundColor: `${project.accentHex}16`,
                            color: project.accentHex,
                          }}
                        >
                          <span>{project.liveUrl === project.repoUrl ? 'REPO' : 'LIVE'}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 font-pixel-micro text-[10px] tracking-[0.14em] text-white transition-all hover:border-[#00F0FF] hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
                        >
                          <span>INSPECT</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Progress Telemetry Bar */}
        <div className="mx-auto mt-6 flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 text-xs text-[#8E94B0]">
          <div className="font-pixel-micro text-[10px] tracking-[0.18em]">
            ACTIVE FRAME //{' '}
            <span className="text-white">
              {activeProject?.index} — {activeProject?.title}
            </span>
          </div>
          <div className="hidden lg:block font-mono-tech text-[11px] text-white/45">
            Scroll down to glide through 3D rail • Click or press Enter on any project
          </div>
        </div>
      </div>
    </section>
  );
}
