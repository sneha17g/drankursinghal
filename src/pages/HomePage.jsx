import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { gsap, REVEAL_EASE } from '../utils/gsap';
import AppointmentButton from '../components/ui/AppointmentButton';
import SectionHeading from '../components/ui/SectionHeading';
import TreatmentCard from '../components/ui/TreatmentCard';
import TestimonialSlider from '../components/ui/TestimonialSlider';
import BlogCard from '../components/ui/BlogCard';
import {
  BLOG_POSTS,
  DOCTOR_INFO,
  GALLERY_ITEMS,
  IMAGES,
  TESTIMONIALS,
  TREATMENTS,
} from '../data/doctorData';

export default function HomePage() {
  const pageRef = useRef(null);
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance choreography
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: REVEAL_EASE,
        clearProps: 'transform',
      });

      gsap.from('.hero-image-frame', {
        scale: 0.94,
        opacity: 0,
        duration: 1.05,
        ease: REVEAL_EASE,
        delay: 0.15,
        clearProps: 'transform',
      });

      // Subtle parallax on hero portrait
      gsap.to('.hero-parallax-img', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Animated counters for verified stats
      gsap.utils.toArray('.stat-counter').forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              target >= 1000
                ? Math.round(counter.val).toLocaleString('en-IN')
                : Math.round(counter.val).toString();
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: REVEAL_EASE,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Staggered card grids
      gsap.utils.toArray('.stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.stagger-item');
        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: REVEAL_EASE,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: grid,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // Image reveal parallax on surgical showcase
      gsap.to('.showcase-parallax', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.showcase-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const featuredTreatments = TREATMENTS.slice(0, 6);

  return (
    <div ref={pageRef} className="overflow-x-clip bg-white">
      {/* 1. ARCHITECTURAL EDITORIAL HERO SECTION */}
      <section className="hero-section relative flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#f4f8fc] via-[#f9fcff] to-white pt-6 sm:pt-8 lg:pt-6">
        {/* Layered Subtle Studio Lighting & Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-6 top-4 select-none font-heading text-[110px] font-black uppercase leading-none tracking-tighter text-navy-900/[0.025] sm:text-[170px] lg:text-[220px]"
        >
          ORTHO
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.38]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(15,93,168,0.12) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 80%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 80%)',
          }}
        />
        <div className="pointer-events-none absolute right-[-6%] top-[-10%] h-[560px] w-[560px] rounded-full bg-gradient-to-bl from-teal-200/45 via-sky-100/35 to-transparent blur-3xl" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-4">
            {/* Left Editorial Headline Column */}
            <div className="pb-8 pt-4 sm:pb-12 lg:col-span-6 lg:pb-14 lg:pt-6">
              {/* Live Availability Pill */}
              <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-teal-600/20 bg-white/90 px-4 py-1.5 shadow-[0_6px_18px_-8px_rgba(13,138,134,0.25)] backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-600" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-800">
                  {DOCTOR_INFO.designation} • Raipur
                </span>
              </div>

              <h1 className="hero-stagger mt-5 text-[38px] font-extrabold leading-[1.05] tracking-tight text-navy-900 sm:text-5xl lg:text-[58px]">
                Moving Without Pain,{' '}
                <span className="block font-serif font-medium italic text-teal-700">
                  Built on Precision.
                </span>
              </h1>

              {/* Compact Surgeon Identity Bar */}
              <div className="hero-stagger mt-5 flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-navy-900 px-3 py-1 text-xs font-bold text-white">
                  {DOCTOR_INFO.shortName}
                </span>
                <span className="text-sm font-semibold text-medical-600">
                  {DOCTOR_INFO.degrees}
                </span>
              </div>

              <p className="hero-stagger mt-4 max-w-lg text-[15px] leading-relaxed text-slate-600 sm:text-[16.5px]">
                {DOCTOR_INFO.heroSummary}
              </p>

              <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
                <AppointmentButton variant="teal" size="lg">
                  Book Appointment
                </AppointmentButton>
                <a
                  href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                  className="btn-sheen inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-5 py-3.5 text-sm font-semibold text-navy-900 shadow-xs hover:border-teal-600 hover:text-teal-700"
                >
                  <Phone className="h-4 w-4 text-teal-600" />
                  <span>{DOCTOR_INFO.contact.clinicPhone}</span>
                </a>
              </div>

              {/* Clean Minimal Trust Strip (unique details — no repeat of metrics band) */}
              <div className="hero-stagger mt-8 grid grid-cols-3 gap-3 border-t border-slate-200/80 pt-5 sm:gap-5">
                <div>
                  <p className="font-heading text-lg font-extrabold text-navy-900 sm:text-xl">
                    2010 / 2013
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    MBBS &amp; MS Ortho
                  </p>
                </div>
                <div className="border-l border-slate-200 pl-3 sm:pl-5">
                  <p className="font-heading text-lg font-extrabold text-navy-900 sm:text-xl">
                    Class 100
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    Modular OT
                  </p>
                </div>
                <div className="border-l border-slate-200 pl-3 sm:pl-5">
                  <p className="font-heading text-lg font-extrabold text-navy-900 sm:text-xl">
                    Mon–Fri
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    9 AM – 8 PM Clinic
                  </p>
                </div>
              </div>
            </div>

            {/* Right Architectural Arch Cutout Stage */}
            <div className="hero-image-frame relative flex items-end justify-center lg:col-span-6">
              <div className="relative w-full max-w-[490px]">
                {/* Concentric Delicate Rings + Serene Arch Backdrop */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 top-6 rounded-t-[260px] bg-gradient-to-b from-teal-100/75 via-sky-100/55 to-white/30 ring-1 ring-teal-500/20" />
                <div className="pointer-events-none absolute inset-x-6 bottom-0 top-14 rounded-t-[220px] border border-dashed border-navy-900/10" />
                <div className="pointer-events-none absolute -top-2 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-teal-300/25 blur-2xl" />

                {/* Doctor Transparent Cutout Standing Free */}
                <div className="relative z-10 flex justify-center pt-4">
                  <img
                    src={IMAGES.doctorCutSuit}
                    alt={DOCTOR_INFO.name}
                    className="hero-parallax-img h-[400px] w-auto object-contain object-bottom drop-shadow-[0_24px_30px_rgba(7,31,61,0.2)] sm:h-[470px] lg:h-[525px]"
                  />
                </div>

                {/* Minimal Floating Pill: Hospital */}
                <div className="animate-float-slow absolute -left-2 bottom-24 z-20 hidden rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-2.5 shadow-[0_18px_36px_-14px_rgba(7,31,61,0.18)] backdrop-blur-md sm:flex sm:items-center sm:gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <div className="pr-1">
                    <p className="text-[11px] font-bold leading-tight text-navy-900">
                      Ramkrishna CARE
                    </p>
                    <p className="text-[10px] text-slate-500">
                      &amp; Lalganga Clinic, Raipur
                    </p>
                  </div>
                </div>

                {/* Minimal Floating Pill: Fellowship */}
                <div className="animate-float-reverse absolute right-0 top-20 z-20 hidden rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-2.5 shadow-[0_18px_36px_-14px_rgba(7,31,61,0.18)] backdrop-blur-md sm:flex sm:items-center sm:gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-medical-50 text-medical-600">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div className="pr-1">
                    <p className="text-[11px] font-bold leading-tight text-navy-900">
                      Germany • US • UK
                    </p>
                    <p className="text-[10px] text-teal-700">Fellowship Trained</p>
                  </div>
                </div>

                {/* Subtle Bottom-Right Credential Pill */}
                <div className="absolute bottom-8 right-2 z-20 hidden rounded-full border border-teal-600/20 bg-white/92 px-3.5 py-1.5 text-[10px] font-bold text-navy-900 shadow-sm backdrop-blur-md sm:inline-flex sm:items-center sm:gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />
                  <span>MCI &amp; ISHKS Registered</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Anchored Quick-Specialty Dock */}
          <div className="hero-stagger relative z-20 -mt-1 flex flex-wrap items-center justify-between gap-3 rounded-t-3xl border border-b-0 border-slate-200/80 bg-white/95 px-5 py-3.5 shadow-[0_-12px_34px_-22px_rgba(7,31,61,0.12)] backdrop-blur-md sm:px-7">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-teal-600" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Core Specialties
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'Knee Replacement', to: '/treatments/knee-replacement' },
                { label: 'Hip Replacement', to: '/treatments/hip-replacement' },
                { label: 'Minimum Cut', to: '/treatments/minimum-cut-technique' },
                { label: 'Revision Surgery', to: '/treatments/revision-joint-surgery' },
                { label: 'Arthroscopy', to: '/treatments/arthroscopy' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-navy-900 transition hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/treatments"
                className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-700"
              >
                <span>All 9</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED METRICS BAND — Sleek 2x2 Mobile Bento / 4-Col Desktop */}
      <section className="relative z-10 -mt-3 px-4 sm:-mt-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[24px] bg-navy-mesh p-3.5 shadow-[0_24px_54px_-22px_rgba(7,31,61,0.45)] sm:rounded-[28px] sm:p-7 lg:p-9">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4 lg:gap-0">
            {DOCTOR_INFO.verifiedStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`group flex flex-col justify-center rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center backdrop-blur-sm transition-colors hover:bg-white/[0.09] sm:p-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:text-left lg:hover:bg-transparent ${
                  idx !== 0 ? 'lg:border-l lg:border-white/10 lg:pl-8' : ''
                } ${idx !== DOCTOR_INFO.verifiedStats.length - 1 ? 'lg:pr-6' : ''}`}
              >
                <span
                  className="stat-counter font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[38px]"
                  data-target={stat.value}
                  data-prefix={stat.prefix || ''}
                  data-suffix={stat.suffix || ''}
                >
                  {stat.prefix || ''}
                  {stat.value >= 1000
                    ? stat.value.toLocaleString('en-IN')
                    : stat.value}
                  {stat.suffix || ''}
                </span>
                <span className="mt-1.5 text-[11.5px] font-semibold leading-snug text-teal-300 sm:mt-2 sm:text-sm">
                  {stat.label}
                </span>
                <span className="mt-1 hidden text-xs leading-relaxed text-slate-300 sm:block">
                  {stat.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTRODUCTION ABOUT DOCTOR */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Redesigned Balanced Left Visual Collage */}
            <div className="reveal-up flex flex-col gap-4 lg:col-span-5">
              {/* Primary Consultation Desk Photo */}
              <div className="relative flex-1 overflow-hidden rounded-[28px] border border-slate-200/70 bg-slate-100 shadow-[0_22px_50px_-22px_rgba(7,31,61,0.22)] img-zoom">
                <img
                  src={IMAGES.doctorDesk}
                  alt="Dr. Ankur Singhal at consultation desk"
                  className="h-full min-h-[280px] w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      In-Clinic Care
                    </span>
                    <p className="mt-1.5 text-sm font-bold text-white">
                      Personal Consultation &amp; Evaluation
                    </p>
                  </div>
                </div>
              </div>

              {/* Mini Bento Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 shadow-xs img-zoom">
                  <img
                    src={IMAGES.hospitalAtrium}
                    alt="Ramkrishna CARE Hospitals Raipur"
                    className="h-36 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <p className="absolute bottom-2.5 left-3 right-3 text-[11px] font-bold leading-tight text-white">
                    Ramkrishna CARE Hospitals
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-navy-mesh p-4 text-white shadow-sm">
                  <Building2 className="h-5 w-5 text-teal-300" />
                  <div className="mt-3">
                    <p className="font-heading text-xs font-bold leading-snug text-white">
                      Lalganga Clinic
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                      Shop 107, Raipur • Anika Pharmacy
                    </p>
                  </div>
                </div>
              </div>

              {/* Compact Hours & Direct Line Strip */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-teal-600/20 bg-teal-50/70 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 shadow-xs">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-navy-900">
                      {DOCTOR_INFO.contact.clinicHours}
                    </p>
                    <p className="text-[10px] text-teal-800">
                      Direct Clinic Desk, Raipur
                    </p>
                  </div>
                </div>
                <a
                  href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                  className="shrink-0 rounded-full bg-navy-900 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-teal-700"
                >
                  Call
                </a>
              </div>
            </div>

            <div className="reveal-up lg:col-span-7">
              <SectionHeading
                eyebrow="Meet the Surgeon"
                title="Dedicated Exclusively to"
                highlight="Joint Excellence"
                subtitle="Dr. Ankur Arun Singhal combines merit-ranked medical training, global fellowship exposure, and high-volume surgical care to restore pain-free mobility."
              />

              {/* Crisp Editorial Summary Card */}
              <div className="mt-6 rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#f8fbff] to-white p-6 shadow-[0_14px_38px_-22px_rgba(7,31,61,0.12)] sm:p-7">
                <p className="text-[15px] leading-relaxed text-slate-700">
                  A Merit Holder in <strong>MBBS (2010)</strong> from Government Medical College,
                  Aurangabad, and ranked amongst the{' '}
                  <strong>Top 5 meritorious students in MS Orthopaedics (2013)</strong> from
                  Maharashtra, Dr. Singhal has dedicated his career to joint replacement,
                  arthroscopy, and arthritis care.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  With <strong>4 years as Consultant at Shalby Hospitals, Ahmedabad</strong>{' '}
                  under Dr. Vikram Shah and Dr. J. Pachore, and international fellowships across{' '}
                  <strong>ENDOKLINIK (Germany), the United States, and London (UK)</strong>, he
                  consults at both <strong>Lalganga Business Park</strong> and{' '}
                  <strong>Ramkrishna CARE Hospitals, Raipur</strong>.
                </p>
              </div>

              {/* Clean 2x2 Highlight Grid */}
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {[
                  {
                    icon: GraduationCap,
                    tone: 'bg-medical-50 text-medical-600',
                    title: 'Merit-Ranked Academics',
                    desc: 'MBBS Merit (2010) & Top 5 MS Ortho Rank in Maharashtra (2013).',
                  },
                  {
                    icon: Award,
                    tone: 'bg-teal-50 text-teal-700',
                    title: 'Global Fellowships',
                    desc: 'Trained in Germany, USA, UK, Chennai & Ahmedabad.',
                  },
                  {
                    icon: ShieldCheck,
                    tone: 'bg-teal-50 text-teal-700',
                    title: 'Ethical, Stage-Wise Care',
                    desc: 'Conservative preservation first; surgery only when truly needed.',
                  },
                  {
                    icon: Stethoscope,
                    tone: 'bg-medical-50 text-medical-600',
                    title: 'Dual Raipur Access',
                    desc: 'Lalganga Business Park Clinic & Ramkrishna CARE Hospitals.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="group flex items-start gap-3.5 rounded-2xl border border-slate-200/75 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-500/35 hover:shadow-[0_14px_28px_-16px_rgba(7,31,61,0.16)]"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tone} transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-navy-900">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <span>Read Full Biography</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about#qualifications"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-teal-700 transition-colors hover:border-teal-600 hover:bg-teal-50/50"
                >
                  <span>Qualifications &amp; Fellowships</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EDUCATION & QUALIFICATIONS HIGHLIGHTS */}
      <section className="bg-slate-50/80 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Verified Credentials"
              title="Education, Merit &"
              highlight="Global Fellowships"
              subtitle="Trained across premier Indian institutions and internationally recognized joint replacement centers."
            />
            <Link
              to="/about#qualifications"
              className="btn-sheen inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-teal-600 hover:text-teal-700 shrink-0"
            >
              <span>Full Academic Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="stagger-grid no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {[
              {
                badge: 'Undergraduate Degree',
                title: 'MBBS — Merit Holder',
                org: 'Government Medical College, Aurangabad',
                sub: 'Maharashtra, India • 2010',
                icon: GraduationCap,
              },
              {
                badge: 'Postgraduate Degree',
                title: 'MS (Orthopaedics) — Top 5 Merit',
                org: 'Ranked Amongst Top 5 in Maharashtra',
                sub: 'Mumbai, Maharashtra • 2013',
                icon: Award,
              },
              {
                badge: 'International Fellowship',
                title: 'Revision Joint Surgery Fellowship',
                org: 'ENDOKLINIK, Hamburg',
                sub: 'Germany — Complex Hip & Knee Care',
                icon: ShieldCheck,
              },
              {
                badge: 'International Fellowship',
                title: 'Joint Replacement & Arthroscopy',
                org: 'Fellowship Training',
                sub: 'London, United Kingdom',
                icon: Sparkles,
              },
              {
                badge: 'Hip Arthroplasty',
                title: 'DePuy J&J Hip Fellowship',
                org: 'Socket Science Program',
                sub: 'Chennai, India',
                icon: Stethoscope,
              },
              {
                badge: 'Revision & Partial Knee',
                title: 'Revision (US) & Oxford Partial Knee',
                org: 'Certified Oxford Unicondylar Degree',
                sub: 'Ahmedabad & Spine Training (Mumbai)',
                icon: CheckCircle2,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="stagger-item card-elevated flex w-[82vw] shrink-0 snap-center flex-col rounded-3xl p-6 md:w-auto"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold text-teal-700">
                      {item.badge}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-medical-50 text-medical-600">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-700">{item.org}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED ORTHOPEDIC TREATMENTS */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Areas of Specialization"
              title="Comprehensive Orthopaedic"
              highlight="Treatments"
              subtitle="From robotic-assisted knee and hip replacements to conservative arthritis management and keyhole arthroscopy."
            />
            <Link
              to="/treatments"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 shrink-0"
            >
              <span>All 9 Procedures</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="stagger-grid mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredTreatments.map((treatment) => (
              <div key={treatment.slug} className="stagger-item">
                <TreatmentCard treatment={treatment} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ADVANCED SURGICAL EXPERTISE & WHY CHOOSE */}
      <section className="showcase-section relative overflow-hidden bg-navy-mesh py-14 text-white sm:py-18">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionHeading
                theme="dark"
                eyebrow="Why Choose Dr. Singhal"
                title="Orthopaedic Precision Meets"
                highlight="Minimum Cut Care"
                subtitle="Combining proven joint alignment principles with a muscle-splitting surgical approach designed for reduced tissue disruption and confident recovery."
              />

              <div className="stagger-grid mt-8 grid gap-4 sm:grid-cols-2">
                {DOCTOR_INFO.whyChoose.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <div
                      key={reason.title}
                      className="stagger-item rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-teal-400/35 hover:bg-white/[0.09]"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-white">
                        {reason.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {reason.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <AppointmentButton
                  to="/treatments/minimum-cut-technique"
                  variant="light"
                  icon="arrow"
                  size="md"
                >
                  Explore Minimum Cut Technique
                </AppointmentButton>
              </div>
            </div>

            {/* Balanced Right Column: OT Visual + Surgical Standards Panel */}
            <div className="space-y-5 lg:col-span-6">
              <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-navy-900 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.45)]">
                <img
                  src={IMAGES.roboticOt}
                  alt="Modern Orthopaedic Operating Theater"
                  className="showcase-parallax aspect-[16/10] w-full scale-110 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                      Class 100 Modular OT
                    </p>
                    <p className="mt-0.5 text-base font-bold text-white">
                      Precision Alignment &amp; Tissue-Respecting Surgery
                    </p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    Ramkrishna CARE
                  </span>
                </div>
              </div>

              {/* Surgical Standards & Safety Checklist */}
              <div className="rounded-[24px] border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md sm:p-6">
                <p className="mb-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-teal-300">
                  Surgical Standards &amp; Protocols
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {DOCTOR_INFO.surgicalStandards.map((std) => (
                    <div
                      key={std}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs leading-snug text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" />
                      <span>{std}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PATIENT TESTIMONIALS */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Patient Stories"
              title="Restoring Mobility,"
              highlight="Earning Trust"
              subtitle="Reflections from patients and families who walked through arthritis evaluation, surgery, and recovery."
            />
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
            >
              <span>Read All Stories</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <TestimonialSlider items={TESTIMONIALS} autoPlayMs={4200} />
          </div>
        </div>
      </section>

      {/* 8. MEDICAL GALLERY PREVIEW */}
      <section className="bg-slate-50/80 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Clinical Environment"
              title="Facility &"
              highlight="Surgical Gallery"
              subtitle="A glimpse into our robotic operating suite, implant precision, rehabilitation spaces, and hospital campus."
            />
            <Link
              to="/gallery"
              className="btn-sheen inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-teal-600 hover:text-teal-700"
            >
              <span>View Full Gallery</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="stagger-grid no-scrollbar -mx-4 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
              <Link
                key={item.id}
                to="/gallery"
                className={`stagger-item group relative w-[80vw] shrink-0 snap-center overflow-hidden rounded-3xl shadow-sm img-zoom sm:w-auto ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={`h-72 w-full sm:h-80 ${
                    item.fit === 'contain'
                      ? 'bg-slate-50 object-contain p-3'
                      : `object-cover ${item.position || 'object-top'}`
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-85 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
                    {item.category}
                  </span>
                  <p className="mt-1 text-base font-bold leading-snug">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST BLOGS */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Patient Education"
              title="Latest Articles &"
              highlight="Orthopaedic Insights"
              subtitle="Practical, evidence-based guidance on joint health, surgical options, and preparing for smooth recovery."
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
            >
              <span>Browse All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="stagger-grid mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <div key={post.id} className="stagger-item">
                <BlogCard post={post} onRead={setActivePost} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. APPOINTMENT BOOKING & CLINIC LOCATION */}
      <section className="bg-clinical-mesh pb-14 pt-10 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal-up overflow-hidden rounded-[34px] border border-slate-200/80 bg-white shadow-[0_30px_70px_-24px_rgba(7,31,61,0.14)]">
            <div className="grid lg:grid-cols-12">
              <div className="bg-navy-mesh p-8 text-white sm:p-12 lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Book Consultation
                </span>
                <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                  Plan Your Visit to Raipur&rsquo;s Arthroplasty Desk
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Consult Dr. Ankur Singhal directly at Ramkrishna CARE Hospitals for accurate
                  joint diagnosis, second opinions, and personalized treatment planning.
                </p>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {DOCTOR_INFO.contact.hospital}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                        {DOCTOR_INFO.contact.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <a
                        href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                        className="font-semibold text-white hover:text-teal-300"
                      >
                        {DOCTOR_INFO.contact.phone}
                      </a>
                      <p className="text-xs text-slate-400">Hospital Helpline</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-300">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {DOCTOR_INFO.contact.opdDays}
                      </p>
                      <p className="text-xs text-slate-400">
                        {DOCTOR_INFO.contact.opdNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap gap-3">
                  <AppointmentButton variant="teal" size="md">
                    Schedule Online
                  </AppointmentButton>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <span>Contact Page</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="min-h-[360px] lg:col-span-7">
                <iframe
                  title="Ramkrishna CARE Hospitals Location"
                  src={DOCTOR_INFO.contact.mapEmbedUrl}
                  className="h-full min-h-[360px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Reader Modal */}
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
              <h3 className="mt-3 text-2xl font-bold text-navy-900">{activePost.title}</h3>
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
                  Written for patient education — consult in person for diagnosis.
                </p>
                <AppointmentButton size="sm" variant="teal">
                  Book Consultation
                </AppointmentButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
