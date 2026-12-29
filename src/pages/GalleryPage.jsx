import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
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
      >
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                filter === cat
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-600 hover:text-teal-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="py-11 sm:py-14">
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
