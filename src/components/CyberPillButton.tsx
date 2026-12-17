import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface CyberPillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  tilted?: boolean;
  showArrow?: boolean;
}

/**
 * Signature holographic magenta-violet-amber pill CTA button.
 */
export function CyberPillButton({
  children,
  className = '',
  tilted = false,
  showArrow = true,
  type = 'button',
  ...props
}: CyberPillButtonProps) {
  return (
    <button
      type={type}
      className={`cyber-pill-cta group cursor-pointer font-pixel-micro text-xs sm:text-sm tracking-[0.14em] uppercase ${
        tilted ? '-rotate-6 hover:rotate-0' : ''
      } ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <span
          aria-hidden="true"
          className="relative z-10 inline-block font-pixel-micro transition-transform duration-300 group-hover:translate-x-1"
        >
          &gt;
        </span>
      )}
    </button>
  );
}
