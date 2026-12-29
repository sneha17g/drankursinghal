import { ShieldCheck, Star } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import TestimonialCard from '../components/ui/TestimonialCard';
import ContactCTA from '../components/ui/ContactCTA';
import { TESTIMONIALS } from '../data/doctorData';

export default function TestimonialsPage() {
  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Testimonials' }]}
        eyebrow="Patient Experiences"
        title="Stories of"
        highlight="Renewed Mobility"
        subtitle="Real-world reflections from patients treated for knee replacement, hip replacement, Oxford partial knee surgery, revision care, and arthritis management."
        rightContent={
          <div className="flex flex-col items-start justify-center p-8 lg:items-center lg:text-center">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="mt-3 font-heading text-4xl font-extrabold text-navy-900">
              10,000+
            </p>
            <p className="mt-1 text-sm font-semibold text-teal-700">
              Verified Total Knee Replacements
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Trusted across Raipur &amp; Chhattisgarh
            </p>
          </div>
        }
      />

      <section className="py-11 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </div>

          <div className="mt-14 flex items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4 text-center text-xs text-slate-600">
            <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600" />
            <span>
              Individual recovery outcomes vary depending on age, medical history, bone
              quality, and adherence to physiotherapy.
            </span>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
