import { useState } from 'react';
import {
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import ContactCTA from '../components/ui/ContactCTA';
import { IMAGES, PATIENT_FAQS, PATIENT_JOURNEY } from '../data/doctorData';

const STEP_ICONS = [ClipboardList, Stethoscope, HeartPulse, CalendarCheck];

const CHECKLIST = [
  'Previous X-rays, MRI/CT scans, and printed radiology reports',
  'Recent blood test records (sugar, HbA1c, CBC, kidney/liver profile if available)',
  'Complete list of ongoing medications (blood thinners, diabetes, BP tablets)',
  'Details of any earlier surgeries, joint injections, or hospital admissions',
  'Medical insurance card / policy summary (if planning cashless evaluation)',
  'Comfortable loose-fitting clothing for easy knee, hip, or spine examination',
];

export default function PatientInfoPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Patient Information' }]}
        eyebrow="Guide for Patients & Families"
        title="Preparing for Your"
        highlight="Visit & Recovery"
        subtitle="Clear, practical information to help you navigate consultations, surgical planning, hospital stay, and home rehabilitation with confidence."
        rightContent={
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-2xl">
            <img
              src={IMAGES.physioRehab}
              alt="Orthopaedic Rehabilitation Suite"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        }
      />

      {/* Patient Journey */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f7d8c6] bg-[#fff5ef] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e25d1d]">
              <ClipboardList className="h-3.5 w-3.5" />
              <span>Step-by-Step Care Process</span>
            </div>

            <h2 className="mt-4 font-heading text-[30px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0c1a2b] sm:text-[40px] lg:text-[44px]">
              Your Care <span className="text-[#e25d1d]">Journey</span>
            </h2>

            <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-[1.68] text-slate-600 sm:text-[16px]">
              Every patient receives structured, transparent guidance from first
              evaluation through long-term joint follow-up.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200/85 bg-white shadow-[0_14px_40px_-24px_rgba(12,26,43,0.16)]">
            <div className="grid divide-y divide-slate-200/80 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {PATIENT_JOURNEY.map((item, idx) => {
                const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                return (
                  <div
                    key={item.step}
                    className={`group relative flex flex-col p-7 transition-all duration-300 hover:bg-[#fff5ed] sm:p-8 ${
                      idx % 2 === 1 ? 'sm:border-l sm:border-slate-200/80 lg:border-l-0' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#e25d1d] to-[#f7b259] transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <span className="text-[11px] font-bold tracking-[0.08em] text-[#4c7ea0] transition-colors duration-300 group-hover:text-[#e25d1d]">
                      {item.step}
                    </span>

                    <div className="mt-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f5e3d3] bg-[#fff5ec] text-[#095875] shadow-[0_4px_14px_-8px_rgba(226,93,29,0.25)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#e25d1d] group-hover:bg-[#e25d1d] group-hover:text-white group-hover:shadow-[0_10px_22px_-10px_rgba(226,93,29,0.55)]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-5 font-heading text-[17px] font-bold leading-snug text-[#0c1a2b] transition-colors duration-300 group-hover:text-[#c84b11]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-slate-600 transition-colors duration-300 group-hover:text-[#4a372a]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Checklist & Pre/Post Guidance */}
      <section className="bg-slate-50/80 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="card-elevated rounded-3xl p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <ClipboardList className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy-900">
                    First Consultation Checklist
                  </h2>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Bringing these documents helps us perform a complete assessment during your
                  first visit:
                </p>
                <ul className="mt-6 space-y-3.5">
                  {CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3.5 text-sm text-slate-700"
                    >
                      <FileCheck2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-navy-mesh p-7 text-white">
                <HeartPulse className="h-7 w-7 text-teal-300" />
                <h3 className="mt-4 text-xl font-bold">Pre-Surgery Optimization</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Well-controlled blood sugar and blood pressure, gentle thigh-strengthening
                  exercises (&ldquo;prehab&rdquo;), balanced protein nutrition, and smoking
                  cessation all contribute to safer anesthesia and smoother recovery.
                </p>
              </div>

              <div className="card-elevated rounded-3xl p-7">
                <ShieldCheck className="h-7 w-7 text-medical-600" />
                <h3 className="mt-4 text-xl font-bold text-navy-900">
                  Home Recovery Readiness
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Clear loose floor mats, ensure bright night lighting, use a sturdy chair
                  with armrests, keep walking paths uncluttered, and plan for a family member
                  or caregiver to assist during the first week home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Common Questions"
            title="Frequently Asked"
            highlight="Questions"
            subtitle="Helpful answers to common questions about consultations, implants, and recovery."
          />

          <div className="mt-12 space-y-4">
            {PATIENT_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-teal-600/30 bg-teal-50/30 shadow-sm'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-base font-bold text-navy-900">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-teal-600 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-teal-100/80 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
