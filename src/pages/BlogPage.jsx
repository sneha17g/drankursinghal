import { useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import BlogCard from '../components/ui/BlogCard';
import AppointmentButton from '../components/ui/AppointmentButton';
import ContactCTA from '../components/ui/ContactCTA';
import { BLOG_POSTS, IMAGES } from '../data/doctorData';

const CATEGORIES = ['All', 'Surgical Innovation', 'Patient Guide', 'Recovery & Rehab', 'Revision Care'];

export default function BlogPage() {
  const [selected, setSelected] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const posts =
    selected === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selected);

  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Blog' }]}
        eyebrow="Patient Education"
        title="Orthopaedic Blog &"
        highlight="Insights"
        subtitle="Evidence-based articles explaining joint replacement advances, partial vs. total knee surgery, recovery preparation, and long-term joint health."
        rightContent={
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={IMAGES.doctorTalk}
              alt="Dr. Ankur Singhal Speaking on Joint Health"
              className="aspect-[16/11] w-full object-cover object-top"
            />
          </div>
        }
      />

      {/* Clean Centered Header + Pill Filter Tabs (outside Hero) */}
      <section className="bg-white pt-12 pb-2 sm:pt-16 sm:pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f7d8c6] bg-[#fff5ef] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e25d1d]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Patient Knowledge Hub</span>
            </div>

            <h2 className="mt-4 font-heading text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0c1a2b] sm:text-[40px] lg:text-[44px]">
              Articles &amp; Guidance on{' '}
              <span className="text-[#e25d1d]">Joint Health</span>
            </h2>

            <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-[1.68] text-slate-600 sm:text-[16px]">
              Read evidence-based guides on surgical options, recovery milestones,
              and everyday mobility care from Dr. Ankur Singhal.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Blog categories"
            className="no-scrollbar mt-8 flex items-center gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelected(cat)}
                  className={`shrink-0 cursor-pointer rounded-full px-6 py-2.5 text-[13.5px] font-bold transition-all duration-200 sm:px-7 sm:py-3 sm:text-[14px] ${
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
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} onRead={setActivePost} />
            ))}
          </div>
        </div>
      </section>

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow hover:bg-slate-100 cursor-pointer"
                aria-label="Close article"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="p-7 sm:p-9">
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                {activePost.category}
              </span>
              <h2 className="mt-3 text-2xl font-bold text-navy-900">
                {activePost.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {activePost.date} • {activePost.readTime}
              </p>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <p className="text-xs text-slate-500">
                  Educational article — not a substitute for clinical diagnosis.
                </p>
                <AppointmentButton size="sm" variant="teal">
                  Book Consultation
                </AppointmentButton>
              </div>
            </div>
          </div>
        </div>
      )}

      <ContactCTA />
    </div>
  );
}
