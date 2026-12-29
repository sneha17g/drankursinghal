import { useEffect, useRef } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Globe,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { gsap, REVEAL_EASE } from '../utils/gsap';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import AppointmentButton from '../components/ui/AppointmentButton';
import ContactCTA from '../components/ui/ContactCTA';
import { DOCTOR_INFO, IMAGES } from '../data/doctorData';

export default function AboutPage() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: REVEAL_EASE,
        clearProps: 'transform',
      });

      gsap.utils.toArray('.about-scroll-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: REVEAL_EASE,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="bg-white">
      {/* Editorial PageHero */}
      <PageHero
        breadcrumbs={[{ label: 'About & Qualifications' }]}
        eyebrow="Surgeon Profile & Credentials"
        title={DOCTOR_INFO.shortName}
        highlight={DOCTOR_INFO.degrees}
        subtitle={`${DOCTOR_INFO.designation} at ${DOCTOR_INFO.contact.hospital}, Raipur. Combining academic merit, international fellowship exposure, and high-volume surgical precision exclusively focused on joint arthritis and replacement care.`}
        stats={[
          { value: '10,000+', label: 'Knee Replacements' },
          { value: 'Top 5', label: 'MS Ortho Merit Rank' },
          { value: '4 Years', label: 'Shalby Hospitals' },
        ]}
        actions={
          <>
            <AppointmentButton variant="teal" size="lg">
              Schedule Consultation
            </AppointmentButton>
            <a
              href="#qualifications"
              className="btn-sheen btn-roll inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-xs hover:border-teal-600 hover:text-teal-700"
            >
              <span className="btn-roll-window">
                <span className="btn-roll-track">
                  <span className="btn-roll-text">Jump to Qualifications</span>
                  <span className="btn-roll-text" aria-hidden="true">Jump to Qualifications</span>
                </span>
              </span>
            </a>
          </>
        }
        rightContent={
          <div className="relative mx-auto max-w-[380px]">
            <div className="overflow-hidden rounded-[30px] border border-white/15 bg-white/10 shadow-[0_28px_65px_-22px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              <img
                src={IMAGES.doctorHero}
                alt={DOCTOR_INFO.name}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>
        }
      />

      {/* Philosophy & Career Story */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="about-scroll-reveal lg:col-span-5">
              <SectionHeading
                eyebrow="Care Philosophy"
                title="Precision Surgery Guided by"
                highlight="Honest Advice"
              />
              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: HeartHandshake,
                    title: 'Patient-First Counseling',
                    text: 'Every consultation focuses on listening to symptoms, explaining X-rays clearly, and recommending surgery only when conservative measures fall short.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Tissue-Respecting Innovation',
                    text: 'Emphasis on robotic-assisted alignment and the Minimum Cut muscle-splitting technique to support smoother early recovery.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Verified Academic Rigor',
                    text: 'Grounded in merit-ranked postgraduate training, international fellowships, and active ISHKS academic participation.',
                  },
                ].map((val) => {
                  const Icon = val.icon;
                  return (
                    <div
                      key={val.title}
                      className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-navy-900">{val.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {val.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="about-scroll-reveal lg:col-span-7">
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                Clinical Journey &amp; Hospital Experience
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Verified milestones shaping Dr. Ankur Singhal&rsquo;s practice in orthopaedics,
                joint reconstruction, and revision arthroplasty.
              </p>

              <div className="mt-8 space-y-6 border-l-2 border-teal-200 pl-6 sm:pl-8">
                {DOCTOR_INFO.experience.map((exp) => (
                  <div
                    key={exp.hospital}
                    className="relative rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_12px_32px_-16px_rgba(7,31,61,0.12)]"
                  >
                    <span className="absolute -left-[35px] top-7 h-4 w-4 rounded-full border-4 border-white bg-teal-600 shadow sm:-left-[43px]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-medical-50 px-3 py-1 text-xs font-semibold text-medical-600">
                        {exp.period}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {exp.location}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-navy-900">{exp.role}</h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                      <Building2 className="h-4 w-4" />
                      {exp.hospital}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Qualifications, Fellowships, Memberships & Conferences — Full-Width Bento Redesign */}
      <section
        id="qualifications"
        className="scroll-mt-24 border-t border-slate-100 bg-[#f7fafd] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header Row with Quick Jump Pills */}
          <div className="about-scroll-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Verified Academic Record"
              title="Qualifications,"
              highlight="Fellowships & Honours"
              subtitle="Medical degrees, global arthroplasty training, registered memberships, and academic presentations."
            />
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'Education', value: '2 Degrees' },
                { label: 'Fellowships', value: '6 Programs' },
                { label: 'Memberships', value: 'MCI • ISHKS' },
              ].map((pill) => (
                <div
                  key={pill.label}
                  className="rounded-2xl border border-slate-200/80 bg-white px-4 py-2.5 text-center shadow-xs"
                >
                  <p className="font-heading text-sm font-extrabold text-navy-900">
                    {pill.value}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-teal-700">
                    {pill.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Row 1: Education Milestone Cards (Full-Width 2-Col) */}
          <div className="about-scroll-reveal relative mt-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-14 right-14 top-6 hidden h-px bg-gradient-to-r from-teal-300 via-medical-300 to-teal-300 md:block"
            />
            <div className="grid gap-6 md:grid-cols-2">
              {DOCTOR_INFO.education.map((edu, idx) => {
                const year = idx === 0 ? '2010' : '2013';
                const isPrimary = idx === 0;
                return (
                  <article
                    key={edu.degree}
                    className="group relative flex flex-col"
                  >
                    <div className="relative z-10 mb-4 flex items-center gap-3">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-heading text-sm font-extrabold text-white shadow-md ${
                          isPrimary
                            ? 'bg-gradient-to-r from-teal-600 to-teal-500'
                            : 'bg-gradient-to-r from-navy-900 to-medical-600'
                        }`}
                      >
                        <GraduationCap className="h-4 w-4" />
                        {year}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        {isPrimary ? 'Undergraduate Degree' : 'Postgraduate Specialization'}
                      </span>
                    </div>

                    <div
                      className={`relative flex flex-1 flex-col overflow-hidden rounded-[26px] border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-18px_rgba(7,31,61,0.16)] ${
                        isPrimary ? 'border-teal-600/20' : 'border-medical-600/20'
                      }`}
                    >
                      <div
                        className={`absolute inset-x-0 top-0 h-1.5 ${
                          isPrimary
                            ? 'bg-gradient-to-r from-teal-600 to-cyan-400'
                            : 'bg-gradient-to-r from-navy-900 to-medical-500'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-5 top-3 select-none font-heading text-6xl font-black tracking-tight text-slate-900/[0.04]"
                      >
                        {year}
                      </span>

                      <div className="relative flex flex-1 flex-col">
                        <span
                          className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                            isPrimary
                              ? 'bg-teal-50 text-teal-700'
                              : 'bg-medical-50 text-medical-600'
                          }`}
                        >
                          <Award className="h-3.5 w-3.5" />
                          {edu.distinction}
                        </span>

                        <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-medical-600">
                          {edu.institution}
                        </p>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                          {edu.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-500">
                          <span>{edu.location}</span>
                          <span className="inline-flex items-center gap-1 font-bold text-teal-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Verified
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Row 2: Fellowships 3-Column Bento Grid */}
          <div className="about-scroll-reveal mt-12">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-teal-600" />
                <h3 className="text-lg font-extrabold tracking-tight text-navy-900 sm:text-xl">
                  International &amp; National Fellowships
                </h3>
              </div>
              <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-teal-700 ring-1 ring-teal-600/20">
                Germany • USA • UK • India
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DOCTOR_INFO.fellowships.map((f, idx) => (
                <article
                  key={f.title}
                  className="group card-elevated flex h-full flex-col rounded-[24px] p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-navy-900 group-hover:text-white">
                      <Globe className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-navy-900">
                      {f.location}
                    </span>
                  </div>

                  <span className="mt-4 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    0{idx + 1} • Fellowship
                  </span>
                  <h4 className="mt-1 text-base font-bold leading-snug text-navy-900">
                    {f.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-medical-600">
                    {f.institution}
                  </p>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-600">
                    {f.description}
                  </p>

                  <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-medium text-teal-700">
                    Focus: <span className="text-slate-600">{f.focus}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Row 3: Split Dark Memberships Panel + Conferences */}
          <div className="about-scroll-reveal mt-12 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left: Dark Navy Memberships Card */}
            <div className="flex flex-col justify-between rounded-[28px] bg-navy-mesh p-7 text-white shadow-[0_24px_56px_-22px_rgba(7,31,61,0.45)] sm:p-8 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Official Registrations
                </div>
                <h3 className="mt-4 text-2xl font-bold leading-tight">
                  Professional Memberships
                </h3>

                <div className="mt-6 space-y-4">
                  {DOCTOR_INFO.memberships.map((m) => (
                    <div
                      key={m.short}
                      className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-white">{m.name}</h4>
                        <span className="rounded-full bg-teal-500/20 px-2.5 py-0.5 text-[11px] font-bold text-teal-300">
                          {m.short}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {m.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-[11px] leading-relaxed text-slate-300">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                <span>
                  All degrees, fellowships, hospital tenures, and registrations reflect verified
                  professional records.
                </span>
              </div>
            </div>

            {/* Right: Conferences & Hospital Associations */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div className="card-elevated flex-1 rounded-[28px] p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      Academic Presence
                    </p>
                    <h3 className="text-xl font-bold text-navy-900">
                      Conferences &amp; Presentations
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-3.5">
                  {DOCTOR_INFO.conferences.map((conf) => (
                    <div
                      key={conf.title}
                      className="rounded-2xl border border-slate-100 bg-slate-50/75 p-4 transition-colors hover:border-teal-500/25 hover:bg-teal-50/30"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                          {conf.role}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          {conf.location}
                        </span>
                      </div>
                      <h4 className="mt-1 text-base font-bold text-navy-900">
                        {conf.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {conf.topic}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compact Key Hospital Associations Bar */}
              <div className="grid gap-3 rounded-[24px] border border-slate-200/80 bg-white p-5 sm:grid-cols-3">
                {[
                  { name: 'Ramkrishna CARE', role: 'Raipur • Orthopaedic Surgeon' },
                  { name: 'Shalby Hospitals', role: 'Ahmedabad • 4 Yrs Consultant' },
                  { name: 'V.N. Desai Hospital', role: 'Mumbai • Orthopaedic Practice' },
                ].map((h) => (
                  <div key={h.name} className="flex items-start gap-2.5">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <div>
                      <p className="text-xs font-bold text-navy-900">{h.name}</p>
                      <p className="text-[11px] text-slate-500">{h.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}
