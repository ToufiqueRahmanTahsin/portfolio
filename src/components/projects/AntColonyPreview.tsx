import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

interface Ant {
  x: number;
  y: number;
  angle: number;
  role: 'scout' | 'forager';
  carrying: boolean;
}

interface FoodSource {
  x: number;
  y: number;
  amount: number;
}

interface Pheromone {
  x: number;
  y: number;
  life: number;
  kind: 'food' | 'explore';
}

export function AntColonyPreview() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(Boolean(prefersReducedMotion));
  const [stats, setStats] = useState({ ants: 36, delivered: 0, foodNodes: 3 });
  const simRef = useRef<{
    ants: Ant[];
    foods: FoodSource[];
    pheromones: Pheromone[];
    nest: { x: number; y: number };
    delivered: number;
    width: number;
    height: number;
    reset: () => void;
    addFood: (x: number, y: number) => void;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const createState = () => {
      const nest = { x: width * 0.22, y: height * 0.52 };
      const foods: FoodSource[] = [
        { x: width * 0.76, y: height * 0.28, amount: 45 },
        { x: width * 0.8, y: height * 0.72, amount: 45 },
        { x: width * 0.54, y: height * 0.18, amount: 30 },
      ];
      const ants: Ant[] = Array.from({ length: 36 }, (_, idx) => ({
        x: nest.x,
        y: nest.y,
        angle: (idx / 36) * Math.PI * 2,
        role: idx % 3 === 0 ? 'scout' : 'forager',
        carrying: false,
      }));
      return {
        nest,
        foods,
        ants,
        pheromones: [] as Pheromone[],
        delivered: 0,
      };
    };

    let state = createState();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 260);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state = createState();
      setStats({
        ants: state.ants.length,
        delivered: state.delivered,
        foodNodes: state.foods.length,
      });
    };

    const step = () => {
      const { nest, foods, ants, pheromones } = state;

      // Decay pheromones
      for (let i = pheromones.length - 1; i >= 0; i--) {
        pheromones[i].life -= 0.008;
        if (pheromones[i].life <= 0) {
          pheromones.splice(i, 1);
        }
      }

      for (const ant of ants) {
        if (ant.carrying) {
          const dx = nest.x - ant.x;
          const dy = nest.y - ant.y;
          const dist = Math.hypot(dx, dy);
          ant.angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.22;
          ant.x += Math.cos(ant.angle) * 1.9;
          ant.y += Math.sin(ant.angle) * 1.9;

          if (Math.random() < 0.35 && pheromones.length < 420) {
            pheromones.push({ x: ant.x, y: ant.y, life: 1, kind: 'food' });
          }

          if (dist < 14) {
            ant.carrying = false;
            ant.angle += Math.PI;
            state.delivered += 1;
          }
        } else {
          // Check nearby food
          let foundFood: FoodSource | null = null;
          let nearestFoodDist = Infinity;

          for (const food of foods) {
            if (food.amount <= 0) continue;
            const d = Math.hypot(food.x - ant.x, food.y - ant.y);
            if (d < 85 && d < nearestFoodDist) {
              nearestFoodDist = d;
              foundFood = food;
            }
          }

          if (foundFood) {
            ant.angle = Math.atan2(foundFood.y - ant.y, foundFood.x - ant.x);
            if (nearestFoodDist < 12) {
              foundFood.amount -= 1;
              ant.carrying = true;
              ant.angle += Math.PI;
            }
          } else {
            // Follow food pheromones occasionally for foragers
            if (ant.role === 'forager' && Math.random() < 0.25) {
              let bestP: Pheromone | null = null;
              let bestDist = 42;
              for (const p of pheromones) {
                if (p.kind !== 'food') continue;
                const d = Math.hypot(p.x - ant.x, p.y - ant.y);
                if (d < bestDist && d > 4) {
                  bestDist = d;
                  bestP = p;
                }
              }
              if (bestP) {
                ant.angle =
                  Math.atan2(bestP.y - ant.y, bestP.x - ant.x) +
                  (Math.random() - 0.5) * 0.35;
              }
            }
            const wander = ant.role === 'scout' ? 0.55 : 0.36;
            ant.angle += (Math.random() - 0.5) * wander;
          }

          const speed = ant.role === 'scout' ? 2.1 : 1.65;
          ant.x += Math.cos(ant.angle) * speed;
          ant.y += Math.sin(ant.angle) * speed;

          if (ant.role === 'scout' && Math.random() < 0.12 && pheromones.length < 420) {
            pheromones.push({ x: ant.x, y: ant.y, life: 0.7, kind: 'explore' });
          }

          // Bounce on edges
          if (ant.x < 12 || ant.x > width - 12) {
            ant.angle = Math.PI - ant.angle;
            ant.x = Math.max(12, Math.min(width - 12, ant.x));
          }
          if (ant.y < 12 || ant.y > height - 12) {
            ant.angle = -ant.angle;
            ant.y = Math.max(12, Math.min(height - 12, ant.y));
          }
        }
      }

      // Remove depleted food sources & replenish if all gone
      for (let i = foods.length - 1; i >= 0; i--) {
        if (foods[i].amount <= 0) {
          foods.splice(i, 1);
        }
      }
      if (foods.length === 0) {
        foods.push({
          x: width * (0.55 + Math.random() * 0.3),
          y: height * (0.2 + Math.random() * 0.6),
          amount: 40,
        });
      }
    };

    const draw = () => {
      ctx.fillStyle = '#090b10';
      ctx.fillRect(0, 0, width, height);

      // Subtle simulation grid
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw pheromones
      for (const p of state.pheromones) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.kind === 'food' ? 2.2 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle =
          p.kind === 'food'
            ? `rgba(245, 158, 11, ${(p.life * 0.38).toFixed(2)})`
            : `rgba(56, 189, 248, ${(p.life * 0.22).toFixed(2)})`;
        ctx.fill();
      }

      // Draw food sources
      for (const food of state.foods) {
        const radius = Math.max(6, Math.min(18, 5 + food.amount * 0.24));
        ctx.beginPath();
        ctx.arc(food.x, food.y, radius + 6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.1)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(food.x, food.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.85)';
        ctx.fill();
      }

      // Draw nest
      ctx.beginPath();
      ctx.arc(state.nest.x, state.nest.y, 24, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(state.nest.x, state.nest.y, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#0ea5e9';
      ctx.fill();
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw ants
      for (const ant of state.ants) {
        ctx.save();
        ctx.translate(ant.x, ant.y);
        ctx.rotate(ant.angle);

        ctx.beginPath();
        ctx.ellipse(0, 0, 3.6, 2, 0, 0, Math.PI * 2);
        if (ant.carrying) {
          ctx.fillStyle = '#fbbf24';
        } else if (ant.role === 'scout') {
          ctx.fillStyle = '#38bdf8';
        } else {
          ctx.fillStyle = '#e4e4e7';
        }
        ctx.fill();
        ctx.restore();
      }
    };

    let frameCounter = 0;
    const loop = () => {
      if (!paused) {
        step();
        frameCounter += 1;
        if (frameCounter % 12 === 0) {
          setStats({
            ants: state.ants.length,
            delivered: state.delivered,
            foodNodes: state.foods.length,
          });
        }
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };

    resize();
    simRef.current = {
      ...state,
      width,
      height,
      reset: () => {
        state = createState();
        setStats({
          ants: state.ants.length,
          delivered: 0,
          foodNodes: state.foods.length,
        });
        draw();
      },
      addFood: (x: number, y: number) => {
        state.foods.push({ x, y, amount: 40 });
        setStats((prev) => ({ ...prev, foodNodes: state.foods.length }));
        draw();
      },
    };

    draw();
    if (!paused) {
      rafId = requestAnimationFrame(loop);
    }

    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [paused]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !simRef.current) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    simRef.current.addFood(x, y);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#090b10]">
      {/* Simulation Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0e1116] px-4 py-3">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-sky-400" aria-hidden="true" />
            Scouts
          </span>
          <span className="inline-flex items-center gap-1.5 text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-zinc-200" aria-hidden="true" />
            Foragers
          </span>
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
            Food ({stats.foodNodes})
          </span>
          <span className="hidden sm:inline text-zinc-500">·</span>
          <span className="text-zinc-400">Delivered: {stats.delivered}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play ant colony simulation' : 'Pause ant colony simulation'}
            className="inline-flex min-h-[2.25rem] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-zinc-50"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Run</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => simRef.current?.reset()}
            aria-label="Reset ant colony simulation"
            className="inline-flex min-h-[2.25rem] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-white/30 hover:text-zinc-50"
          >
            <RotateCcw className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive Simulation Canvas */}
      <div className="relative h-72 sm:h-80 w-full">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          aria-label="Interactive Ant Colony Simulation preview. Click to drop a new food source."
          className="h-full w-full cursor-crosshair block"
        />
        <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#07080a]/85 px-3 py-1.5 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
          <span>Click anywhere inside canvas to place food</span>
        </div>
      </div>
    </div>
  );
}
