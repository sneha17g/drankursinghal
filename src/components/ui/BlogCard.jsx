import { Calendar, Clock, ArrowUpRight } from 'lucide-react';

export default function BlogCard({ post, onRead }) {
  return (
    <article className="group card-elevated flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="relative h-52 overflow-hidden bg-slate-100 img-zoom">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-navy-900 shadow-sm backdrop-blur-sm">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-teal-600" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-medical-600" />
            {post.readTime}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600">
          {post.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {post.excerpt}
        </p>

        <button
          type="button"
          onClick={() => onRead && onRead(post)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900 cursor-pointer"
        >
          <span>Read Article</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
