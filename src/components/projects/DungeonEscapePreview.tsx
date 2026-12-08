import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  DoorOpen,
  Ghost,
  KeyRound,
  RotateCcw,
} from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_W = 9;
const GRID_H = 6;

const WALLS = new Set([
  '2,1',
  '2,2',
  '2,4',
  '4,2',
  '4,3',
  '6,1',
  '6,3',
  '6,4',
]);

const INITIAL_KEYS: Point[] = [
  { x: 1, y: 4 },
  { x: 5, y: 1 },
  { x: 7, y: 4 },
];

const EXIT_POS: Point = { x: 8, y: 0 };

export function DungeonEscapePreview() {
  const [player, setPlayer] = useState<Point>({ x: 0, y: 5 });
  const [ghost, setGhost] = useState<Point>({ x: 5, y: 3 });
  const [ghostDir, setGhostDir] = useState<1 | -1>(1);
  const [collectedKeys, setCollectedKeys] = useState<number[]>([]);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const keysLeft = INITIAL_KEYS.length - collectedKeys.length;
  const doorUnlocked = keysLeft === 0;

  const resetGame = useCallback(() => {
    setPlayer({ x: 0, y: 5 });
    setGhost({ x: 5, y: 3 });
    setGhostDir(1);
    setCollectedKeys([]);
    setStatus('playing');
  }, []);

  const movePlayer = useCallback(
    (dx: number, dy: number) => {
      if (status !== 'playing') return;

      const nx = player.x + dx;
      const ny = player.y + dy;

      if (nx < 0 || nx >= GRID_W || ny < 0 || ny >= GRID_H) return;
      if (WALLS.has(`${nx},${ny}`)) return;

      // Advance ghost patrol along row 3/2 or towards player column safely
      let nextGhostX = ghost.x;
      let nextGhostY = ghost.y;
      let nextDir = ghostDir;

      const candidateY = ghost.y + ghostDir;
      if (
        candidateY < 0 ||
        candidateY >= GRID_H ||
        WALLS.has(`${ghost.x},${candidateY}`)
      ) {
        nextDir = ghostDir === 1 ? -1 : 1;
        const revY = ghost.y + nextDir;
        if (
          revY >= 0 &&
          revY < GRID_H &&
          !WALLS.has(`${ghost.x},${revY}`)
        ) {
          nextGhostY = revY;
        }
      } else {
        nextGhostY = candidateY;
      }

      // Check collision with ghost
      if (
        (nx === nextGhostX && ny === nextGhostY) ||
        (nx === ghost.x && ny === ghost.y && player.x === nextGhostX && player.y === nextGhostY)
      ) {
        setPlayer({ x: nx, y: ny });
        setGhost({ x: nextGhostX, y: nextGhostY });
        setGhostDir(nextDir);
        setStatus('lost');
        return;
      }

      // Collect key if standing on one
      const keyIdx = INITIAL_KEYS.findIndex((k) => k.x === nx && k.y === ny);
      let updatedKeys = collectedKeys;
      if (keyIdx !== -1 && !collectedKeys.includes(keyIdx)) {
        updatedKeys = [...collectedKeys, keyIdx];
        setCollectedKeys(updatedKeys);
      }

      setPlayer({ x: nx, y: ny });
      setGhost({ x: nextGhostX, y: nextGhostY });
      setGhostDir(nextDir);

      // Check win condition if all 3 keys collected and reached exit
      if (
        nx === EXIT_POS.x &&
        ny === EXIT_POS.y &&
        updatedKeys.length === INITIAL_KEYS.length
      ) {
        setStatus('won');
      }
    },
    [collectedKeys, ghost.x, ghost.y, ghostDir, player.x, player.y, status]
  );

  // Allow keyboard control when user focuses inside the game container
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      movePlayer(0, -1);
    } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      e.preventDefault();
      movePlayer(0, 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      movePlayer(-1, 0);
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      movePlayer(1, 0);
    }
  };

  useEffect(() => {
    // Keep ghost direction valid if needed
  }, []);

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Playable Dungeon Escape Game demo. Use arrow keys or directional buttons to collect 3 keys and reach the exit while avoiding the ghost."
      className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#090b10] focus-visible:outline-sky-400"
    >
      {/* Game HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0e1116] px-4 py-3">
        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Keys: {collectedKeys.length}/{INITIAL_KEYS.length}
            </span>
          </span>
          <span
            className={`inline-flex items-center gap-1.5 ${
              doorUnlocked ? 'text-emerald-300' : 'text-zinc-400'
            }`}
          >
            <DoorOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{doorUnlocked ? 'Exit Unlocked' : 'Exit Locked'}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={resetGame}
          aria-label="Restart Dungeon Escape preview"
          className="inline-flex min-h-[2.25rem] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-white/30 hover:text-zinc-50"
        >
          <RotateCcw className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
          <span>Restart</span>
        </button>
      </div>

      {/* Dungeon Grid & Controls */}
      <div className="relative p-4 sm:p-5 flex flex-col items-center gap-4">
        <div
          className="grid gap-1.5 w-full max-w-[26rem]"
          style={{ gridTemplateColumns: `repeat(${GRID_W}, minmax(0, 1fr))` }}
          role="img"
          aria-label={`Dungeon grid: player at column ${player.x + 1}, row ${
            player.y + 1
          }, ${collectedKeys.length} of 3 keys collected`}
        >
          {Array.from({ length: GRID_H }).map((_, y) =>
            Array.from({ length: GRID_W }).map((__, x) => {
              const isWall = WALLS.has(`${x},${y}`);
              const isPlayer = player.x === x && player.y === y;
              const isGhost = ghost.x === x && ghost.y === y;
              const isExit = EXIT_POS.x === x && EXIT_POS.y === y;
              const keyIndex = INITIAL_KEYS.findIndex((k) => k.x === x && k.y === y);
              const hasKey = keyIndex !== -1 && !collectedKeys.includes(keyIndex);

              return (
                <div
                  key={`${x}-${y}`}
                  className={`aspect-square rounded-md flex items-center justify-center border text-xs transition-colors ${
                    isWall
                      ? 'bg-zinc-800/80 border-zinc-700/70'
                      : isExit
                        ? doorUnlocked
                          ? 'bg-emerald-500/20 border-emerald-400/60'
                          : 'bg-zinc-900 border-amber-400/35'
                        : 'bg-[#10141d] border-white/[0.06]'
                  }`}
                >
                  {isPlayer ? (
                    <span
                      className="h-3.5 w-3.5 rounded-full bg-sky-400 ring-4 ring-sky-400/25"
                      title="Player"
                    />
                  ) : isGhost ? (
                    <Ghost className="h-4 w-4 text-rose-400" aria-hidden="true" />
                  ) : hasKey ? (
                    <KeyRound className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  ) : isExit ? (
                    <DoorOpen
                      className={`h-4 w-4 ${
                        doorUnlocked ? 'text-emerald-400' : 'text-zinc-500'
                      }`}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })
          )}
        </div>

        {/* Win/Lose Overlay Banner */}
        {status !== 'playing' && (
          <div
            role="status"
            className={`w-full max-w-[26rem] flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs font-mono ${
              status === 'won'
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                : 'border-rose-400/40 bg-rose-500/15 text-rose-200'
            }`}
          >
            <span>
              {status === 'won'
                ? 'Level Complete — 3/3 keys collected & escaped!'
                : 'Caught by the Ghost — Game Over'}
            </span>
            <button
              type="button"
              onClick={resetGame}
              className="rounded-md bg-white/10 px-2.5 py-1 text-zinc-100 hover:bg-white/20"
            >
              Play Again
            </button>
          </div>
        )}

        {/* D-Pad Controls for Click & Touch */}
        <div className="flex w-full max-w-[26rem] items-center justify-between gap-3 pt-1">
          <p className="font-mono text-[11px] text-zinc-400">
            Collect 3 keys, avoid ghost, reach exit. (WASD / Arrows / Tap)
          </p>

          <div className="grid grid-cols-3 gap-1.5 shrink-0">
            <span />
            <button
              type="button"
              onClick={() => movePlayer(0, -1)}
              aria-label="Move player up"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-sky-400/50 hover:bg-sky-400/10"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
            <span />
            <button
              type="button"
              onClick={() => movePlayer(-1, 0)}
              aria-label="Move player left"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-sky-400/50 hover:bg-sky-400/10"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => movePlayer(0, 1)}
              aria-label="Move player down"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-sky-400/50 hover:bg-sky-400/10"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => movePlayer(1, 0)}
              aria-label="Move player right"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-sky-400/50 hover:bg-sky-400/10"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
