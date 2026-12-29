import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Pause,
  Play,
} from 'lucide-react';
import { IMAGES } from '../../data/doctorData';

const FRAME_W = 640;
const FRAME_H = 760;
const COLS = 5;
const FRAMES_PER_SHEET = 10;
const TOTAL_FRAMES = 40;

const STAGES = [
  { num: '01', label: 'Worn', caption: 'Damaged joint cartilage', frame: 0 },
  { num: '02', label: 'Prepared', caption: 'Bone surfaces shaped', frame: 16 },
  { num: '03', label: 'Implants', caption: 'Components aligned in 3D', frame: 27 },
  { num: '04', label: 'Assembled', caption: 'Joint glides smoothly', frame: 39 },
];

const ACCORDION_ITEMS = [
  {
    id: 'approach',
    num: '01',
    title: 'How the approach works',
    body: 'Dr. Singhal performs the Minimum Cut (MinCT) approach through a shorter skin incision and gently parts muscles around the joint rather than cutting across them whenever safely possible. The prosthetic implants remain the same proven types used in standard joint replacement.',
    points: [],
  },
  {
    id: 'advantages',
    num: '02',
    title: 'Potential advantages for suitable patients',
    body: 'Individual results vary, but when anatomy permits, a muscle-sparing approach may support:',
    points: [
      'A smaller surgical incision and shorter scar',
      'Reduced disruption to surrounding stabilizing muscles',
      'Less intra-operative blood loss',
      'An easier start to early guided movement',
    ],
  },
  {
    id: 'candidacy',
    num: '03',
    title: 'Suitability & surgical trade-offs',
    body: 'Accurate implant alignment always outweighs scar length. Following examination and imaging, suitability depends on:',
    points: [
      'Degree of joint deformity, bone quality, and any prior surgery',
      'Body habitus, skin condition, and overall medical health',
      'Willingness to adapt to a standard approach intra-operatively if safer',
    ],
  },
  {
    id: 'recovery',
    num: '04',
    title: 'What recovery requires',
    body: 'Even with a smaller incision, joint replacement recovery is an active partnership with your surgical and rehab team:',
    points: [
      'Follow the staged physiotherapy schedule after discharge',
      'Take prescribed medications accurately for comfort and clot prevention',
      'Report fever, wound drainage, calf pain, or breathlessness promptly',
    ],
  },
];

function stageIndexFromFrame(frame) {
  if (frame < 10) return 0;
  if (frame < 22) return 1;
  if (frame < 34) return 2;
  return 3;
}

export default function MinimumCutSection() {
  const [frame, setFrame] = useState(STAGES[2].frame);
  const [isPlaying, setIsPlaying] = useState(false);
  const [openId, setOpenId] = useState(ACCORDION_ITEMS[0].id);

  const canvasRef = useRef(null);
  const sheetsRef = useRef([]);
  const frameRef = useRef(STAGES[2].frame);
  const animRafRef = useRef(null);

  const drawFrame = (frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIndex)));
    const sheetIdx = Math.floor(clamped / FRAMES_PER_SHEET);
    const localIdx = clamped % FRAMES_PER_SHEET;
    const img = sheetsRef.current[sheetIdx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const col = localIdx % COLS;
    const row = Math.floor(localIdx / COLS);

    ctx.clearRect(0, 0, FRAME_W, FRAME_H);
    ctx.drawImage(
      img,
      col * FRAME_W,
      row * FRAME_H,
      FRAME_W,
      FRAME_H,
      0,
      0,
      FRAME_W,
      FRAME_H,
    );
  };

  // Preload all 4 transparent sprite sheets
  useEffect(() => {
    let active = true;
    sheetsRef.current = IMAGES.mctSprites.map((src, idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.onload = () => {
        if (!active) return;
        const initialSheet = Math.floor(frameRef.current / FRAMES_PER_SHEET);
        if (idx === initialSheet) {
          drawFrame(frameRef.current);
        }
      };
      return img;
    });

    return () => {
      active = false;
      if (animRafRef.current) cancelAnimationFrame(animRafRef.current);
    };
  }, []);

  // Auto-play playback loop across frames 0 -> 39
  useEffect(() => {
    if (!isPlaying) return undefined;
    let lastTs = performance.now();
    let rafId = null;

    const tick = (now) => {
      const dt = now - lastTs;
      if (dt >= 55) {
        lastTs = now;
        const next = frameRef.current >= TOTAL_FRAMES - 1 ? 0 : Math.round(frameRef.current) + 1;
        frameRef.current = next;
        setFrame(next);
        drawFrame(next);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  const scrubTo = (rawValue) => {
    setIsPlaying(false);
    if (animRafRef.current) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
    const next = Math.max(0, Math.min(TOTAL_FRAMES - 1, Number(rawValue)));
    frameRef.current = next;
    setFrame(next);
    drawFrame(next);
  };

  const jumpToStage = (targetFrame) => {
    setIsPlaying(false);
    if (animRafRef.current) cancelAnimationFrame(animRafRef.current);

    const startFrame = frameRef.current;
    if (Math.round(startFrame) === targetFrame) {
      drawFrame(targetFrame);
      return;
    }

    const distance = Math.abs(targetFrame - startFrame);
    const durationMs = Math.min(900, Math.max(360, distance * 28));
    const startTime = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const next = startFrame + (targetFrame - startFrame) * eased;
      frameRef.current = next;
      setFrame(Math.round(next));
      drawFrame(next);

      if (t < 1) {
        animRafRef.current = requestAnimationFrame(step);
      } else {
        frameRef.current = targetFrame;
        setFrame(targetFrame);
        drawFrame(targetFrame);
        animRafRef.current = null;
      }
    };

    animRafRef.current = requestAnimationFrame(step);
  };

  const togglePlay = () => {
    if (animRafRef.current) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
    if (!isPlaying && frameRef.current >= TOTAL_FRAMES - 1) {
      frameRef.current = 0;
      setFrame(0);
      drawFrame(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const activeStageIdx = stageIndexFromFrame(frame);
  const activeStage = STAGES[activeStageIdx];
  const progressPct = (frame / (TOTAL_FRAMES - 1)) * 100;

  return (
    <section
      id="minimum-cut-technique"
      className="bg-[#f8fafc] py-16 sm:py-20 lg:py-24"
      aria-label="Minimum Cut Technique"
    >
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#095875]">
              Signature Approach &bull; MinCT
            </p>
            <h2 className="mt-2 font-heading text-[30px] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0c1a2b] sm:text-[38px] lg:text-[42px]">
              Inside the Minimum Cut Technique
            </h2>
          </div>

          <Link
            to="/treatments/minimum-cut-technique"
            className="group inline-flex items-center gap-1.5 text-[14px] font-bold text-[#095875] transition-colors hover:text-[#074760]"
          >
            <span>Read Full Guide</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Reversed Asymmetric Layout: Accordion Left | Interactive 3D Timeline Right */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Crisp Numbered Editorial Accordion */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? 'border-[#095875]/35 shadow-[0_14px_32px_-20px_rgba(9,88,117,0.22)]'
                      : 'border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-heading text-[12px] font-extrabold transition-colors ${
                          isOpen
                            ? 'bg-[#095875] text-white'
                            : 'bg-[#e6f2f6] text-[#095875]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="font-heading text-[16px] font-bold leading-snug text-[#0c1a2b] sm:text-[17.5px]">
                        {item.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 shrink-0 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#095875]' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-slate-100 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                        <p className="text-[14.5px] leading-[1.7] text-slate-600 sm:text-[15px]">
                          {item.body}
                        </p>
                        {item.points.length > 0 && (
                          <ul className="mt-3.5 space-y-2">
                            {item.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-[14px] leading-relaxed text-slate-700"
                              >
                                <Check className="mt-1 h-4 w-4 shrink-0 text-[#095875]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Calm Action Footer */}
            <div className="mt-3 flex flex-wrap items-center gap-4 px-1">
              <Link
                to="/book-appointment"
                className="btn-sheen btn-roll inline-flex items-center gap-2 rounded-full bg-[#095875] px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_12px_26px_-10px_rgba(9,88,117,0.5)] transition hover:bg-[#074760]"
              >
                <Calendar className="h-4 w-4" />
                <span className="btn-roll-window">
                  <span className="btn-roll-track">
                    <span className="btn-roll-text">Discuss With Dr. Singhal</span>
                    <span className="btn-roll-text" aria-hidden="true">Discuss With Dr. Singhal</span>
                  </span>
                </span>
              </Link>
              <span className="text-[12.5px] text-slate-500">
                Suitability &amp; recovery vary per patient.
              </span>
            </div>
          </div>

          {/* RIGHT: Interactive 3D Knee Resurfacing Timeline Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] border border-[#095875]/15 bg-gradient-to-b from-[#0f485e] via-[#0a3546] to-[#06222e] p-5 shadow-[0_26px_58px_-26px_rgba(6,34,46,0.5)] sm:p-6">
              {/* Top Viewer HUD */}
              <div className="relative z-20 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5ce6e1]" />
                  <span className="font-heading text-[11.5px] font-bold uppercase tracking-[0.06em] text-white">
                    Step {activeStage.num} / 04 &bull; {activeStage.label}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause animation' : 'Play 3D sequence'}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3.5 py-1.5 font-heading text-[12px] font-bold text-white backdrop-blur-md transition hover:bg-white/22"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              </div>

              {/* 3D Canvas Stage */}
              <div className="relative my-2 flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(76,224,220,0.34),transparent_68%)] blur-xl"
                />
                <canvas
                  ref={canvasRef}
                  width={FRAME_W}
                  height={FRAME_H}
                  aria-label={`Knee replacement 3D sequence: ${activeStage.caption}`}
                  className="relative z-10 aspect-[640/760] w-full max-w-[300px] [mask-image:linear-gradient(transparent_2%,#000_12%,#000_90%,transparent)] [-webkit-mask-image:linear-gradient(transparent_2%,#000_12%,#000_90%,transparent)] sm:max-w-[325px]"
                />
              </div>

              {/* Continuous Timeline Scrubber + 4 Milestone Markers */}
              <div className="relative z-20 rounded-2xl border border-white/12 bg-black/25 p-4 backdrop-blur-md">
                <div className="mb-2.5 flex items-center justify-between text-[12.5px]">
                  <span className="font-semibold text-white">
                    {activeStage.caption}
                  </span>
                  <span className="tabular-nums text-[#9beae7]/90">
                    Drag to scrub 3D
                  </span>
                </div>

                {/* Styled Progress Range Input */}
                <div className="relative flex h-6 items-center">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2bc2bc] to-[#7cf0ec]"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={TOTAL_FRAMES - 1}
                    step="1"
                    value={Math.round(frame)}
                    onChange={(e) => scrubTo(e.target.value)}
                    aria-label="Scrub through knee replacement stages"
                    className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#072633] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(92,230,225,0.85)] [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[#072633] [&::-moz-range-thumb]:bg-white"
                  />
                </div>

                {/* 4 Clickable Stage Jumps */}
                <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                  {STAGES.map((stage, idx) => {
                    const isActive = idx === activeStageIdx;
                    return (
                      <button
                        key={stage.num}
                        type="button"
                        onClick={() => jumpToStage(stage.frame)}
                        className={`cursor-pointer rounded-lg px-1 py-1.5 text-center font-heading text-[11px] font-bold transition sm:text-[12px] ${
                          isActive
                            ? 'bg-white/18 text-[#7cf0ec]'
                            : 'text-slate-300/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="mr-1 opacity-65">{stage.num}</span>
                        <span>{stage.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
