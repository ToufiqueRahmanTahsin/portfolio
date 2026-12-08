import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, SkipForward } from 'lucide-react';

type LightState = 'RED' | 'GREEN' | 'AMBER';

const DURATIONS: Record<LightState, number> = {
  RED: 4,
  GREEN: 4,
  AMBER: 2,
};

const NEXT_STATE: Record<LightState, LightState> = {
  RED: 'GREEN',
  GREEN: 'AMBER',
  AMBER: 'RED',
};

export function TrafficLightPreview() {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState<LightState>('RED');
  const [secondsLeft, setSecondsLeft] = useState<number>(DURATIONS.RED);
  const [paused, setPaused] = useState<boolean>(Boolean(prefersReducedMotion));

  const stepNext = () => {
    setState((prev) => {
      const next = NEXT_STATE[prev];
      setSecondsLeft(DURATIONS[next]);
      return next;
    });
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setState((curr) => {
            const next = NEXT_STATE[curr];
            setSecondsLeft(DURATIONS[next]);
            return next;
          });
          return 1;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#090b10]">
      {/* Processing Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0e1116] px-4 py-2.5">
        <span className="font-mono text-xs text-zinc-300">
          traffic_light.pde — State Loop
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume traffic light cycle' : 'Pause traffic light cycle'}
            className="inline-flex min-h-[2rem] items-center gap-1 rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:border-sky-400/50"
          >
            {paused ? (
              <>
                <Play className="h-3 w-3 text-sky-400" aria-hidden="true" />
                <span>Run</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={stepNext}
            aria-label="Advance to next signal state"
            className="inline-flex min-h-[2rem] items-center gap-1 rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:border-white/30"
          >
            <SkipForward className="h-3 w-3 text-zinc-300" aria-hidden="true" />
            <span>Step</span>
          </button>
        </div>
      </div>

      {/* Signal Housing + Conditional Logic Readout */}
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-6 p-5 sm:p-6">
        <div className="sm:col-span-5 flex justify-center">
          <div
            role="img"
            aria-label={`Traffic light currently ${state}, ${secondsLeft} seconds remaining`}
            className="flex flex-col items-center gap-3 rounded-2xl border border-zinc-700/80 bg-[#12151c] p-4 shadow-inner"
          >
            <span
              className={`h-11 w-11 rounded-full border transition-all duration-300 ${
                state === 'RED'
                  ? 'border-rose-300/80 bg-rose-500 shadow-[0_0_24px_rgba(244,63,94,0.65)]'
                  : 'border-white/10 bg-rose-950/35'
              }`}
            />
            <span
              className={`h-11 w-11 rounded-full border transition-all duration-300 ${
                state === 'AMBER'
                  ? 'border-amber-200/80 bg-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.65)]'
                  : 'border-white/10 bg-amber-950/30'
              }`}
            />
            <span
              className={`h-11 w-11 rounded-full border transition-all duration-300 ${
                state === 'GREEN'
                  ? 'border-emerald-200/80 bg-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.65)]'
                  : 'border-white/10 bg-emerald-950/30'
              }`}
            />
          </div>
        </div>

        <div className="sm:col-span-7 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="text-zinc-400">activeState</span>
            <span
              className={`font-semibold ${
                state === 'RED'
                  ? 'text-rose-400'
                  : state === 'AMBER'
                    ? 'text-amber-300'
                    : 'text-emerald-400'
              }`}
            >
              {state} ({secondsLeft}s)
            </span>
          </div>

          <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#07080a] p-3 text-[11px] leading-relaxed">
            <div className={state === 'RED' ? 'text-rose-300' : 'text-zinc-500'}>
              if (state == RED) &#123; stopTraffic(); &#125;
            </div>
            <div className={state === 'GREEN' ? 'text-emerald-300' : 'text-zinc-500'}>
              else if (state == GREEN) &#123; allowFlow(); &#125;
            </div>
            <div className={state === 'AMBER' ? 'text-amber-300' : 'text-zinc-500'}>
              else if (state == AMBER) &#123; prepareStop(); &#125;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
