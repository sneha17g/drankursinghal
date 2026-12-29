import { useEffect, useRef } from 'react';
import { gsap, REVEAL_EASE } from '../../utils/gsap';
import Breadcrumb from './Breadcrumb';

export default function PageHero({
  breadcrumbs = [],
  eyebrow,
  title,
  highlight,
  subtitle,
  actions,
  rightContent,
  stats,
  children,
}) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ph-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: REVEAL_EASE,
        clearProps: 'transform',
      });

      gsap.from('.ph-visual', {
        x: 24,
        opacity: 0,
        duration: 0.9,
        delay: 0.1,
        ease: REVEAL_EASE,
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [title]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-slate-200/70 bg-[#f6f9fc]"
    >
      {/* Subtle Editorial Geometric Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(15,93,168,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,0.6), transparent 72%)',
          WebkitMaskImage:
            'linear-gradient(to left, rgba(0,0,0,0.6), transparent 72%)',
        }}
      />
      <div className="pointer-events-none absolute -right-28 -top-8 h-[380px] w-[380px] rounded-full bg-teal-200/35 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 -bottom-24 h-[260px] w-[420px] rounded-full bg-sky-200/35 blur-3xl" />
      {/* Thin architectural vertical accent bar on left */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-teal-500 via-medical-500 to-transparent opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-11">
        {/* Top Row: Breadcrumb + Minimal Line */}
        {breadcrumbs.length > 0 && (
          <div className="ph-stagger mb-7 flex items-center gap-4">
            <Breadcrumb theme="light" items={breadcrumbs} />
            <div className="hidden h-px flex-1 bg-slate-200/90 sm:block" />
          </div>
        )}

        <div
          className={`grid items-center gap-10 lg:gap-14 ${
            rightContent ? 'lg:grid-cols-12' : ''
          }`}
        >
          {/* Editorial Left Column */}
          <div className={rightContent ? 'lg:col-span-7' : 'max-w-3xl'}>
            {eyebrow && (
              <div className="ph-stagger mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-teal-600" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-700">
                  {eyebrow}
                </span>
              </div>
            )}

            <h1 className="ph-stagger text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[54px]">
              {title}{' '}
              {highlight && (
                <span
                  className="font-serif font-medium italic text-teal-700"
                >
                  {highlight}
                </span>
              )}
            </h1>

            {subtitle && (
              <p className="ph-stagger mt-5 max-w-2xl text-[15.5px] leading-relaxed text-slate-600 sm:text-[17px]">
                {subtitle}
              </p>
            )}

            {actions && (
              <div className="ph-stagger mt-7 flex flex-wrap items-center gap-3.5">
                {actions}
              </div>
            )}

            {stats && stats.length > 0 && (
              <div className="ph-stagger mt-8 flex flex-wrap gap-x-9 gap-y-4 border-t border-slate-200/80 pt-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-heading text-2xl font-extrabold text-navy-900">
                      {s.value}
                    </p>
                    <p className="text-xs font-medium text-teal-700">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Offset Editorial Image Frame */}
          {rightContent && (
            <div className="ph-visual relative lg:col-span-5">
              <div className="relative mx-auto max-w-[440px]">
                {/* Crisp soft offset backing frame */}
                <div className="pointer-events-none absolute -bottom-3 -right-3 inset-0 rounded-[28px] border border-teal-500/25 bg-teal-100/35" />
                <div className="relative overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_24px_55px_-20px_rgba(7,31,61,0.18)] [&_*]:!border-0 [&_*]:!bg-transparent [&_*]:!shadow-none">
                  {rightContent}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Filter / Navigation Slot */}
        {children && (
          <div className="ph-stagger mt-9 border-t border-slate-200/80 pt-6">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
