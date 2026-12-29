import { useEffect, useRef, useState } from 'react';
import { Stethoscope } from 'lucide-react';
import { gsap, REVEAL_EASE } from '../utils/gsap';
import PageHero from '../components/ui/PageHero';
import TreatmentCard from '../components/ui/TreatmentCard';
import ContactCTA from '../components/ui/ContactCTA';
import { IMAGES, TREATMENTS } from '../data/doctorData';

const CATEGORIES = [
  'All',
  'Arthroplasty',
  'Complex Care',
  'Signature Approach',
  'Sports & Keyhole',
  'Joint Preservation',
  'Fracture Care',
  'Spine Care',
];

export default function TreatmentsPage() {
  const [selected, setSelected] = useState('All');
  const gridRef = useRef(null);

  const filtered =
    selected === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === selected);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.treat-card', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: REVEAL_EASE,
        clearProps: 'transform',
      });
    }, gridRef);
    return () => ctx.revert();
  }, [selected]);

  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Treatments & Procedures' }]}
        eyebrow="9 Specialized Procedures"
        title="Treatments &"
        highlight="Surgical Procedures"
        subtitle="Evidence-based conservative and surgical orthopaedic care—from robotic-assisted knee and hip replacements to Minimum Cut techniques, revision surgery, and arthroscopy."
        rightContent={
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={IMAGES.roboticOt}
              alt="Robotic Orthopaedic Operating Theater"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
        }
      />

      {/* Clean Centered Header + Pill Filter Tabs (outside Hero) */}
      <section className="bg-white pt-12 pb-2 sm:pt-16 sm:pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f7d8c6] bg-[#fff5ef] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e25d1d]">
              <Stethoscope className="h-3.5 w-3.5" />
              <span>Specialized Orthopaedic Care</span>
            </div>

            <h2 className="mt-4 font-heading text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0c1a2b] sm:text-[40px] lg:text-[44px]">
              Browse Procedures by{' '}
              <span className="text-[#e25d1d]">Specialty</span>
            </h2>

            <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-[1.68] text-slate-600 sm:text-[16px]">
              Explore joint replacement, arthroscopy, revision surgery, spine, and
              fracture care options tailored to your recovery goals.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Treatment categories"
            className="no-scrollbar mt-8 flex items-center gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible"
          >
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(cat)}
                  className={`shrink-0 cursor-pointer rounded-full px-6 py-2.5 text-[13.5px] font-bold transition-all duration-200 sm:px-7 sm:py-3 sm:text-[14px] ${
                    active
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

      <section className="py-8 sm:py-12" ref={gridRef}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((treatment) => (
              <div key={treatment.slug} className="treat-card">
                <TreatmentCard treatment={treatment} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
