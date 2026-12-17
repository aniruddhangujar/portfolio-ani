import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { X, Sparkles, ExternalLink, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

const ClayboundPreviewCanvas = lazy(() => import('./three/ClayboundPreviewCanvas'));

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  useEffect(() => {
    if (!project) return;
    setActiveScreenshot(0);
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots.length > 0 ? project.screenshots : [project.image];
  const currentImage = screenshots[activeScreenshot] ?? project.image;
  const hasSeparateLiveUrl = Boolean(project.liveUrl) && project.liveUrl !== project.repoUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#05050A]/85 backdrop-blur-xl"
      />

      {/* Modal Window */}
      <div className="cyber-glass relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
        {/* Per-Project Accent Top Bar */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full"
          style={{
            background: `linear-gradient(90deg, ${project.accentHex} 0%, ${project.accentSecondaryHex} 100%)`,
          }}
        />

        {/* Browser Chrome Top */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#090A13]/95 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
            </div>
            {(project.liveUrl || project.repoUrl) && (
              <a
                href={project.liveUrl || project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 truncate rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tech text-[11px] text-[#00F0FF] hover:border-[#00F0FF]/50"
              >
                <span className="truncate">https://{project.urlDisplay}</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="cursor-pointer rounded-full border border-white/15 bg-white/5 p-2 text-white transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Screenshot Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
          {project.id === 'claybound' ? (
            <Suspense
              fallback={
                <img
                  src={currentImage}
                  alt={`${project.title} screenshot ${activeScreenshot + 1}`}
                  className="h-full w-full object-cover"
                />
              }
            >
              <ClayboundPreviewCanvas />
            </Suspense>
          ) : (
            <img
              src={currentImage}
              alt={`${project.title} screenshot ${activeScreenshot + 1}`}
              className="h-full w-full object-cover"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0C16] to-transparent"
          />
        </div>

        {screenshots.length > 1 && (
          <div className="flex items-center gap-2 border-b border-white/10 bg-[#090A13]/70 px-6 py-3 overflow-x-auto">
            {screenshots.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveScreenshot(idx)}
                aria-label={`View screenshot ${idx + 1}`}
                className={`cursor-pointer overflow-hidden rounded-lg border transition-all shrink-0 ${
                  activeScreenshot === idx
                    ? 'border-[#00F0FF] ring-1 ring-[#00F0FF]'
                    : 'border-white/15 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" className="h-12 w-20 object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-pixel-micro text-xs"
                  style={{ color: project.accentHex }}
                >
                  {project.index}
                </span>
                <span className="font-mono-tech text-xs text-white/55">
                  {project.client} • {project.year}
                </span>
                {project.vibeTag && (
                  <span
                    className="rounded-full border px-2.5 py-0.5 font-pixel-micro text-[9px] tracking-[0.14em]"
                    style={{
                      borderColor: `${project.accentHex}55`,
                      color: project.accentHex,
                      backgroundColor: `${project.accentHex}14`,
                    }}
                  >
                    {project.vibeTag}
                  </span>
                )}
              </div>
              <h3
                id="project-modal-title"
                className="mt-2 font-pixel text-3xl sm:text-5xl font-bold text-white uppercase"
              >
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#A2A7BF]">{project.tagline}</p>
            </div>

            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2"
              style={{
                borderColor: `${project.accentHex}55`,
                backgroundColor: `${project.accentHex}14`,
              }}
            >
              <Sparkles className="h-4 w-4" style={{ color: project.accentHex }} />
              <span className="font-pixel-micro text-[11px] tracking-[0.12em] text-white">
                {project.impactMetric}
              </span>
            </div>
          </div>

          {/* Overview */}
          <div className="mt-6">
            <div className="font-pixel-micro text-[10px] tracking-[0.2em] text-white/55">
              OVERVIEW
            </div>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#E2E5F2]">
              {project.summary}
            </p>
          </div>

          {/* What It Does & What I Built */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="font-pixel-micro text-[10px] tracking-[0.2em] text-[#FF2EF5]">
                WHAT IT DOES
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#B6BBD1]">{project.whatItDoes}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="font-pixel-micro text-[10px] tracking-[0.2em] text-[#00F0FF]">
                WHAT I BUILT
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#B6BBD1]">{project.whatIBuilt}</p>
            </div>
          </div>

          {/* Key Features */}
          {project.keyFeatures.length > 0 && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="font-pixel-micro text-[10px] tracking-[0.2em] text-[#FF944D]">
                KEY FEATURES
              </div>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D0D4E6]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accentHex }}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies & Links */}
          <div className="mt-7 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 font-pixel-micro text-[10px] tracking-[0.18em] text-white/50">
                TECHNOLOGIES
              </div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 font-mono-tech text-xs text-[#E5E8F2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2.5 font-pixel-micro text-[11px] tracking-[0.14em] text-white transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {hasSeparateLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/45 bg-[#00F0FF]/15 px-4 py-2.5 font-pixel-micro text-[11px] tracking-[0.14em] text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/25 focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
                >
                  <span>LIVE SITE</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
