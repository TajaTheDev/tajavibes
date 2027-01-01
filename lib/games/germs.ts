// The rules of Germs vs. White Blood Cells. No drawing happens in this file.

export type Side = "cells" | "germs";

// Change these numbers together and see what happens!
export const RULES = {
  playerSpeed: 230,
  rivalSpeed: 135,
  punchReach: 74, // how far a punch goes
  punchWait: 0.32, // seconds between your punches
  rivalPunchWait: 1.15,
  punchDamage: 20, // a fighter starts with 100 energy
  knockoutPoints: 12, // how much a knockout moves the baby meter
  popPoints: 2, // how much popping a little one moves it
  helperPower: 0.3, // how much each little one moves it every second
  helpersPerWave: 4,
  maxHelpers: 10,
  waveEvery: 5, // seconds between things going in the baby's mouth
  matchLength: 75, // seconds
};

export const W = 480;
export const H = 620;
export const TOP = 168; // the arena starts here. The baby is above it.
const R = 30;

export type Fighter = {
  side: Side; x: number; y: number; kx: number; ky: number;
  energy: number; wait: number; punch: number; hurt: number; out: number; face: number;
};
export type Helper = { side: Side; x: number; y: number; vx: number; vy: number; wob: number };
export type Pop = { x: number; y: number; t: number; side: Side; big: boolean };
export type Input = { x: number; y: number; punch: boolean }; // x and y go from -1 to 1
export type GameEvent = "punch" | "pop" | "hit" | "knockout" | "wave";

export type Game = {
  player: Side; cells: Fighter; germs: Fighter; helpers: Helper[]; pops: Pop[];
  health: number; // 0 = sick, 100 = healthy
  time: number; nextWave: number; wave: number; winner: Side | null; events: GameEvent[];
};

const other = (s: Side): Side => (s === "cells" ? "germs" : "cells");
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

function fighter(side: Side): Fighter {
  return {
    side, x: side === "cells" ? 120 : W - 120, y: (TOP + H) / 2, kx: 0, ky: 0,
    energy: 100, wait: 0, punch: 0, hurt: 0, out: 0, face: side === "cells" ? 1 : -1,
  };
}

export function newGame(player: Side): Game {
  return {
    player, cells: fighter("cells"), germs: fighter("germs"), helpers: [], pops: [],
    health: 50, time: 0, nextWave: 1.2, wave: 0, winner: null, events: [],
  };
}

const push = (g: Game, side: Side, points: number) => {
  g.health = clamp(g.health + (side === "cells" ? points : -points), 0, 100);
};

function punch(g: Game, f: Fighter, wait: number) {
  if (f.wait > 0 || f.out > 0) return;
  f.wait = wait;
  f.punch = 0.22;
  g.events.push("punch");
  g.helpers = g.helpers.filter((h) => {
    if (h.side === f.side || Math.hypot(h.x - f.x, h.y - f.y) > RULES.punchReach) return true;
    g.pops.push({ x: h.x, y: h.y, t: 0, side: h.side, big: false });
    g.events.push("pop");
    push(g, f.side, RULES.popPoints);
    return false;
  });
  const foe = g[other(f.side)];
  const d = Math.hypot(foe.x - f.x, foe.y - f.y);
  if (foe.out > 0 || d > RULES.punchReach + 14) return;
  foe.energy -= RULES.punchDamage;
  foe.hurt = 0.25;
  foe.kx = ((foe.x - f.x) / (d || 1)) * 420;
  foe.ky = ((foe.y - f.y) / (d || 1)) * 420;
  g.events.push("hit");
  if (foe.energy <= 0) {
    foe.out = 2.5;
    g.pops.push({ x: foe.x, y: foe.y, t: 0, side: foe.side, big: true });
    g.events.push("knockout");
    push(g, f.side, RULES.knockoutPoints);
  }
}

function move(f: Fighter, x: number, y: number, speed: number, dt: number) {
  const len = Math.max(1, Math.hypot(x, y));
  f.x = clamp(f.x + ((x / len) * speed + f.kx) * dt, R + 6, W - R - 6);
  f.y = clamp(f.y + ((y / len) * speed + f.ky) * dt, TOP + R + 6, H - R - 6);
  const slow = Math.exp(-7 * dt);
  f.kx *= slow;
  f.ky *= slow;
  if (Math.abs(x) > 0.15) f.face = x > 0 ? 1 : -1;
}

function rivalTurn(g: Game, f: Fighter, dt: number) {
  const foe = g[other(f.side)];
  let target: { x: number; y: number } | null = foe.out > 0 ? null : foe;
  let best = target ? Math.hypot(foe.x - f.x, foe.y - f.y) : Infinity;
  for (const h of g.helpers) {
    if (h.side === f.side) continue;
    const d = Math.hypot(h.x - f.x, h.y - f.y);
    if (d < best) { best = d; target = h; }
  }
  if (!target) return move(f, 0, 0, 0, dt);
  const close = best < RULES.punchReach - 18;
  move(f, close ? 0 : (target.x - f.x) / best, close ? 0 : (target.y - f.y) / best, RULES.rivalSpeed, dt);
  if (close) punch(g, f, RULES.rivalPunchWait);
}

function sendWave(g: Game, rnd: () => number) {
  g.wave++;
  g.events.push("wave");
  for (const side of ["germs", "cells"] as Side[]) {
    const here = g.helpers.filter((h) => h.side === side).length;
    for (let i = 0; i < Math.min(RULES.helpersPerWave, RULES.maxHelpers - here); i++) {
      g.helpers.push({
        side,
        x: side === "germs" ? W / 2 + (i - 1.5) * 14 : 60 + rnd() * (W - 120),
        y: side === "germs" ? TOP + 18 : H - 18, // germs come in by mouth, cells come from the body
        vx: (rnd() - 0.5) * 160,
        vy: (side === "germs" ? 1 : -1) * (50 + rnd() * 60),
        wob: rnd() * 6,
      });
    }
  }
}

export function step(g: Game, input: Input, dt: number, rnd: () => number = Math.random) {
  g.events = [];
  if (g.winner) return;
  g.time += dt;

  if (g.time >= g.nextWave) {
    g.nextWave += RULES.waveEvery;
    sendWave(g, rnd);
  }

  for (const f of [g.cells, g.germs]) {
    f.wait = Math.max(0, f.wait - dt);
    f.punch = Math.max(0, f.punch - dt);
    f.hurt = Math.max(0, f.hurt - dt);
    if (f.out > 0) {
      f.out -= dt;
      if (f.out <= 0) Object.assign(f, fighter(f.side));
    }
  }

  const me = g[g.player];
  const rival = g[other(g.player)];
  if (me.out <= 0) {
    move(me, input.x, input.y, RULES.playerSpeed, dt);
    if (input.punch) punch(g, me, RULES.punchWait);
  }
  if (rival.out <= 0) rivalTurn(g, rival, dt);

  for (const h of g.helpers) {
    h.x += h.vx * dt;
    h.y += h.vy * dt;
    if (h.x < 16 || h.x > W - 16) { h.vx *= -1; h.x = clamp(h.x, 16, W - 16); }
    if (h.y < TOP + 16 || h.y > H - 16) { h.vy *= -1; h.y = clamp(h.y, TOP + 16, H - 16); }
    push(g, h.side, RULES.helperPower * dt);
  }

  for (const p of g.pops) p.t += dt;
  g.pops = g.pops.filter((p) => p.t < 0.5);

  if (g.health <= 0) g.winner = "germs";
  else if (g.health >= 100) g.winner = "cells";
  else if (g.time >= RULES.matchLength) g.winner = g.health >= 50 ? "cells" : "germs";
}
