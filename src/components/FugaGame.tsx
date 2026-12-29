import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Droplets,
  Flame,
  Heart,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';

interface FugaGameProps {
  onFinish: (score: number) => void;
  onRestart: () => void;
}

interface Vec2 {
  x: number; // 0..100 (% arena width)
  y: number; // 0..100 (% arena height)
}

interface ReindeerEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface GameRenderState {
  player: Vec2;
  reindeer: ReindeerEntity[];
  dew: Vec2;
  score: number;
  dewCount: number;
  lives: number;
  timeLeft: number;
  burnTimer: number;
  shieldTimer: number;
  hintsLeft: number;
  hintsUsed: number;
  toast: string | null;
  done: boolean;
  won: boolean;
}

const ROUND_SECONDS = 45;
const TARGET_DEW = 10;

const BURN_QUIPS = [
  'Au! Mi-a luat foc pălăria!',
  'Sfârâie mușchiul sub tălpi!',
  'Prea mult jar — caută roua!',
];

const DEW_QUIPS = [
  'Răcoare curată! +puncte!',
  'Și-a udat Crypto pălăria!',
  'Scăpare ca prin urechile acului!',
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function dist(a: Vec2, b: Vec2) {
  const dx = a.x - b.x;
  const dy = (a.y - b.y) * 0.68; // compensate 16:10 arena aspect ratio
  return Math.hypot(dx, dy);
}

function spawnSafeDew(player: Vec2, reindeer: ReindeerEntity[]): Vec2 {
  let best: Vec2 = { x: 75, y: 28 };
  let bestScore = -1;
  for (let i = 0; i < 16; i++) {
    const candidate = {
      x: 10 + Math.random() * 80,
      y: 14 + Math.random() * 72,
    };
    const minReindeerDist = reindeer.reduce(
      (min, r) => Math.min(min, dist(candidate, r)),
      999
    );
    const pDist = dist(candidate, player);
    const score = minReindeerDist + (pDist > 22 ? 12 : 0);
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return best;
}

export function FugaCiupercutelorGame({ onFinish, onRestart }: FugaGameProps) {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<{ dx: number; dy: number; pointerTarget: Vec2 | null }>({
    dx: 0,
    dy: 0,
    pointerTarget: null,
  });

  const simRef = useRef<GameRenderState>({
    player: { x: 18, y: 55 },
    reindeer: [
      { x: 78, y: 25, vx: -17, vy: 13 },
      { x: 72, y: 78, vx: 15, vy: -15 },
    ],
    dew: { x: 52, y: 46 },
    score: 0,
    dewCount: 0,
    lives: 3,
    timeLeft: ROUND_SECONDS,
    burnTimer: 0,
    shieldTimer: 0,
    hintsLeft: 2,
    hintsUsed: 0,
    toast: null,
    done: false,
    won: false,
  });

  const [view, setView] = useState<GameRenderState>(() => ({ ...simRef.current }));
  const finishedReportedRef = useRef(false);

  // Keyboard controls (Arrows + WASD)
  useEffect(() => {
    const keysDown = new Set<string>();
    const syncKeys = () => {
      let dx = 0;
      let dy = 0;
      if (keysDown.has('ArrowLeft') || keysDown.has('a') || keysDown.has('A')) dx -= 1;
      if (keysDown.has('ArrowRight') || keysDown.has('d') || keysDown.has('D')) dx += 1;
      if (keysDown.has('ArrowUp') || keysDown.has('w') || keysDown.has('W')) dy -= 1;
      if (keysDown.has('ArrowDown') || keysDown.has('s') || keysDown.has('S')) dy += 1;
      inputRef.current.dx = dx;
      inputRef.current.dy = dy;
      if (dx !== 0 || dy !== 0) {
        inputRef.current.pointerTarget = null;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)
      ) {
        e.preventDefault();
      }
      keysDown.add(e.key);
      syncKeys();
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysDown.delete(e.key);
      syncKeys();
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Main animation loop (~30fps UI sync for crisp, light performance)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let thirdSpawned = false;
    let toastTimer = 0;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = simRef.current;
      if (!s.done) {
        s.timeLeft = Math.max(0, s.timeLeft - dt);
        if (s.burnTimer > 0) s.burnTimer = Math.max(0, s.burnTimer - dt);
        if (s.shieldTimer > 0) s.shieldTimer = Math.max(0, s.shieldTimer - dt);
        if (toastTimer > 0) {
          toastTimer = Math.max(0, toastTimer - dt);
          if (toastTimer === 0) s.toast = null;
        }

        // Spawn a 3rd playful reindeer midway through the round
        if (!thirdSpawned && s.timeLeft <= 26) {
          thirdSpawned = true;
          s.reindeer.push({
            x: s.player.x > 50 ? 12 : 88,
            y: s.player.y > 50 ? 16 : 84,
            vx: s.player.x > 50 ? 19 : -19,
            vy: s.player.y > 50 ? 14 : -14,
          });
          s.toast = 'A apărut încă un ren curios în poiană!';
          toastTimer = 2.4;
        }

        // Move player (keyboard/button direction or pointer target)
        let moveX = inputRef.current.dx;
        let moveY = inputRef.current.dy;
        if (moveX === 0 && moveY === 0 && inputRef.current.pointerTarget) {
          const tgt = inputRef.current.pointerTarget;
          const ddx = tgt.x - s.player.x;
          const ddy = tgt.y - s.player.y;
          const len = Math.hypot(ddx, ddy);
          if (len > 1.8) {
            moveX = ddx / len;
            moveY = ddy / len;
          } else {
            inputRef.current.pointerTarget = null;
          }
        } else if (moveX !== 0 && moveY !== 0) {
          const inv = 1 / Math.SQRT2;
          moveX *= inv;
          moveY *= inv;
        }

        const playerSpeed = 40;
        s.player.x = clamp(s.player.x + moveX * playerSpeed * dt, 6, 94);
        s.player.y = clamp(s.player.y + moveY * (playerSpeed * 1.15) * dt, 10, 90);

        // Move reindeer (slowed to 30% during Dew Shield hint)
        const speedFactor = s.shieldTimer > 0 ? 0.3 : 1 + (ROUND_SECONDS - s.timeLeft) * 0.008;
        s.reindeer.forEach((r) => {
          // Gentle steering toward player every frame so they chase humorously
          const toPlayerX = s.player.x - r.x;
          const toPlayerY = s.player.y - r.y;
          const d = Math.hypot(toPlayerX, toPlayerY) || 1;
          r.vx += (toPlayerX / d) * 10 * dt;
          r.vy += (toPlayerY / d) * 10 * dt;

          const mag = Math.hypot(r.vx, r.vy) || 1;
          const targetSpeed = 24 * speedFactor;
          r.vx = (r.vx / mag) * targetSpeed;
          r.vy = (r.vy / mag) * targetSpeed;

          r.x += r.vx * dt;
          r.y += r.vy * 1.12 * dt;

          if (r.x <= 7) {
            r.x = 7;
            r.vx = Math.abs(r.vx);
          } else if (r.x >= 93) {
            r.x = 93;
            r.vx = -Math.abs(r.vx);
          }
          if (r.y <= 11) {
            r.y = 11;
            r.vy = Math.abs(r.vy);
          } else if (r.y >= 89) {
            r.y = 89;
            r.vy = -Math.abs(r.vy);
          }
        });

        // Check Dew pickup
        if (dist(s.player, s.dew) < 7.2) {
          const pts = s.shieldTimer > 0 ? 8 : 15;
          s.score += pts;
          s.dewCount += 1;
          s.toast = `${DEW_QUIPS[s.dewCount % DEW_QUIPS.length]} (+${pts} p.)`;
          toastTimer = 1.8;

          if (s.dewCount >= TARGET_DEW) {
            const lifeBonus = s.lives * 5;
            s.score += lifeBonus;
            s.done = true;
            s.won = true;
          } else {
            s.dew = spawnSafeDew(s.player, s.reindeer);
          }
        }

        // Check Reindeer collision -> Mushroom catches fire!
        if (!s.done && s.burnTimer <= 0) {
          const hit = s.reindeer.some((r) => dist(s.player, r) < 6.8);
          if (hit) {
            s.lives = Math.max(0, s.lives - 1);
            s.burnTimer = 1.6;
            s.toast = BURN_QUIPS[(3 - s.lives) % BURN_QUIPS.length];
            toastTimer = 2.0;
            if (s.lives === 0) {
              s.done = true;
              s.won = false;
            }
          }
        }

        // Check timeout victory
        if (!s.done && s.timeLeft <= 0) {
          const lifeBonus = s.lives * 5;
          s.score += lifeBonus;
          s.done = true;
          s.won = true;
        }

        setView({
          ...s,
          player: { ...s.player },
          reindeer: s.reindeer.map((r) => ({ ...r })),
          dew: { ...s.dew },
        });
      }

      if (s.done && !finishedReportedRef.current) {
        finishedReportedRef.current = true;
        onFinish(s.score);
      }

      if (!s.done) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [onFinish]);

  const handleUseShield = () => {
    const s = simRef.current;
    if (s.done || s.hintsLeft <= 0 || s.shieldTimer > 0) return;
    s.hintsLeft -= 1;
    s.hintsUsed += 1;
    s.shieldTimer = 4.0;
    s.toast = 'Scut de rouă activ 4 s! Renii au înghețat pe loc.';
    setView({
      ...s,
      player: { ...s.player },
      reindeer: s.reindeer.map((r) => ({ ...r })),
      dew: { ...s.dew },
    });
  };

  const setDirButton = (dx: number, dy: number) => {
    inputRef.current.dx = dx;
    inputRef.current.dy = dy;
    inputRef.current.pointerTarget = null;
  };

  const handleArenaPointer = (clientX: number, clientY: number) => {
    const box = arenaRef.current?.getBoundingClientRect();
    if (!box || box.width === 0 || box.height === 0) return;
    const x = clamp(((clientX - box.left) / box.width) * 100, 6, 94);
    const y = clamp(((clientY - box.top) / box.height) * 100, 10, 90);
    inputRef.current.dx = 0;
    inputRef.current.dy = 0;
    inputRef.current.pointerTarget = { x, y };
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--rule)] bg-[var(--canvas)]/75 p-4 sm:p-5 space-y-4">
        {/* Top live HUD */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5 unified-text">
          <div className="flex items-center gap-1.5" aria-label={`Vieți rămase: ${view.lives} din 3`}>
            <span className="font-bold text-[var(--ink-muted)] mr-1">Vieți:</span>
            {[0, 1, 2].map((i) =>
              i < view.lives ? (
                <Heart
                  key={i}
                  className="w-4 h-4 text-[var(--poem-red)] fill-[var(--poem-red)]"
                  aria-hidden="true"
                />
              ) : (
                <Flame
                  key={i}
                  className="w-4 h-4 text-orange-500/75"
                  aria-hidden="true"
                />
              )
            )}
          </div>
          <span className="tabular-nums font-bold text-[var(--accent-secondary)]">
            Rouă: {view.dewCount} / {TARGET_DEW}
          </span>
          <span className="tabular-nums font-bold text-[var(--ink-muted)]">
            Timp: {Math.ceil(view.timeLeft)} s
          </span>
          <span className="tabular-nums font-bold text-[var(--accent)]">
            Scor: {view.score} p.
          </span>
        </div>

        {view.done ? (
          <div className="rounded-xl border border-[var(--accent)] bg-[var(--surface)]/80 px-6 py-6 text-center space-y-3">
            <div className="unified-text font-bold text-[var(--ink-muted)]">
              {view.won
                ? 'Bravo! Ciupercuța a scăpat din goana renilor!'
                : 'Vai! Ciupercuța a luat foc de trei ori în poiană!'}
            </div>
            <div className="text-4xl font-bold text-[var(--accent)] tabular-nums">
              {view.score} / 165 p.
            </div>
            <p className="unified-text text-[var(--ink)]">
              Picături de rouă adunate:{' '}
              <strong className="tabular-nums text-[var(--accent-secondary)]">
                {view.dewCount} / {TARGET_DEW}
              </strong>{' '}
              · Vieți păstrate: <strong className="tabular-nums">{view.lives}</strong> ·
              Indicii folosite: <strong className="tabular-nums">{view.hintsUsed}</strong>
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#7a2e28] bg-[#f4e2e0] px-4 py-1.5 text-[0.86rem] font-bold text-[#111111] hover:bg-[#ebd0cd] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Alt set</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Interactive Meadow Arena */}
            <div
              ref={arenaRef}
              onPointerDown={(e) => handleArenaPointer(e.clientX, e.clientY)}
              onPointerMove={(e) => {
                if (e.buttons === 1) handleArenaPointer(e.clientX, e.clientY);
              }}
              className="relative mx-auto w-full max-w-2xl aspect-[16/10] sm:aspect-[16/9] overflow-hidden rounded-xl border-2 border-[var(--rule)] bg-gradient-to-br from-[#ece7d8] via-[#e4e9db] to-[#dce5d5] dark:from-[#1f2621] dark:via-[#1b2421] dark:to-[#182124] select-none touch-none cursor-crosshair"
            >
              {/* Subtle meadow moss circles */}
              <div
                aria-hidden="true"
                className="absolute left-[14%] top-[20%] w-20 h-12 rounded-full bg-[#1e4b47]/8 blur-[1px]"
              />
              <div
                aria-hidden="true"
                className="absolute right-[18%] bottom-[18%] w-24 h-14 rounded-full bg-[#7a2e28]/7 blur-[1px]"
              />

              {/* Safe path guide when Dew Shield hint is active */}
              {view.shieldTimer > 0 && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1={view.player.x}
                    y1={view.player.y}
                    x2={view.dew.x}
                    y2={view.dew.y}
                    stroke="#1e4b47"
                    strokeWidth="0.9"
                    strokeDasharray="2.2 2"
                    opacity="0.7"
                  />
                </svg>
              )}

              {/* Toast quip */}
              {view.toast && (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 rounded-md border border-[var(--rule)] bg-[#fdfbf7]/95 px-3 py-1 text-[0.78rem] sm:text-[0.84rem] font-bold text-[#111111] shadow-sm whitespace-nowrap pointer-events-none">
                  {view.toast}
                </div>
              )}

              {/* Dew drop collectible */}
              <div
                style={{ left: `${view.dew.x}%`, top: `${view.dew.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
                aria-hidden="true"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 ring-2 ring-sky-600/60 animate-pulse">
                  <Droplets className="w-4.5 h-4.5 text-sky-700 dark:text-sky-300" />
                </div>
              </div>

              {/* Player Mushroom ("Crypto") */}
              <div
                style={{ left: `${view.player.x}%`, top: `${view.player.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-15 pointer-events-none transition-opacity ${
                  view.burnTimer > 0 ? 'opacity-85' : 'opacity-100'
                }`}
                aria-hidden="true"
              >
                {view.burnTimer > 0 && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center justify-center animate-bounce">
                    <Flame className="w-6 h-6 text-orange-500 fill-red-500 drop-shadow" />
                  </div>
                )}
                {view.shieldTimer > 0 && (
                  <div className="absolute -inset-2 rounded-full border-2 border-dashed border-sky-500/80 bg-sky-400/10" />
                )}
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <path
                    d="M5 18C5 10 11 5 18 5C25 5 31 10 31 18H5Z"
                    fill={view.burnTimer > 0 ? '#dc2626' : '#9c3228'}
                    stroke="#2b1f1a"
                    strokeWidth="1.6"
                  />
                  <circle cx="12" cy="12" r="2" fill="#fdfbf7" />
                  <circle cx="22" cy="10.5" r="2.2" fill="#fdfbf7" />
                  <circle cx="18" cy="15" r="1.4" fill="#fdfbf7" />
                  <path
                    d="M12.5 18L11.5 28.5C11.4 30 12.6 31 14 31H22C23.4 31 24.6 30 24.5 28.5L23.5 18"
                    fill="#f8f2e4"
                    stroke="#2b1f1a"
                    strokeWidth="1.6"
                  />
                  <circle cx="15.5" cy="23.5" r="1.2" fill="#1e1c19" />
                  <circle cx="20.5" cy="23.5" r="1.2" fill="#1e1c19" />
                  <path
                    d={view.burnTimer > 0 ? 'M15.5 27.5Q18 25.5 20.5 27.5' : 'M15.5 26.5Q18 28.2 20.5 26.5'}
                    stroke="#1e1c19"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Playful Reindeer Chasers */}
              {view.reindeer.map((r, idx) => {
                const facingLeft = r.vx < 0;
                return (
                  <div
                    key={idx}
                    style={{ left: `${r.x}%`, top: `${r.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-14 pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg
                      width="48"
                      height="42"
                      viewBox="0 0 48 42"
                      fill="none"
                      style={{ transform: facingLeft ? 'scaleX(-1)' : undefined }}
                    >
                      {/* Back antler */}
                      <path
                        d="M31 12.5C29.5 9 28 5.5 29.5 2.5M29 7.5L26 5.5"
                        stroke={view.shieldTimer > 0 ? '#0369a1' : '#5c3d22'}
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Far legs + hooves */}
                      <path
                        d="M14.5 28L12.5 38.5M25.5 27.5L27.5 38.5"
                        stroke={view.shieldTimer > 0 ? '#60a5fa' : '#7c5633'}
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                      <path d="M11.6 38.5H13.6M26.6 38.5H28.8" stroke="#2b1f1a" strokeWidth="2.1" strokeLinecap="round" />
                      {/* Tail */}
                      <path
                        d="M10.5 22.5C8 21.5 7 19.5 8.5 18.5C10 18.2 11.5 19.6 11.8 21.4Z"
                        fill="#f5ede0"
                        stroke="#2b1f1a"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                      {/* Body + arched neck + head */}
                      <path
                        d="M11 23C10.8 19.8 13.8 18.4 18.5 18.6C22 18.8 24.5 18 26.5 15.2L28.5 11.5C29.3 10.2 30.8 9.8 32.5 10.3L38.2 12.1C39.8 12.6 40.3 14.3 38.9 15.3C37.6 16.2 35.4 16.3 33.4 16.2C32.4 18.4 31.6 21.8 30.5 25.5C29.8 27.8 27.2 28.5 23.5 28.2C19.5 27.9 16.2 28.5 13.2 28C11.4 27.7 10.9 25.4 11 23Z"
                        fill={view.shieldTimer > 0 ? '#93c5fd' : '#b88454'}
                        stroke="#2b1f1a"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                      {/* Cream chest ruff */}
                      <path
                        d="M28.2 17.2C30.4 18 31.4 21 30.3 24.2C29.1 25.6 27.2 25.8 26 24.3C26.5 21.8 27.2 19.4 28.2 17.2Z"
                        fill={view.shieldTimer > 0 ? '#e0f2fe' : '#f4ebdc'}
                        stroke="#2b1f1a"
                        strokeWidth="1"
                        strokeLinejoin="round"
                      />
                      {/* Near legs + hooves */}
                      <path
                        d="M13 27.5L11.8 33L10.8 38.8M26.8 27.5L28 33L29.6 38.8"
                        stroke={view.shieldTimer > 0 ? '#3b82f6' : '#9e6d41'}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M9.8 39H12.1M28.6 39H31" stroke="#2b1f1a" strokeWidth="2.2" strokeLinecap="round" />
                      {/* Ear */}
                      <path
                        d="M29.4 11.4C27.2 10.2 25.5 10.6 25.4 12.1C26.6 12.8 28.2 12.8 29.4 11.4Z"
                        fill={view.shieldTimer > 0 ? '#93c5fd' : '#b88454'}
                        stroke="#2b1f1a"
                        strokeWidth="1.2"
                        strokeLinejoin="round"
                      />
                      {/* Front branched reindeer antler */}
                      <path
                        d="M32 10.6C31.5 6.8 33 3.2 35.8 1.5M32.4 7.5L36.2 7.2M33.2 4.8L30.8 2.6M34.4 3.2L37.4 3.8"
                        stroke={view.shieldTimer > 0 ? '#0284c7' : '#4f331b'}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Eye & nose */}
                      <circle cx="33.8" cy="12.6" r="1" fill="#1e1c19" />
                      <circle cx="39.3" cy="13.5" r="1.5" fill="#dc2626" />
                    </svg>
                  </div>
                );
              })}
            </div>

            {/* Touch / Mouse directional controls + Dew Shield hint button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
              <div className="grid grid-cols-3 gap-1.5 w-40" aria-label="Butoane direcționale">
                <div />
                <button
                  type="button"
                  onPointerDown={() => setDirButton(0, -1)}
                  onPointerUp={() => setDirButton(0, 0)}
                  onPointerLeave={() => setDirButton(0, 0)}
                  onClick={() => {
                    simRef.current.player.y = clamp(simRef.current.player.y - 7, 10, 90);
                  }}
                  aria-label="Mută ciupercuța în sus"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-[#c9bfb0] bg-[#fdfbf7] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f4e2e0] active:bg-[#f4e2e0] cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </button>
                <div />
                <button
                  type="button"
                  onPointerDown={() => setDirButton(-1, 0)}
                  onPointerUp={() => setDirButton(0, 0)}
                  onPointerLeave={() => setDirButton(0, 0)}
                  onClick={() => {
                    simRef.current.player.x = clamp(simRef.current.player.x - 7, 6, 94);
                  }}
                  aria-label="Mută ciupercuța la stânga"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-[#c9bfb0] bg-[#fdfbf7] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f4e2e0] active:bg-[#f4e2e0] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onPointerDown={() => setDirButton(0, 1)}
                  onPointerUp={() => setDirButton(0, 0)}
                  onPointerLeave={() => setDirButton(0, 0)}
                  onClick={() => {
                    simRef.current.player.y = clamp(simRef.current.player.y + 7, 10, 90);
                  }}
                  aria-label="Mută ciupercuța în jos"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-[#c9bfb0] bg-[#fdfbf7] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f4e2e0] active:bg-[#f4e2e0] cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onPointerDown={() => setDirButton(1, 0)}
                  onPointerUp={() => setDirButton(0, 0)}
                  onPointerLeave={() => setDirButton(0, 0)}
                  onClick={() => {
                    simRef.current.player.x = clamp(simRef.current.player.x + 7, 6, 94);
                  }}
                  aria-label="Mută ciupercuța la dreapta"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-[#c9bfb0] bg-[#fdfbf7] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f4e2e0] active:bg-[#f4e2e0] cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                disabled={view.hintsLeft <= 0 || view.shieldTimer > 0}
                onClick={handleUseShield}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#c9bfb0] bg-[#fdfbf7] px-3.5 py-2 text-[0.84rem] font-bold text-[#111111] hover:border-[#7a2e28] hover:bg-[#f6ecea] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-[#8c661c] shrink-0" aria-hidden="true" />
                <span>
                  {view.shieldTimer > 0
                    ? `Scut activ (${Math.ceil(view.shieldTimer)} s)`
                    : `Scut de rouă — indiciu (${view.hintsLeft} rămase)`}
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
