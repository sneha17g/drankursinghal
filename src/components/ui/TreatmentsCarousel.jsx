import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../../data/doctorData';

const CAROUSEL_ORDER = [
  'knee-replacement',
  'hip-replacement',
  'arthroscopy',
  'osteoarthritis-management',
  'revision-joint-surgery',
  'trauma-surgery',
  'spine-surgery',
  'joint-replacement',
  'minimum-cut-technique',
];

const CARD_MEDIA_OVERRIDES = {
  'knee-replacement': {
    src: IMAGES.kneeImplant,
    objectPosition: 'object-[28%_center]',
    surface: 'bg-[#e6eef2]',
  },
  'hip-replacement': {
    src: IMAGES.hipReal,
    objectPosition: 'object-[36%_center]',
    surface: 'bg-[#101820]',
  },
  arthroscopy: {
    src: IMAGES.arthroscopyReal,
    objectPosition: 'object-[58%_center]',
    surface: 'bg-[#0b1f2e]',
  },
  'osteoarthritis-management': {
    src: IMAGES.osteoarthritisReal,
    objectPosition: 'object-[56%_center]',
    surface: 'bg-[#141c24]',
  },
  'revision-joint-surgery': {
    src: IMAGES.realTheatre,
    objectPosition: 'object-[33%_center]',
    surface: 'bg-[#0b2239]',
  },
  'trauma-surgery': {
    src: IMAGES.traumaReal,
    objectPosition: 'object-center',
    surface: 'bg-[#0b222c]',
  },
  'spine-surgery': {
    src: IMAGES.spineCare,
    objectPosition: 'object-center',
    surface: 'bg-[#e9eff3]',
  },
  'joint-replacement': {
    src: IMAGES.hospitalAtrium,
    objectPosition: 'object-center',
    surface: 'bg-[#182635]',
  },
  'minimum-cut-technique': {
    src: IMAGES.doctorCutScrubs,
    isCutout: true,
    surface: 'bg-gradient-to-b from-[#2f586c] via-[#183d4f] to-[#081c27]',
  },
};

export default function TreatmentsCarousel({ treatments = [], autoPlayMs = 2600 }) {
  const trackRef = useRef(null);
  const pauseUntilRef = useRef(0);
  const isHoveringCardsRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const orderedTreatments = useMemo(() => {
    const rank = new Map(CAROUSEL_ORDER.map((slug, idx) => [slug, idx]));
    return [...treatments].sort(
      (a, b) => (rank.get(a.slug) ?? 99) - (rank.get(b.slug) ?? 99),
    );
  }, [treatments]);

  const getStepWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return 360;
    const card = track.firstElementChild;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '24');
    return card.getBoundingClientRect().width + gap;
  }, []);

  const holdAutoPlay = useCallback((ms = 3200) => {
    pauseUntilRef.current = Math.max(pauseUntilRef.current, Date.now() + ms);
  }, []);

  const scrollToIndex = useCallback(
    (index, isManual = false) => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const clamped = Math.max(0, Math.min(orderedTreatments.length - 1, index));
      const targetLeft = Math.min(clamped * getStepWidth(), maxScroll);
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveIndex(clamped);
      if (isManual) holdAutoPlay();
    },
    [getStepWidth, holdAutoPlay, orderedTreatments.length],
  );

  const slide = useCallback(
    (dir, isManual = false) => {
      const track = trackRef.current;
      if (!track) return;
      const step = getStepWidth();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 4) return;

      const currentIdx = Math.round(track.scrollLeft / step);

      if (dir > 0) {
        if (track.scrollLeft >= maxScroll - 16) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
          setActiveIndex(0);
        } else {
          const nextIdx = Math.min(orderedTreatments.length - 1, currentIdx + 1);
          const nextLeft = Math.min(nextIdx * step, maxScroll);
          // Avoid getting stuck if rounded index equals current scroll position
          const target = nextLeft <= track.scrollLeft + 8 ? maxScroll : nextLeft;
          track.scrollTo({ left: target, behavior: 'smooth' });
          setActiveIndex(nextIdx);
        }
      } else if (track.scrollLeft <= 16) {
        track.scrollTo({ left: maxScroll, behavior: 'smooth' });
        setActiveIndex(orderedTreatments.length - 1);
      } else {
        const prevIdx = Math.max(0, currentIdx - 1);
        track.scrollTo({ left: prevIdx * step, behavior: 'smooth' });
        setActiveIndex(prevIdx);
      }

      if (isManual) holdAutoPlay();
    },
    [getStepWidth, holdAutoPlay, orderedTreatments.length],
  );

  // Sync active indicator dot with manual scroll position
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const step = getStepWidth();
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (maxScroll > 0 && track.scrollLeft >= maxScroll - 16) {
          setActiveIndex(orderedTreatments.length - 1);
        } else {
          setActiveIndex(
            Math.max(0, Math.min(orderedTreatments.length - 1, Math.round(track.scrollLeft / step))),
          );
        }
        raf = null;
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [getStepWidth, orderedTreatments.length]);

  // Continuous reliable auto-slide (pauses only while hovering cards or briefly after manual interaction)
  useEffect(() => {
    if (orderedTreatments.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (isHoveringCardsRef.current) return;
      if (Date.now() < pauseUntilRef.current) return;
      slide(1, false);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [autoPlayMs, orderedTreatments.length, slide]);

  return (
    <section
      className="overflow-x-clip bg-white py-14 sm:py-20 lg:py-24"
      aria-label="Comprehensive Orthopaedic Treatments"
    >
      {/* Header Row aligned with Hero & About container */}
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-end justify-between gap-5 px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-[30px] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0c1a2b] sm:text-[38px] lg:text-[42px]">
          Comprehensive Orthopaedic Treatments
        </h2>

        <div className="flex items-center gap-3">
          <Link
            to="/treatments"
            className="mr-1 hidden items-center gap-1.5 text-[14px] font-bold text-[#095875] transition-colors hover:text-[#074760] sm:inline-flex"
          >
            <span>All {orderedTreatments.length} Procedures</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => slide(-1, true)}
            aria-label="Previous procedure"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0c1a2b] shadow-xs transition hover:border-[#095875] hover:bg-[#095875] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => slide(1, true)}
            aria-label="Next procedure"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0c1a2b] shadow-xs transition hover:border-[#095875] hover:bg-[#095875] hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Left-aligned, right-bleeding horizontal auto-sliding carousel */}
      <div
        ref={trackRef}
        onMouseEnter={() => {
          isHoveringCardsRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveringCardsRef.current = false;
        }}
        onTouchStart={() => {
          isHoveringCardsRef.current = true;
        }}
        onTouchEnd={() => {
          isHoveringCardsRef.current = false;
          holdAutoPlay(3000);
        }}
        onTouchCancel={() => {
          isHoveringCardsRef.current = false;
        }}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth scroll-px-4 px-4 pb-3 sm:gap-6 sm:scroll-px-0 sm:pl-6 sm:pr-10 lg:mt-12 lg:pl-[max(2rem,calc((100vw-1340px)/2+2rem))] lg:pr-12"
      >
        {orderedTreatments.map((treatment) => {
          const media = CARD_MEDIA_OVERRIDES[treatment.slug] || {
            src: treatment.image,
            objectPosition: 'object-center',
            surface: 'bg-[#102030]',
          };

          return (
            <Link
              key={treatment.slug}
              to={`/treatments/${treatment.slug}`}
              className={`group relative h-[410px] w-full shrink-0 snap-center overflow-hidden rounded-[22px] ${media.surface} shadow-[0_20px_44px_-26px_rgba(12,26,43,0.4)] sm:h-[450px] sm:w-[320px] sm:snap-start lg:h-[475px] lg:w-[340px] xl:w-[360px]`}
            >
              {/* Soft Studio Key Light for cutout card */}
              {media.isCutout && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_26%,rgba(255,255,255,0.2),transparent_62%)]"
                />
              )}

              {/* Background Media */}
              <img
                src={media.src}
                alt={treatment.title}
                loading="lazy"
                className={
                  media.isCutout
                    ? 'absolute bottom-0 left-1/2 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-105'
                    : `h-full w-full object-cover ${media.objectPosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`
                }
              />

              {/* Cinematic Bottom Dark Scrim (deepens on hover to showcase details) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/28 to-transparent transition-opacity duration-300 group-hover:opacity-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/68 to-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Bottom Title + Hover-Revealed Bullet List */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-7">
                <h3 className="font-heading text-[22px] font-bold leading-[1.2] tracking-[-0.015em] text-white sm:text-[24px]">
                  {treatment.title}
                </h3>

                <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-hover:mt-3.5 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                  <div className="overflow-hidden">
                    <ul className="space-y-1.5 text-[13px] leading-[1.5] text-white/88">
                      {(treatment.benefits || []).slice(0, 4).map((point) => (
                        <li key={point} className="truncate">
                          {point}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8fe0da]">
                      <span>View Procedure</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Subtle Progress Dots + Mobile View All Link */}
      <div className="mx-auto mt-6 flex max-w-[1340px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Procedures slides">
          {orderedTreatments.map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={t.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to ${t.title}`}
                onClick={() => scrollToIndex(idx, true)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#095875]'
                    : 'w-2 bg-slate-300 hover:bg-[#095875]/50'
                }`}
              />
            );
          })}
        </div>

        <Link
          to="/treatments"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#095875] sm:hidden"
        >
          <span>View All {orderedTreatments.length} Procedures</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
