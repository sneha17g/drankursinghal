import { useEffect, useRef, useState } from 'react';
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
      >
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                  active
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-600 hover:text-teal-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </PageHero>

      <section className="py-11 sm:py-14" ref={gridRef}>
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
