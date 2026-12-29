import { Quote, ShieldCheck, Star } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import AppointmentButton from '../components/ui/AppointmentButton';
import TestimonialCard from '../components/ui/TestimonialCard';
import ContactCTA from '../components/ui/ContactCTA';
import { TESTIMONIALS } from '../data/doctorData';

export default function TestimonialsPage() {
  const featured = TESTIMONIALS[0];

  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Testimonials' }]}
        eyebrow="Patient Experiences"
        title="Stories of"
        highlight="Renewed Mobility"
        subtitle="Real-world reflections from patients treated for knee replacement, hip replacement, Oxford partial knee surgery, revision care, and arthritis management."
        actions={
          <AppointmentButton variant="teal" size="lg" icon="arrow">
            Book Your Consultation
          </AppointmentButton>
        }
        stats={[
          { value: '10,000+', label: 'Knee Replacements' },
          { value: '4.9 / 5', label: 'Patient Satisfaction' },
          { value: `${TESTIMONIALS.length}+`, label: 'Featured Stories' },
        ]}
        rightContent={
          <div className="flex flex-col justify-between p-7 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4.5 w-4.5 fill-[#f39221] text-[#f39221]"
                  />
                ))}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#095875]">
                Verified Patient
              </span>
            </div>

            <div className="mt-6">
              <Quote className="h-7 w-7 text-[#f39221]/70" />
              <p className="mt-3 text-[15px] leading-[1.7] text-[#1e3545] sm:text-[15.5px]">
                &ldquo;{featured?.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-4">
              <div>
                <p className="font-heading text-[15px] font-bold text-[#063d52]">
                  {featured?.name}
                </p>
                <p className="text-xs font-medium text-[#095875]">
                  {featured?.procedure}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-[#f39221]">
                <ShieldCheck className="h-5 w-5 text-[#0d8a86]" />
              </span>
            </div>

            <div className="mt-5 h-px w-full" style={{ background: 'linear-gradient(90deg, #0d8a86, #f39221, transparent)' }} />

            <p className="mt-4 text-xs font-medium text-slate-500">
              Trusted across Raipur &amp; Chhattisgarh for joint replacement &amp; recovery.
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
