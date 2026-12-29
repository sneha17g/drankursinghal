import { Quote, Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="card-elevated flex h-full flex-col rounded-3xl p-7">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <Quote className="h-7 w-7 text-teal-100" />
      </div>

      <p className="mt-5 flex-1 text-[15px] leading-relaxed text-slate-700">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-teal-600 text-sm font-bold text-white">
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-bold text-navy-900">{testimonial.name}</p>
          <p className="text-xs font-medium text-teal-700">{testimonial.procedure}</p>
          <p className="text-[11px] text-slate-400">{testimonial.location}</p>
        </div>
      </div>
    </article>
  );
}
