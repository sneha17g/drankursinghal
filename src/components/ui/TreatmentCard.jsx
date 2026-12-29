import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function TreatmentCard({ treatment }) {
  const Icon = treatment.icon;

  return (
    <Link
      to={`/treatments/${treatment.slug}`}
      className="group card-elevated flex h-full flex-col overflow-hidden rounded-3xl"
    >
      <div className="relative h-52 w-full overflow-hidden bg-slate-100 img-zoom">
        <img
          src={treatment.image}
          alt={treatment.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-navy-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

        <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/95 text-teal-700 shadow-sm backdrop-blur-sm transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>

        <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-navy-900/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          {treatment.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-navy-900 transition-colors duration-200 group-hover:text-medical-600">
          {treatment.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {treatment.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xs font-semibold text-teal-700">
            Explore Procedure
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-medical-50 text-medical-600 transition-all duration-300 group-hover:bg-navy-900 group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
