import { useEffect, useRef, useState } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import ContactCTA from '../components/ui/ContactCTA';
import { GALLERY_ITEMS, IMAGES } from '../data/doctorData';

const CATEGORIES = [
  'All',
  'Consultation',
  'Clinical Results',
  'Surgical Infrastructure',
  'Academic Presence',
  'Joint Technology',
  'Physiotherapy',
  'Hospital Facility',
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const tabsRef = useRef(null);
  const pauseAutoRef = useRef(0);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return undefined;

    let rafId = null;
    let direction = 1;
    let lastTime = performance.now();
    const speedPxPerSec = 28;

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isMobile = window.innerWidth < 640;
      const maxScroll = el.scrollWidth - el.clientWidth;

      if (isMobile && maxScroll > 8 && now > pauseAutoRef.current && !document.hidden) {
        const next = el.scrollLeft + direction * speedPxPerSec * dt;
        if (next >= maxScroll) {
          el.scrollLeft = maxScroll;
          direction = -1;
          pauseAutoRef.current = now + 900;
        } else if (next <= 0) {
          el.scrollLeft = 0;
          direction = 1;
          pauseAutoRef.current = now + 900;
        } else {
          el.scrollLeft = next;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Gallery' }]}
        eyebrow="Visual Showcase"
        title="Medical &"
        highlight="Facility Gallery"
        subtitle="Explore authentic clinical moments with Dr. Ankur Singhal, our operating theatre, precision joint implant designs, rehabilitation spaces, and hospital campus."
        rightContent={
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={IMAGES.doctorDesk}
              alt="Dr. Ankur Singhal Consultation Desk"
              className="aspect-[16/11] w-full object-cover object-top"
            />
          </div>
        }
      />

      {/* Clean Centered Showcase Header + Pill Filter Tabs (outside Hero) */}
      <section className="bg-white pt-12 pb-2 sm:pt-16 sm:pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f7d8c6] bg-[#fff5ef] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e25d1d]">
              <Camera className="h-3.5 w-3.5" />
              <span>Clinical &amp; Surgical Showcase</span>
            </div>

            <h2 className="mt-4 font-heading text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0c1a2b] sm:text-[40px] lg:text-[44px]">
              Visual Insights Into Our{' '}
              <span className="text-[#e25d1d]">Orthopaedic Care</span>
            </h2>

            <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-[1.68] text-slate-600 sm:text-[16px]">
              Explore state-of-the-art surgical facilities, patient recovery
              highlights, and clinical milestones under Dr. Ankur Singhal.
            </p>
          </div>

          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Gallery categories"
            onTouchStart={() => {
              pauseAutoRef.current = performance.now() + 3500;
            }}
            onPointerDown={() => {
              pauseAutoRef.current = performance.now() + 3500;
            }}
            className="no-scrollbar mt-7 flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:gap-2 sm:overflow-visible"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={(e) => {
                    setFilter(cat);
                    pauseAutoRef.current = performance.now() + 3500;
                    if (window.innerWidth < 640) {
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                    }
                  }}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-[13px] font-bold transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-[13.5px] ${
                    isSelected
                      ? 'bg-[#e25d1d] text-white shadow-[0_8px_20px_-8px_rgba(226,93,29,0.55)]'
                      : 'border border-slate-200/90 bg-white text-[#0f2238] shadow-[0_2px_8px_-4px_rgba(15,34,56,0.06)] hover:border-[#e25d1d]/50 hover:text-[#e25d1d]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item)}
                className="group card-elevated overflow-hidden rounded-3xl text-left cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 img-zoom">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full ${
                      item.fit === 'contain'
                        ? 'object-contain bg-slate-50 p-2'
                        : `object-cover ${item.position || 'object-top'}`
                    }`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-navy-950/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-900 shadow-lg">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow hover:bg-slate-100 cursor-pointer"
              aria-label="Close image"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={active.image}
              alt={active.title}
              className="max-h-[70vh] w-full bg-slate-100 object-contain"
            />
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {active.category}
              </span>
              <h3 className="mt-1 text-xl font-bold text-navy-900">{active.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{active.caption}</p>
            </div>
          </div>
        </div>
      )}

      <ContactCTA />
    </div>
  );
}
