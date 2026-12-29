import { useState } from 'react';
import { X } from 'lucide-react';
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
      >
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                selected === cat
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
