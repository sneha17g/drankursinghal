import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseMedical,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Phone,
  Scissors,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import { gsap, REVEAL_EASE } from '../utils/gsap';
import AppointmentButton from '../components/ui/AppointmentButton';
import SectionHeading from '../components/ui/SectionHeading';
import TreatmentsCarousel from '../components/ui/TreatmentsCarousel';
import ConditionsTreatedSection from '../components/ui/ConditionsTreatedSection';
import MinimumCutSection from '../components/ui/MinimumCutSection';
import BlogCard from '../components/ui/BlogCard';
import {
  BLOG_POSTS,
  DOCTOR_INFO,
  GALLERY_ITEMS,
  IMAGES,
  TREATMENTS,
} from '../data/doctorData';

export default function HomePage() {
  const pageRef = useRef(null);
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Snappy hero entrance choreography (starts readable, never stalls faint)
      gsap.from('.hero-stagger', {
        y: 16,
        opacity: 0.92,
        duration: 0.5,
        stagger: 0.05,
        ease: REVEAL_EASE,
        clearProps: 'all',
      });

      gsap.from('.hero-image-frame', {
        scale: 0.985,
        duration: 0.65,
        ease: REVEAL_EASE,
        clearProps: 'transform',
      });

      gsap.from('.hero-pillar', {
        y: 10,
        opacity: 0.96,
        duration: 0.35,
        stagger: 0.04,
        ease: REVEAL_EASE,
        clearProps: 'all',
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

    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="overflow-x-clip bg-white">
      {/* 1. CLEAN CLINICAL HERO SECTION (matches reference layout) */}
      <section className="hero-section font-hero-satoshi relative overflow-hidden bg-white pt-3 sm:pt-6 lg:pt-2">
        <div className="relative mx-auto w-full max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-5 lg:grid-cols-12 lg:gap-4">
            {/* Left Content Column */}
            <div className="relative z-20 flex flex-col items-center justify-center pb-1 pt-2 text-center sm:pb-5 sm:pt-6 lg:col-span-5 lg:items-start lg:self-center lg:py-16 lg:text-left xl:py-20">
              <p className="hero-stagger inline-flex items-center gap-1.5 rounded-full border border-[#095875]/15 bg-[#f0f7fa] px-3 py-1 text-[10.5px] font-semibold uppercase leading-tight tracking-[0.06em] text-[#095875] sm:text-[12px] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:text-[12.5px] lg:leading-[1.6]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e25d1d] lg:hidden" aria-hidden="true" />
                <span>
                  Joint Replacement, Arthroscopy &amp; Revision
                  <br className="hidden lg:block" />{' '}Surgeon in Raipur
                </span>
              </p>

              <h1 className="hero-stagger mt-3 max-w-[520px] text-[27px] font-bold leading-[1.16] tracking-[-0.025em] text-[#111827] sm:text-[40px] lg:mt-3.5 lg:max-w-none lg:text-[37px] lg:leading-[1.13] xl:text-[44px]">
                Advanced Knee &amp; Hip Replacement with{' '}
                <span className="text-[#095875]">Faster Recovery</span> and{' '}
                <span className="text-[#095875]">Minimum Cut Precision</span>
              </h1>

              <p className="hero-stagger mt-3.5 max-w-[460px] text-[13.5px] leading-[1.62] text-slate-600 sm:mt-4 sm:text-[15px] lg:mt-5 lg:max-w-[485px] lg:text-[15.5px] lg:leading-[1.68]">
                Dr. Ankur Arun Singhal (MBBS, MS Orthopaedics) consults at Ramkrishna CARE
                Hospitals and Lalganga Business Park, Raipur, with fellowship-trained
                expertise in knee and hip replacement, Minimum Cut technique, partial knee
                replacement, arthroscopy, revision joint surgery, and trauma care.
              </p>

              <div className="hero-stagger mt-5 grid w-full max-w-[380px] grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5 lg:mt-8 lg:justify-start">
                <Link
                  to="/book-appointment"
                  className="btn-sheen btn-roll inline-flex items-center justify-center rounded-full bg-[#095875] px-3 py-3 text-[11px] font-bold uppercase tracking-[0.05em] text-white shadow-[0_12px_26px_-10px_rgba(9,88,117,0.55)] transition hover:bg-[#074760] sm:px-7 sm:py-3.5 sm:text-[12.5px] sm:tracking-[0.06em]"
                >
                  <span className="btn-roll-window">
                    <span className="btn-roll-track">
                      <span className="btn-roll-text">Book Consultation</span>
                      <span className="btn-roll-text" aria-hidden="true">Book Consultation</span>
                    </span>
                  </span>
                </Link>
                <a
                  href={`tel:${DOCTOR_INFO.contact.clinicPhoneDial}`}
                  className="btn-sheen btn-roll inline-flex items-center justify-center rounded-full border border-[#095875] bg-white px-3 py-3 text-[11px] font-bold uppercase tracking-[0.05em] text-[#095875] transition hover:bg-[#f3f9fb] sm:px-7 sm:py-3.5 sm:text-[12.5px] sm:tracking-[0.06em]"
                >
                  <span className="btn-roll-window">
                    <span className="btn-roll-track">
                      <span className="btn-roll-text">Call Now</span>
                      <span className="btn-roll-text" aria-hidden="true">Call Now</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* Center-Right Layered Stage: 3D Translucent Knee + Doctor Cutout + Pillar Cards */}
            <div className="hero-image-frame relative flex min-h-[305px] w-full items-end justify-center overflow-hidden rounded-3xl border border-[#dceaf0] bg-gradient-to-b from-[#f0f7fa] via-[#e6f2f6]/70 to-white px-3 pt-4 sm:min-h-[430px] lg:col-span-7 lg:min-h-[545px] lg:justify-start lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-none lg:px-0 lg:pt-0 xl:min-h-[600px]">
              {/* Subtle soft white-to-ice backlight halo behind knee */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-1/2 h-[250px] w-[250px] -translate-x-1/2 rounded-full bg-[#d9ecf3]/80 blur-3xl sm:h-[380px] sm:w-[380px] lg:bottom-8 lg:left-[56%] lg:h-[480px] lg:w-[480px] lg:bg-[#e6f2f6]/80"
              />

              {/* Translucent 3D Anatomical Knee Joint behind Doctor */}
              <img
                src={IMAGES.heroKnee3d}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-[58%] z-0 h-[92%] w-auto max-w-none origin-bottom -translate-x-[38%] -rotate-[8deg] select-none object-contain opacity-80 sm:h-[100%] lg:left-[56%] lg:h-[116%] lg:-translate-x-1/2 lg:-rotate-[10deg] lg:opacity-95 xl:left-[57%] xl:h-[120%]"
              />

              {/* Current Hero Doctor Portrait (cut-suit.webp) resting flush on stats border */}
              <div className="relative z-10 flex items-end lg:ml-[-1%] xl:ml-[3%]">
                <img
                  src={IMAGES.doctorCutSuit}
                  alt={DOCTOR_INFO.name}
                  fetchPriority="high"
                  className="hero-parallax-img block h-[300px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_26px_rgba(9,88,117,0.14)] sm:h-[420px] lg:h-[515px] xl:h-[575px]"
                />
              </div>

              {/* Desktop Floating Vertical Stack of 4 Pillar Cards */}
              <div className="absolute right-0 top-[47%] z-20 hidden w-[252px] -translate-y-1/2 flex-col gap-3 lg:flex xl:w-[296px] xl:gap-3.5">
                {[
                  {
                    label: 'Minimum Cut Precision',
                    icon: Scissors,
                    to: '/treatments/minimum-cut-technique',
                  },
                  {
                    label: 'Personalised Implants',
                    icon: ShieldCheck,
                    to: '/treatments/knee-replacement',
                  },
                  {
                    label: 'Faster Recovery',
                    icon: Activity,
                    to: '/patient-information',
                  },
                  {
                    label: 'Proven Outcomes',
                    icon: BadgeCheck,
                    to: '/about#qualifications',
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <Link
                      key={pillar.label}
                      to={pillar.to}
                      className="hero-pillar group flex items-center gap-3 rounded-xl border border-slate-200/80 border-l-[4px] border-l-[#095875] bg-white/95 px-3.5 py-3.5 shadow-[0_14px_32px_-10px_rgba(9,88,117,0.18)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-l-[#074760] hover:shadow-[0_20px_38px_-10px_rgba(9,88,117,0.26)] xl:gap-3.5 xl:px-5 xl:py-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#095875] text-white shadow-[0_6px_14px_-6px_rgba(9,88,117,0.5)] transition-transform duration-300 group-hover:scale-105 xl:h-11 xl:w-11">
                        <Icon className="h-[18px] w-[18px] xl:h-5 xl:w-5" />
                      </span>
                      <span className="whitespace-nowrap text-[13px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#095875] xl:text-[15px]">
                        {pillar.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Compact 2x2 Pillar Cards */}
          <div className="relative z-20 mb-4 mt-3 grid grid-cols-2 gap-2 sm:gap-2.5 lg:hidden">
            {[
              {
                label: 'Minimum Cut Precision',
                icon: Scissors,
                to: '/treatments/minimum-cut-technique',
              },
              {
                label: 'Personalised Implants',
                icon: ShieldCheck,
                to: '/treatments/knee-replacement',
              },
              {
                label: 'Faster Recovery',
                icon: Activity,
                to: '/patient-information',
              },
              {
                label: 'Proven Outcomes',
                icon: BadgeCheck,
                to: '/about#qualifications',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.label}
                  to={pillar.to}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 border-l-[3px] border-l-[#095875] bg-white px-3 py-2.5 shadow-[0_6px_18px_-10px_rgba(9,88,117,0.16)] sm:gap-3 sm:px-4 sm:py-3"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#095875] text-white sm:h-9 sm:w-9">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11.5px] font-bold leading-tight text-[#111827] sm:text-[13px]">
                    {pillar.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ATTACHED FRAMED METRICS BAND (matches reference layout) */}
      <section className="relative z-20 -mt-px bg-white pb-4 sm:pb-5">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[14px] border-[1.5px] border-[#095875] bg-white shadow-[0_14px_36px_-22px_rgba(9,88,117,0.22)]">
            <div className="grid grid-cols-2 divide-y divide-slate-200 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {DOCTOR_INFO.verifiedStats.map((stat, idx) => {
                const statIcons = [BriefcaseMedical, Award, Building2, BookOpen];
                const StatIcon = statIcons[idx % statIcons.length];
                return (
                  <div
                    key={stat.label}
                    className={`flex flex-col items-center px-3 py-3.5 text-center sm:px-5 sm:py-4 ${
                      idx % 2 === 1 ? 'border-l border-slate-200 lg:border-l-0' : ''
                    }`}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#095875] text-white shadow-[0_6px_14px_-6px_rgba(9,88,117,0.45)] sm:h-10 sm:w-10">
                      <StatIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                    </span>
                    <span
                      className="stat-counter mt-2.5 block font-heading text-[24px] font-extrabold leading-none tracking-[-0.025em] text-[#111827] tabular-nums sm:text-[30px] lg:text-[32px]"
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
                    <span className="mt-1 block text-[12px] font-semibold leading-snug text-[#095875] sm:text-[13px]">
                      {stat.label}
                    </span>
                    <span className="mt-0.5 hidden max-w-[220px] text-[11px] leading-snug text-slate-500 sm:block">
                      {stat.detail}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT THE SURGEON (matches reference editorial split layout) */}
      <section id="about-doctor" className="scroll-mt-[82px] bg-[#f8fafc] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
            {/* Left Portrait Card with 3 Bottom Glassmorphic Stat Tiles */}
            <div className="reveal-up lg:col-span-5">
              <div className="relative mx-auto aspect-[4/4.85] w-full max-w-[460px] overflow-hidden rounded-[22px] bg-gradient-to-b from-[#335a6c] via-[#1b4052] to-[#081d2b] shadow-[0_26px_64px_-24px_rgba(9,35,54,0.34)] lg:max-w-none">
                {/* Soft Studio Key Light behind Surgeon */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_24%,rgba(255,255,255,0.22),transparent_62%)]"
                />

                {/* Surgeon Cutout in Scrubs (distinct from suit hero cutout) */}
                <img
                  src={IMAGES.doctorCutScrubs}
                  alt={DOCTOR_INFO.name}
                  loading="lazy"
                  className="absolute bottom-0 left-1/2 h-[91%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.32)]"
                />

                {/* Subtle Bottom Dark Scrim for Glass Tile Contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#061824]/90 via-[#061824]/45 to-transparent"
                />

                {/* 3 Glassmorphic Stat Badges */}
                <div className="absolute inset-x-3.5 bottom-3.5 z-10 grid grid-cols-3 gap-2 sm:inset-x-5 sm:bottom-5 sm:gap-3">
                  {[
                    { value: '10K+', label: 'Knee Surgeries' },
                    { value: 'Top 5', label: 'MS Merit Rank' },
                    { value: '4 Yrs', label: 'Shalby Tenure' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/25 bg-[#061824]/35 px-2.5 py-2.5 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-3.5 sm:py-3.5"
                    >
                      <p className="font-heading text-[20px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[26px]">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-[10.5px] font-medium leading-tight text-white/92 sm:text-[11.5px]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Aesthetic Editorial Bio Column */}
            <div className="reveal-up lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#095875]/15 bg-[#e6f2f6]/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#095875]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f39221]" aria-hidden="true" />
                <span>About the Surgeon</span>
              </div>

              <h2 className="mt-4 font-heading text-[32px] font-extrabold leading-[1.12] tracking-[-0.028em] text-[#063d52] sm:text-[40px] lg:text-[44px]">
                About <span className="text-[#095875]">Dr. Ankur Singhal</span>
              </h2>

              <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-semibold text-[#0d6d8e] sm:text-[14.5px]">
                <span>Orthopaedic &amp; Joint Replacement Surgeon</span>
                <span className="hidden h-1 w-1 rounded-full bg-[#f39221] sm:inline-block" aria-hidden="true" />
                <span className="font-medium text-slate-500">
                  Ramkrishna CARE Hospitals &amp; Lalganga Business Park, Raipur
                </span>
              </p>

              {/* Editorial Philosophy Callout */}
              <blockquote className="mt-5 max-w-[620px] rounded-r-2xl border-l-[3px] border-[#f39221] bg-white px-5 py-3.5 text-[14.5px] leading-[1.68] text-[#1e3545] shadow-[0_8px_24px_-18px_rgba(9,88,117,0.28)] sm:text-[15px]">
                &ldquo;Careful evaluation, honest guidance, and surgery only when
                it truly serves your mobility &mdash; that philosophy guides every
                consultation.&rdquo;
              </blockquote>

              <p className="mt-4 max-w-[620px] text-[14.5px] leading-[1.72] text-slate-600 sm:text-[15px]">
                Dr. Singhal completed his MBBS with merit honors from Government
                Medical College, Aurangabad (2010), followed by MS (Orthopaedics)
                in Mumbai (2013), ranking amongst the Top 5 meritorious students
                in Maharashtra. After 4 years as Consultant at Shalby Hospitals,
                Ahmedabad, he completed advanced fellowships across ENDOKLINIK
                (Germany), the United States, and London (UK).
              </p>

              {/* Refined 2x3 Specialty Chips */}
              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Areas of Expertise
                </p>
                <ul className="mt-3 grid max-w-[620px] grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {[
                    'Knee replacement (Total & Partial)',
                    'Revision joint replacement',
                    'Hip replacement surgery',
                    'Arthroscopy & sports injuries',
                    'Minimum Cut technique',
                    'Trauma & osteoarthritis care',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-[#e0ebf0] bg-white px-3.5 py-2.5 text-[13.5px] font-medium text-[#1b3342] shadow-[0_4px_14px_-12px_rgba(9,88,117,0.28)] transition-colors duration-200 hover:border-[#095875]/35 hover:bg-[#f4f9fb]"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#0d8a86]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Paired Credential Cards */}
              <div className="mt-6 grid max-w-[620px] grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3.5 rounded-2xl border border-[#dce8ee] bg-white p-3.5 shadow-[0_10px_24px_-18px_rgba(9,88,117,0.3)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f2f6] text-[#095875]">
                    <Stethoscope className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold leading-snug text-[#063d52]">
                      Consultant Surgeon
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-500">
                      Ramkrishna CARE Hospitals
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[#f5dfc5] bg-[#fffaf4] p-3.5 shadow-[0_10px_24px_-18px_rgba(243,146,33,0.3)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f39221]/15 text-[#c96e08]">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold leading-snug text-[#063d52]">
                      Fellowship Trained
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-600">
                      Germany &bull; USA &bull; UK
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Row */}
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="group btn-sheen btn-roll inline-flex items-center gap-2 rounded-full bg-[#095875] px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_12px_26px_-10px_rgba(9,88,117,0.5)] transition hover:bg-[#074760]"
                >
                  <span className="btn-roll-window">
                    <span className="btn-roll-track">
                      <span className="btn-roll-text">Read Full Profile</span>
                      <span className="btn-roll-text" aria-hidden="true">Read Full Profile</span>
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/book-appointment"
                  className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#095875] transition-colors hover:text-[#f39221]"
                >
                  <span>Book a Consultation</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPREHENSIVE ORTHOPAEDIC TREATMENTS (sliding full-bleed carousel) */}
      <TreatmentsCarousel treatments={TREATMENTS} autoPlayMs={2600} />

      {/* 5. WHY CHOOSE DR. SINGHAL (compact, high-contrast scannable layout) */}
      <section className="bg-[#f8fafc] py-12 sm:py-16">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#095875]">
                Why Choose Dr. Singhal
              </p>
              <h2 className="mt-2 font-heading text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0c1a2b] sm:text-[34px] lg:text-[38px]">
                Precision Care, Built for Faster Recovery
              </h2>
            </div>

            <Link
              to="/treatments/minimum-cut-technique"
              className="group inline-flex items-center gap-1.5 text-[14px] font-bold text-[#095875] transition-colors hover:text-[#074760]"
            >
              <span>Explore Minimum Cut Technique</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* 4 Compact Single-Row Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: '10,000+ Knee Replacements',
                desc: 'High-volume precision care focused on durable alignment and lasting mobility.',
              },
              {
                icon: Scissors,
                title: 'Minimum Cut Technique',
                desc: 'Muscle-splitting access for smaller incisions, less blood loss, and early walking.',
              },
              {
                icon: Award,
                title: 'Global Fellowship Training',
                desc: 'Trained at ENDOKLINIK (Germany), London (UK), and DePuy Chennai.',
              },
              {
                icon: Stethoscope,
                title: 'Evidence-Based Planning',
                desc: 'Honest stage-wise evaluation and personalized recovery milestones.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(12,26,43,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e25d1d] hover:bg-[#e25d1d] hover:shadow-[0_18px_38px_-14px_rgba(226,93,29,0.48)] sm:p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff2e8] text-[#e25d1d] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-[16px] font-bold leading-snug text-[#0c1a2b] transition-colors duration-300 group-hover:text-white sm:text-[16.5px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-600 transition-colors duration-300 group-hover:text-white/90">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Slim Inline Surgical Standards Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 rounded-xl border border-slate-200/80 bg-white px-5 py-3.5 text-[13px] font-medium text-slate-700">
            {[
              'Class 100 Modular OT',
              'SPACESUIT Surgical Protection',
              'Short-Incision, Stitchless Closure',
              'Dedicated Rehab Support',
            ].map((std) => (
              <span key={std} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#095875]" />
                <span>{std}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONDITIONS TREATED (interactive 3D zoomable body guide) */}
      <ConditionsTreatedSection />

      {/* 7. MINIMUM CUT TECHNIQUE (animated 4-stage joint sequence) */}
      <MinimumCutSection />

      {/* 8. MEDICAL GALLERY PREVIEW */}
      <section className="bg-white py-12 sm:py-16">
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
              className="btn-sheen btn-roll inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:border-teal-600 hover:text-teal-700"
            >
              <span className="btn-roll-window">
                <span className="btn-roll-track">
                  <span className="btn-roll-text">View Full Gallery</span>
                  <span className="btn-roll-text" aria-hidden="true">View Full Gallery</span>
                </span>
              </span>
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
