import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface FooterSectionProps {
  onNavigate: (sectionId: string) => void;
  onScrollToTop: () => void;
}

export function FooterSection({ onNavigate, onScrollToTop }: FooterSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.brand.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PORTFOLIO_DATA.brand.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#05050A] pt-24 pb-8"
    >
      {/* Footer Ambient Cyber Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,46,245,0.16)_0%,rgba(0,240,255,0.1)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Row: Headline & Availability */}
        <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#00F0FF] animate-pulse" />
              <span className="font-pixel-micro text-[10px] tracking-[0.18em] text-[#00F0FF] uppercase">
                {PORTFOLIO_DATA.brand.availability}
              </span>
            </div>

            <p className="font-pixel-micro text-[11px] tracking-[0.22em] text-[#FF2EF5] uppercase mb-2">
              06 // CONTACT
            </p>
            <h2 className="font-pixel chrome-text text-[clamp(2.5rem,7vw,5.4rem)] font-bold leading-[0.92] uppercase">
              FIND ME <span className="holo-text">ELSEWHERE.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onScrollToTop}
            className="cursor-pointer self-start lg:self-end inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-pixel-micro text-[10px] tracking-[0.18em] text-[#A2A7BF] transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Main Split Grid: Personal Contact & Socials + Site Directory */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Email & Network Links */}
          <div className="cyber-glass lg:col-span-7 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-pixel-micro text-[10px] tracking-[0.2em] text-[#00F0FF]">
                  DIRECT CHANNELS
                </span>
                <span className="font-mono-tech text-[11px] text-[#8E94B0]">
                  {PORTFOLIO_DATA.brand.location}
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B6BBD1]">
                Open to software engineering internships, full-stack roles, and interesting collaborations.
              </p>

              {/* One-click Copy Email Card */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#00F0FF]/25 bg-[#00F0FF]/[0.04] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-pixel-micro text-[10px] tracking-[0.18em] text-[#8E94B0]">
                      EMAIL
                    </div>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.brand.email}`}
                      className="block truncate font-mono-tech text-sm text-white hover:text-[#00F0FF] transition-colors"
                    >
                      {PORTFOLIO_DATA.brand.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-pixel-micro text-[10px] tracking-[0.16em] text-white transition-all hover:border-[#00F0FF] hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF] shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#00F0FF]" />
                      <span className="text-[#00F0FF]">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PORTFOLIO_DATA.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target={soc.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={soc.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-[#00F0FF]/45"
                >
                  <span className="font-pixel-micro text-[11px] tracking-[0.16em] text-white group-hover:text-[#00F0FF]">
                    {soc.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#A2A7BF] group-hover:text-white truncate max-w-[170px]">
                    <span className="truncate">{soc.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Site Directory */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="cyber-glass rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between">
              <div>
                <div className="font-pixel-micro text-[10px] tracking-[0.2em] text-[#FF2EF5]">
                  SITE DIRECTORY
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {PORTFOLIO_DATA.nav.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="cursor-pointer flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
                    >
                      <span className="font-pixel-micro text-[11px] tracking-[0.15em] text-white">
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-[10px] text-white/40">{item.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 font-mono-tech text-xs text-[#8E94B0]">
                Built by {PORTFOLIO_DATA.brand.fullName} — Xavier Institute of Engineering, Mumbai.
              </div>
            </div>
          </div>
        </div>

        {/* Legal Strip + Giant Pixel 'ANI' Wordmark */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between font-mono-tech text-xs text-[#8E94B0]">
            <span>
              &copy; {PORTFOLIO_DATA.brand.copyrightYear} {PORTFOLIO_DATA.brand.fullName}
            </span>
            <span>MUMBAI, INDIA</span>
          </div>

          <div
            aria-hidden="true"
            className="mt-6 select-none text-center font-pixel text-[clamp(5.5rem,24vw,18rem)] font-bold leading-[0.8] tracking-tighter holo-text opacity-90"
          >
            {PORTFOLIO_DATA.brand.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
