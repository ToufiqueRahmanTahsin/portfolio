import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  FileDown,
  Github,
  Linkedin,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface LatticeNode {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  highlight: boolean;
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const prefersReducedMotion = useReducedMotion();
  const [motionPaused, setMotionPaused] = useState(false);

  const isAnimating = !prefersReducedMotion && !motionPaused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let nodes: LatticeNode[] = [];

    const buildNodes = () => {
      const cols = Math.max(6, Math.min(14, Math.floor(width / 115)));
      const rows = Math.max(5, Math.min(9, Math.floor(height / 115)));
      const cellW = width / cols;
      const cellH = height / rows;
      const built: LatticeNode[] = [];

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const jitterX = (Math.sin(r * 1.9 + c * 3.1) * 0.28) * cellW;
          const jitterY = (Math.cos(c * 2.3 + r * 1.7) * 0.28) * cellH;
          const x = c * cellW + jitterX;
          const y = r * cellH + jitterY;
          built.push({
            x,
            y,
            baseX: x,
            baseY: y,
            vx: Math.cos(r + c) * 0.14,
            vy: Math.sin(r * 2 + c) * 0.14,
            radius: (r + c) % 7 === 0 ? 2.4 : 1.5,
            highlight: (r + c) % 9 === 0,
          });
        }
      }
      nodes = built;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerRef.current;
      const maxLinkDist = 165;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (isAnimating) {
          const driftX = Math.sin(time * 0.0007 + n.baseY * 0.01) * 8;
          const driftY = Math.cos(time * 0.0006 + n.baseX * 0.01) * 8;
          let targetX = n.baseX + driftX;
          let targetY = n.baseY + driftY;

          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              const force = (1 - dist / 170) * 24;
              targetX += (dx / dist) * force;
              targetY += (dy / dist) * force;
            }
          }

          n.x += (targetX - n.x) * 0.08;
          n.y += (targetY - n.y) * 0.08;
        }
      }

      // Draw edges
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            let alpha = (1 - dist / maxLinkDist) * 0.14;
            let stroke = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;

            if (pointer.active) {
              const mx = (a.x + b.x) * 0.5;
              const my = (a.y + b.y) * 0.5;
              const pDist = Math.hypot(mx - pointer.x, my - pointer.y);
              if (pDist < 190) {
                const boost = (1 - pDist / 190) * 0.34;
                alpha += boost;
                stroke = `rgba(56, 189, 248, ${Math.min(0.5, alpha).toFixed(3)})`;
              }
            }

            ctx.strokeStyle = stroke;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let nearPointer = false;
        if (pointer.active) {
          nearPointer = Math.hypot(n.x - pointer.x, n.y - pointer.y) < 160;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearPointer ? n.radius + 1.1 : n.radius, 0, Math.PI * 2);
        if (nearPointer) {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
        } else if (n.highlight) {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.32)';
        }
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      drawFrame(time);
      if (isAnimating) {
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    if (isAnimating) {
      rafId = requestAnimationFrame(tick);
    } else {
      drawFrame(0);
    }

    const onResize = () => {
      resize();
      if (!isAnimating) drawFrame(0);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [isAnimating]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      id="home"
      tabIndex={-1}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100dvh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden border-b border-white/10"
    >
      {/* Interactive Spatial Graph Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Radial Vignette for Editorial Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_25%_35%,rgba(56,189,248,0.08),transparent_70%),radial-gradient(circle_at_80%_75%,rgba(245,158,11,0.05),transparent_55%),linear-gradient(to_bottom,rgba(7,8,10,0.3),rgba(7,8,10,0.92))]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Primary Identity Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0e1116]/90 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span
                className="h-2 w-2 rounded-full bg-sky-400"
                aria-hidden="true"
              />
              <span className="font-mono text-xs tracking-wide text-zinc-300">
                Macquarie University · Software Technology
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-hero-display mt-6 font-bold text-zinc-50"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-mono text-sm sm:text-base text-sky-300 tracking-tight"
            >
              {PROFILE.title}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-200 leading-relaxed"
            >
              {PROFILE.heroIntro}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed"
            >
              {PROFILE.heroFocus}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[3rem] items-center gap-2 rounded-xl bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition-all hover:bg-sky-300"
              >
                <span>View My Projects</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.cvPath}
                download="Toufique_Rahman_Tahsin_CV.pdf"
                className="inline-flex min-h-[3rem] items-center gap-2 rounded-xl border border-white/15 bg-[#0e1116]/90 px-5 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors hover:border-sky-400/50 hover:bg-white/10"
              >
                <FileDown className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-zinc-50"
              >
                <Github className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-zinc-50"
              >
                <Linkedin className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span className="hidden sm:inline text-zinc-700" aria-hidden="true">
                |
              </span>
              <span className="font-mono text-xs text-zinc-400">
                {PROFILE.location}
              </span>
            </motion.div>
          </div>

          {/* Right Engineering Spec Panel */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Academic and engineering summary"
            className="lg:col-span-5"
          >
            <div className="surface-panel relative rounded-2xl border border-white/12 bg-[#0e1116]/85 p-6 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-zinc-300">
                    engineer.profile
                  </span>
                </div>
                <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
                  WAM {PROFILE.education.wam}
                </span>
              </div>

              <dl className="mt-5 space-y-4 font-mono text-xs sm:text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3">
                  <dt className="text-zinc-500">university</dt>
                  <dd className="text-right text-zinc-100">
                    {PROFILE.education.institution}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3">
                  <dt className="text-zinc-500">degree</dt>
                  <dd className="text-right text-zinc-100">
                    B.IT · Software Technology
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3">
                  <dt className="text-zinc-500">graduation</dt>
                  <dd className="text-right text-zinc-100">
                    {PROFILE.education.graduation}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3">
                  <dt className="text-zinc-500">standing</dt>
                  <dd className="text-right text-amber-300">
                    {PROFILE.education.standing}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500 mb-2">core_stack</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {['Java', 'C', 'C++', 'Unity', 'Processing', 'Git', 'HTML/CSS'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-200"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-[11px] text-zinc-400">
                  Interactive spatial lattice
                </span>
                {!prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={() => setMotionPaused((prev) => !prev)}
                    aria-label={
                      motionPaused
                        ? 'Resume background lattice animation'
                        : 'Pause background lattice animation'
                    }
                    className="inline-flex min-h-[2.25rem] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-100"
                  >
                    {motionPaused ? (
                      <>
                        <Play className="h-3 w-3 text-sky-400" aria-hidden="true" />
                        <span>Resume</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
