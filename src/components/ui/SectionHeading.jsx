import { useEffect, useRef } from 'react';
import { gsap, REVEAL_EASE } from '../../utils/gsap';

function MaskedWords({ text, className = '' }) {
  if (!text) return null;
  const words = String(text).trim().split(/\s+/);
  return words.map((word, idx) => (
    <span
      key={`${word}-${idx}`}
      className="inline-block overflow-hidden align-bottom pb-[0.06em]"
    >
      <span
        data-sh-word
        className={`inline-block will-change-transform ${className}`}
      >
        {word}
      </span>
      {idx < words.length - 1 ? '\u00A0' : ''}
    </span>
  ));
}

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const containerRef = useRef(null);
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const eyebrowEl = el.querySelector('[data-sh-eyebrow]');
      const wordEls = el.querySelectorAll('[data-sh-word]');
      const subtitleEl = el.querySelector('[data-sh-subtitle]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          end: 'bottom 10%',
          toggleActions: 'play none restart reset',
        },
      });

      if (eyebrowEl) {
        tl.fromTo(
          eyebrowEl,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: REVEAL_EASE,
          },
          0,
        );
      }

      if (wordEls.length) {
        tl.fromTo(
          wordEls,
          {
            yPercent: 115,
            opacity: 0,
            rotate: 2,
          },
          {
            yPercent: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.72,
            stagger: 0.055,
            ease: REVEAL_EASE,
          },
          eyebrowEl ? 0.06 : 0,
        );
      }

      if (subtitleEl) {
        tl.fromTo(
          subtitleEl,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: REVEAL_EASE,
          },
          0.22,
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      data-section-heading
      className={`${isCenter ? 'mx-auto text-center max-w-3xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          data-sh-eyebrow
          className={`mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
            isDark
              ? 'border border-teal-400/25 bg-teal-400/10 text-teal-300'
              : 'border border-teal-600/20 bg-teal-50 text-teal-700'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? 'bg-teal-400' : 'bg-teal-600'
            }`}
          />
          {eyebrow}
        </div>
      )}

      <h2
        data-sh-title
        className={`text-3xl font-bold leading-[1.16] tracking-tight sm:text-4xl lg:text-[42px] ${
          isDark ? 'text-white' : 'text-navy-900'
        }`}
      >
        <MaskedWords text={title} />
        {highlight && (
          <>
            {' '}
            <MaskedWords
              text={highlight}
              className={isDark ? 'text-teal-300' : 'text-teal-600'}
            />
          </>
        )}
      </h2>

      {subtitle && (
        <p
          data-sh-subtitle
          className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
