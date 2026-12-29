import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { IMAGES } from '../../data/doctorData';

const MIN_ZOOM = 0.85;
const MAX_ZOOM = 2.4;
const ZOOM_STEP = 0.35;

const REGIONS = [
  {
    id: 'knee',
    tab: 'Knee',
    title: 'Knee Pain & Arthritis',
    badge: 'Knee Joint',
    x: '59%',
    y: '65.3%',
    labelSide: 'right',
    description:
      'Evaluation and treatment for knee wear, stiffness, swelling, bowing, and sports twisting injuries.',
    conditions: ['Knee Pain', 'Osteoarthritis', 'Ligament & Meniscus Tears'],
    treatments: [
      { label: 'Knee Replacement', to: '/treatments/knee-replacement' },
      { label: 'Minimum Cut Technique', to: '/treatments/minimum-cut-technique' },
      { label: 'Arthroscopy', to: '/treatments/arthroscopy' },
    ],
  },
  {
    id: 'hip',
    tab: 'Hip',
    title: 'Hip & Groin Pain',
    badge: 'Hip Joint',
    x: '62.8%',
    y: '41.8%',
    labelSide: 'right',
    description:
      'Care for deep groin or thigh soreness, stiffness while putting on shoes, avascular necrosis (AVN), and arthritis.',
    conditions: ['Hip Arthritis', 'AVN', 'Limping & Stiffness'],
    treatments: [
      { label: 'Hip Replacement', to: '/treatments/hip-replacement' },
      {
        label: 'Osteoarthritis Management',
        to: '/treatments/osteoarthritis-management',
      },
      { label: 'Revision Joint Surgery', to: '/treatments/revision-joint-surgery' },
    ],
  },
  {
    id: 'spine',
    tab: 'Spine',
    title: 'Spine & Mobility Care',
    badge: 'Lumbar Spine',
    x: '50%',
    y: '27%',
    labelSide: 'right',
    description:
      'Thoughtful evaluation distinguishing nerve-related back pain from overlapping hip or knee arthritis affecting walking.',
    conditions: ['Back Pain', 'Nerve Compression', 'Mobility Issues'],
    treatments: [
      { label: 'Spine Surgery', to: '/treatments/spine-surgery' },
      { label: 'Joint Replacement', to: '/treatments/joint-replacement' },
    ],
  },
  {
    id: 'shoulder',
    tab: 'Shoulder',
    title: 'Joint Stiffness & Upper Limb',
    badge: 'Shoulder Joint',
    x: '33%',
    y: '11.8%',
    labelSide: 'left',
    description:
      'Conservative and minimally invasive options for tight, painful joints that limit lifting, reaching, or daily comfort.',
    conditions: ['Joint Stiffness', 'Sports Strain', 'Overuse Pain'],
    treatments: [
      { label: 'Arthroscopy', to: '/treatments/arthroscopy' },
      {
        label: 'Osteoarthritis Management',
        to: '/treatments/osteoarthritis-management',
      },
    ],
  },
  {
    id: 'leg',
    tab: 'Lower Leg',
    title: 'Fractures & Trauma Care',
    badge: 'Lower Limb',
    x: '41.4%',
    y: '83%',
    labelSide: 'left',
    description:
      'Prompt assessment and stable fixation for broken bones and acute limb injuries to support clean, aligned healing.',
    conditions: ['Bone Fractures', 'Falls & Trauma', 'Joint Injuries'],
    treatments: [{ label: 'Trauma Surgery', to: '/treatments/trauma-surgery' }],
  },
];

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export default function ConditionsTreatedSection() {
  const [activeId, setActiveId] = useState('knee');
  const [tilt, setTilt] = useState({ rx: 0, ry: -6 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef(null);
  const dragStartRef = useRef(null);

  const active = REGIONS.find((r) => r.id === activeId) || REGIONS[0];

  const adjustZoom = (delta) => {
    setZoom((prev) => {
      const next = Number(clamp(prev + delta, MIN_ZOOM, MAX_ZOOM).toFixed(2));
      if (next <= 1.02) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setTilt({ rx: 0, ry: -6 });
  };

  const selectRegion = (id) => {
    setActiveId(id);
    setPan({ x: 0, y: 0 });
  };

  // Pinch / Ctrl+Scroll zoom without hijacking normal page scrolling
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      adjustZoom(e.deltaY < 0 ? 0.2 : -0.2);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const handlePointerDown = (e) => {
    if (zoom <= 1.02) return;
    if (e.target.closest('button')) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
  };

  const handlePointerMove = (e) => {
    if (dragging && dragStartRef.current) {
      const limit = (zoom - 1) * 165;
      const nx = dragStartRef.current.originX + (e.clientX - dragStartRef.current.clientX);
      const ny = dragStartRef.current.originY + (e.clientY - dragStartRef.current.clientY);
      setPan({
        x: clamp(nx, -limit, limit),
        y: clamp(ny, -limit, limit),
      });
      return;
    }

    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const tiltFactor = zoom > 1.2 ? 0.45 : 1;
    setTilt({
      rx: Number((-py * 12 * tiltFactor).toFixed(2)),
      ry: Number((px * 20 * tiltFactor).toFixed(2)),
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  const handlePointerLeave = () => {
    handlePointerUp();
    setTilt({ rx: 0, ry: -6 });
  };

  const handleDoubleClick = (e) => {
    if (e.target.closest('button')) return;
    if (zoom > 1.15) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else {
      setZoom(1.75);
      setPan({ x: 0, y: 0 });
    }
  };

  const isModified = zoom !== 1 || pan.x !== 0 || pan.y !== 0;
  const labelCounterScale = clamp(1 / Math.pow(zoom, 0.7), 0.52, 1.05);

  return (
    <section
      id="conditions-treated"
      className="bg-white py-14 sm:py-20"
      aria-label="Conditions Treated"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#095875]">
              3D Body Guide
            </p>
            <h2 className="mt-2 font-heading text-[30px] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0c1a2b] sm:text-[38px] lg:text-[42px]">
              Where Does It Hurt?
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-slate-600">
            Pick a body area—or tap a glowing joint dot—to explore common
            conditions, zoom in for detail, and view matching treatments.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Interactive 3D Zoomable Holographic Skeleton Stage */}
          <div className="lg:col-span-5">
            <div
              ref={stageRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerLeave}
              onDoubleClick={handleDoubleClick}
              className={`relative flex min-h-[480px] select-none flex-col items-center justify-center overflow-hidden rounded-[30px] border border-[#095875]/15 bg-gradient-to-b from-[#0b4a62] via-[#083447] to-[#051d28] px-4 pb-16 pt-8 shadow-[0_30px_64px_-24px_rgba(5,29,40,0.52)] sm:min-h-[545px] ${
                zoom > 1.02
                  ? dragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-default'
              }`}
              style={{ perspective: '1100px', touchAction: zoom > 1.02 ? 'none' : 'pan-y' }}
            >
              {/* Soft Depth Ambient Backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,198,0.34),transparent_65%)]"
              />

              {/* Zoomable + Pannable Camera Layer anchored to Active Joint */}
              <div
                className={
                  dragging
                    ? 'relative flex flex-col items-center'
                    : 'relative flex flex-col items-center transition-transform duration-500 ease-out'
                }
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transformOrigin: `${active.x} ${active.y}`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Subtle 3D Tilt Wrapper */}
                <div
                  className="relative flex flex-col items-center transition-transform duration-300 ease-out"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* 3D Skeleton Body */}
                  <div
                    className="animate-holo-float relative aspect-[640/1010] w-[235px] sm:w-[270px]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <img
                      src={IMAGES.bodyMap}
                      alt="3D interactive skeleton highlighting orthopaedic regions"
                      width="640"
                      height="1010"
                      draggable="false"
                      loading="lazy"
                      className="h-full w-full select-none object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(transparent_1%,#000_11%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(transparent_1%,#000_11%,#000_92%,transparent)]"
                    />

                    {/* Clickable Joint Pins */}
                    {REGIONS.map((region) => {
                      const isSelected = region.id === active.id;
                      return (
                        <button
                          key={region.id}
                          type="button"
                          aria-label={`Select ${region.tab}`}
                          onClick={() => selectRegion(region.id)}
                          style={{
                            left: region.x,
                            top: region.y,
                            transform: `translate(-50%, -50%) translateZ(42px) scale(${labelCounterScale})`,
                          }}
                          className={`absolute z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ${
                            isSelected
                              ? 'pointer-events-none opacity-0'
                              : 'border border-white/65 bg-[#095875]/65 shadow-[0_0_12px_rgba(76,224,220,0.4)] hover:bg-[#4ce0dc]'
                          }`}
                        >
                          <span className="h-2.5 w-2.5 rounded-full bg-white" />
                        </button>
                      );
                    })}

                    {/* Active 3D Floating Target Ring + Callout Tag */}
                    <div
                      aria-hidden="true"
                      style={{
                        left: active.x,
                        top: active.y,
                        transform: `translate(-50%, -50%) translateZ(60px) scale(${labelCounterScale})`,
                      }}
                      className="pointer-events-none absolute z-30 transition-[left,top,transform] duration-500 ease-out"
                    >
                      <div className="relative grid h-14 w-14 place-items-center">
                        <span className="absolute inset-0 animate-ping rounded-full border-2 border-[#67f0ea] opacity-70 [animation-duration:2s]" />
                        <span className="absolute inset-1 rounded-full border-2 border-[#99f6f2] shadow-[0_0_28px_rgba(103,240,234,0.85)]" />
                        <span className="relative h-4 w-4 rounded-full bg-white ring-[4px] ring-[#0a7a8f]" />
                      </div>

                      {/* Floating 3D Region Label Pill */}
                      <span
                        className={`absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-white/30 bg-[#052330]/90 px-3 py-1 text-[11px] font-bold tracking-wide text-[#a8f5f1] shadow-[0_8px_22px_rgba(0,0,0,0.45)] backdrop-blur-md sm:inline-flex sm:items-center sm:gap-1.5 ${
                          active.labelSide === 'left'
                            ? 'right-[calc(100%+8px)]'
                            : 'left-[calc(100%+8px)]'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ce0dc]" />
                        {active.tab}
                      </span>
                    </div>
                  </div>

                  {/* 3D Holographic Rotating Pedestal Base */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative -mt-8 h-14 w-[260px] sm:w-[300px]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="animate-holo-spin absolute left-1/2 top-1/2 h-[220px] w-[220px] rounded-full border border-dashed border-[#67f0ea]/55 sm:h-[245px] sm:w-[245px]" />
                    <div
                      className="absolute left-1/2 top-1/2 h-[170px] w-[170px] rounded-full border border-[#67f0ea]/70 bg-[radial-gradient(circle,rgba(76,224,220,0.42),transparent_68%)] sm:h-[190px] sm:w-[190px]"
                      style={{ transform: 'translate(-50%, -50%) rotateX(74deg)' }}
                    />
                  </div>
                </div>
              </div>

              {/* Floating Frosted Zoom Control Bar */}
              <div className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-[#051d28]/80 px-2 py-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.4)] backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => adjustZoom(-ZOOM_STEP)}
                  disabled={zoom <= MIN_ZOOM + 0.01}
                  aria-label="Zoom out skeleton"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={resetView}
                  title="Reset zoom"
                  className="min-w-[52px] cursor-pointer rounded-full px-2 py-1 text-center font-heading text-[12px] font-bold tabular-nums text-[#a8f5f1] transition hover:bg-white/10"
                >
                  {Math.round(zoom * 100)}%
                </button>

                <button
                  type="button"
                  onClick={() => adjustZoom(ZOOM_STEP)}
                  disabled={zoom >= MAX_ZOOM - 0.01}
                  aria-label="Zoom in skeleton"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Plus className="h-4 w-4" />
                </button>

                <span className="mx-0.5 h-4 w-px bg-white/20" />

                <button
                  type="button"
                  onClick={resetView}
                  disabled={!isModified}
                  aria-label="Reset view"
                  title="Reset view"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Top Helper Hint */}
              <p className="pointer-events-none absolute right-4 top-4 z-30 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10.5px] font-medium text-[#b5e4ea]/90 backdrop-blur-sm">
                {zoom > 1.02 ? 'Drag to pan • Double-click reset' : 'Double-click to zoom'}
              </p>
            </div>
          </div>

          {/* RIGHT: 5 Clear Tabs + Single Focused Info Card */}
          <div className="flex flex-col lg:col-span-7">
            {/* Simple 1-Row Region Tabs */}
            <div
              role="tablist"
              aria-label="Choose a body region"
              className="flex flex-wrap gap-2.5"
            >
              {REGIONS.map((region) => {
                const isActive = region.id === active.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectRegion(region.id)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 font-heading text-[13.5px] font-bold transition-all duration-200 sm:text-[14px] ${
                      isActive
                        ? 'bg-[#095875] text-white shadow-[0_10px_22px_-8px_rgba(9,88,117,0.55)]'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-[#095875]/45 hover:text-[#095875]'
                    }`}
                  >
                    {region.tab}
                  </button>
                );
              })}
            </div>

            {/* Clean Single Focused Card (locked height prevents layout jump between tabs) */}
            <div
              aria-live="polite"
              className="mt-6 flex min-h-[476px] flex-col justify-between rounded-[24px] border border-slate-200/85 bg-[#f8fafc] p-6 shadow-[0_16px_38px_-24px_rgba(9,88,117,0.18)] sm:p-8"
            >
              <div>
                <span className="inline-flex items-center rounded-full bg-[#e6f2f6] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#095875]">
                  {active.badge}
                </span>

                <h3 className="mt-3.5 font-heading text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-[#0c1a2b] sm:text-[32px]">
                  {active.title}
                </h3>

                <p className="mt-3 min-h-[52px] max-w-xl text-[15px] leading-[1.68] text-slate-600 sm:text-[15.5px]">
                  {active.description}
                </p>

                {/* Common Conditions Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {active.conditions.map((cond) => (
                    <span
                      key={cond}
                      className="rounded-full border border-slate-200/90 bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-slate-700"
                    >
                      {cond}
                    </span>
                  ))}
                </div>

                {/* Related Treatments */}
                <div className="mt-6 border-t border-slate-200/80 pt-5">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
                    Recommended Options
                  </p>
                  <div className="grid content-start gap-2.5 sm:min-h-[112px] sm:grid-cols-2">
                    {active.treatments.map((treatment) => (
                      <Link
                        key={treatment.to}
                        to={treatment.to}
                        className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-[14px] font-bold text-[#0c1a2b] transition-all hover:border-[#095875]/45 hover:text-[#095875]"
                      >
                        <span>{treatment.label}</span>
                        <ArrowRight className="h-4 w-4 text-[#095875] transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
                <Link
                  to="/book-appointment"
                  className="btn-sheen btn-roll inline-flex items-center gap-2 rounded-full bg-[#095875] px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.05em] text-white transition hover:bg-[#074760]"
                >
                  <Calendar className="h-4 w-4" />
                  <span className="btn-roll-window">
                    <span className="btn-roll-track">
                      <span className="btn-roll-text">Book Consultation</span>
                      <span className="btn-roll-text" aria-hidden="true">Book Consultation</span>
                    </span>
                  </span>
                </Link>
                <span className="text-[12px] text-slate-500">
                  Guide only &mdash; consult in person for diagnosis.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
