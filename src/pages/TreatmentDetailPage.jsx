import { useEffect, useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { gsap, REVEAL_EASE } from '../utils/gsap';
import PageHero from '../components/ui/PageHero';
import AppointmentButton from '../components/ui/AppointmentButton';
import ContactCTA from '../components/ui/ContactCTA';
import { DOCTOR_INFO, TREATMENTS } from '../data/doctorData';

export default function TreatmentDetailPage() {
  const { slug } = useParams();
  const ref = useRef(null);
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  useEffect(() => {
    if (!treatment) return;
    const ctx = gsap.context(() => {
      gsap.from('.detail-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: REVEAL_EASE,
        clearProps: 'transform',
      });
    }, ref);
    return () => ctx.revert();
  }, [slug, treatment]);

  if (!treatment) {
    return <Navigate to="/treatments" replace />;
  }

  const Icon = treatment.icon;
  const otherTreatments = TREATMENTS.filter((t) => t.slug !== slug);

  return (
    <div ref={ref} className="bg-white">
      {/* Hero Banner */}
      <PageHero
        breadcrumbs={[
          { label: 'Treatments', to: '/treatments' },
          { label: treatment.title },
        ]}
        eyebrow={treatment.category}
        title={treatment.title}
        subtitle={treatment.intro}
        actions={
          <>
            <AppointmentButton variant="teal" size="lg">
              Consult for {treatment.title}
            </AppointmentButton>
            <a
              href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
              className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-xs transition hover:border-teal-600 hover:text-teal-700"
            >
              <Phone className="h-4 w-4 text-teal-600" />
              <span>{DOCTOR_INFO.contact.phone}</span>
            </a>
          </>
        }
        rightContent={
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={treatment.image}
              alt={treatment.title}
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
        }
      />

      {/* Content Layout */}
      <section className="py-11 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Main Details */}
            <div className="space-y-12 lg:col-span-8">
              {/* Overview */}
              <div className="detail-reveal rounded-3xl border border-slate-100 bg-slate-50/70 p-7 sm:p-9">
                <h2 className="text-2xl font-bold text-navy-900">
                  Treatment Overview
                </h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-slate-700">
                  {treatment.overview}
                </p>
              </div>

              {/* Symptoms */}
              <div className="detail-reveal">
                <h2 className="text-2xl font-bold text-navy-900">
                  Common Symptoms &amp; Indications
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Consider an orthopaedic evaluation if you experience any of the following:
                </p>
                <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  {treatment.symptoms.map((sym) => (
                    <div
                      key={sym}
                      className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xs"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-medical-600" />
                      <span className="text-sm leading-relaxed text-slate-700">{sym}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="detail-reveal rounded-3xl bg-navy-mesh p-7 text-white sm:p-9">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-300">
                  <ShieldCheck className="h-4 w-4" />
                  Clinical Advantages
                </div>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Key Benefits of {treatment.title}
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {treatment.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm sm:text-[15px]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
                      <span className="text-slate-200">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recovery Pathway */}
              <div className="detail-reveal">
                <h2 className="text-2xl font-bold text-navy-900">
                  Typical Care &amp; Recovery Pathway
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {treatment.recoverySteps.map((step, i) => (
                    <div
                      key={step}
                      className="card-elevated flex items-start gap-4 rounded-2xl p-5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 font-heading text-sm font-extrabold text-teal-700">
                        0{i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-teal-700"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to All Treatments</span>
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="card-elevated rounded-3xl p-6">
                  <h3 className="text-lg font-bold text-navy-900">
                    Book an Evaluation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Bring existing X-rays or MRI scans for a thorough consultation with{' '}
                    {DOCTOR_INFO.shortName} at {DOCTOR_INFO.contact.hospital}.
                  </p>
                  <div className="mt-5">
                    <AppointmentButton className="w-full" variant="teal">
                      Book Appointment
                    </AppointmentButton>
                  </div>
                  <p className="mt-3 text-center text-xs text-slate-500">
                    Helpline: {DOCTOR_INFO.contact.phone}
                  </p>
                </div>

                <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">
                    Other Treatments
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {otherTreatments.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={`/treatments/${item.slug}`}
                          className="group flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-xs transition hover:bg-teal-600 hover:text-white"
                        >
                          <span>{item.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
