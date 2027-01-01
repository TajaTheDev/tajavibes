"use client";
import { useEffect, useRef, useState } from "react";
import { H, TOP, W, newGame, step, type Fighter, type Game, type GameEvent, type Side } from "@/lib/games/germs";

const INK = "#3a1420";
const CELL = "#fffaf1";
const GERM = "#7fb23a";
const TOYS = ["🧸", "🥄", "🧦", "🔑", "🪀", "🍪"];
const TEAM: Record<Side, string> = { cells: "White Blood Cells", germs: "Germs" };
const KEYS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1],
};

type Ctx = CanvasRenderingContext2D;

function dot(c: Ctx, x: number, y: number, r: number, fill: string, line = 0) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
  if (line) { c.lineWidth = line; c.strokeStyle = INK; c.stroke(); }
}

// One blobby body: smooth bumps for cells, pointy spikes for germs.
function blob(c: Ctx, side: Side, r: number, t: number) {
  c.beginPath();
  if (side === "cells") {
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const q = r * (1 + 0.07 * Math.sin(a * 7 + t * 3));
      c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
  } else {
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 + Math.sin(t * 2) * 0.08;
      const q = i % 2 ? r * 0.9 : r * 1.28;
      c.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
  }
  c.closePath();
  c.lineJoin = "round";
  c.fillStyle = side === "cells" ? CELL : GERM;
  c.fill();
  c.strokeStyle = INK;
  c.stroke();
}

function drawFighter(c: Ctx, f: Fighter, t: number, isMe: boolean) {
  if (f.out > 0) return;
  c.save();
  c.translate(f.x, f.y);
  if (isMe) {
    c.setLineDash([7, 6]);
    c.lineWidth = 3;
    c.strokeStyle = "#fff";
    c.beginPath(); c.arc(0, 0, 47, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
  }
  const reach = f.punch > 0 ? Math.sin((f.punch / 0.22) * Math.PI) : 0;
  if (reach > 0) {
    c.globalAlpha = 0.35 * reach;
    dot(c, 0, 0, 74, "#fff");
    c.globalAlpha = 1;
  }
  c.save();
  if (f.hurt > 0) c.rotate(Math.sin(t * 60) * 0.18);
  c.lineWidth = 4;
  blob(c, f.side, 30, t);
  for (const s of [-1, 1]) {
    dot(c, s * 11, -6, 7.5, "#fff", 2);
    dot(c, s * 11 + f.face * 2.5, -5, 3.5, INK);
  }
  c.lineWidth = 3.5;
  c.beginPath();
  if (f.side === "germs") { c.moveTo(-18, -19); c.lineTo(-5, -14); c.moveTo(18, -19); c.lineTo(5, -14); }
  c.moveTo(-9, 10);
  c.quadraticCurveTo(0, f.hurt > 0 ? 3 : 18, 9, 10);
  c.stroke();
  c.restore();
  for (const s of [-1, 1]) {
    const out = s === f.face ? 36 + reach * 34 : 36;
    dot(c, s * out, 10 - (s === f.face ? reach * 8 : 0), 12, f.side === "cells" ? "#3f7fc4" : "#8a3fa8", 3.5);
  }
  c.fillStyle = INK;
  c.fillRect(-32, -58, 64, 10);
  c.fillStyle = f.side === "cells" ? "#8fd0ff" : "#c6ef7a";
  c.fillRect(-30, -56, 60 * Math.max(0, f.energy / 100), 6);
  c.restore();
}

function drawBaby(c: Ctx, g: Game) {
  c.fillStyle = "#fde9c9";
  c.fillRect(0, 0, W, TOP);
  const sick = g.health < 35;
  const well = g.health > 65;
  const until = g.nextWave - g.time;
  const eating = until < 1.2 && !g.winner;
  const x = W / 2, y = 88;
  for (const s of [-1, 1]) dot(c, x + s * 60, y + 4, 13, "#a9683f", 3.5);
  dot(c, x, y, 60, sick ? "#9a8a4c" : "#a9683f", 4);
  c.lineWidth = 4; c.strokeStyle = INK; c.lineCap = "round";
  c.beginPath(); c.moveTo(x, y - 58); c.bezierCurveTo(x - 6, y - 84, x + 22, y - 84, x + 10, y - 66); c.stroke();
  for (const s of [-1, 1]) {
    if (sick) { c.beginPath(); c.moveTo(x + s * 22 - 8, y - 6); c.lineTo(x + s * 22 + 8, y - 3); c.stroke(); }
    else { dot(c, x + s * 22, y - 6, 7, INK); dot(c, x + s * 22 + 2, y - 9, 2.5, "#fff"); }
    dot(c, x + s * 37, y + 14, 9, sick ? "#c9b24f" : "#d9795f");
  }
  if (eating) dot(c, x, y + 28, 13, "#6b1626", 3.5);
  else {
    c.beginPath(); c.moveTo(x - 15, y + 26);
    c.quadraticCurveTo(x, y + (sick ? 14 : well ? 44 : 32), x + 15, y + 26); c.stroke();
  }
  // whatever the baby found on the floor, on its way in
  const toy = TOYS[g.wave % TOYS.length];
  const go = Math.min(1, Math.max(0, 1 - until / 1.2));
  c.font = "38px system-ui, sans-serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillStyle = INK;
  c.fillText(toy, x + 150 * (1 - go), y + 28 + Math.sin(go * Math.PI) * -18);
}

function draw(c: Ctx, g: Game, t: number) {
  c.fillStyle = "#f3a6a0";
  c.fillRect(0, 0, W, H);
  c.lineWidth = 26; c.strokeStyle = "#ec918c"; c.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    c.beginPath(); c.moveTo(-20, TOP + 70 + i * 120);
    c.bezierCurveTo(140, TOP + 10 + i * 120, 320, TOP + 150 + i * 120, W + 20, TOP + 60 + i * 120); c.stroke();
  }
  for (let i = 0; i < 9; i++) { // red blood cells floating by
    const x = ((i * 97 + t * (14 + i * 2)) % (W + 60)) - 30;
    const y = TOP + 40 + ((i * 131) % (H - TOP - 80));
    dot(c, x, y, 15, "#de6a66"); dot(c, x, y, 7, "#cf5652");
  }
  drawBaby(c, g);
  c.fillStyle = INK; c.fillRect(0, TOP - 4, W, 5);

  for (const h of g.helpers) {
    c.save(); c.translate(h.x, h.y); c.lineWidth = 2.5;
    blob(c, h.side, 12, t + h.wob);
    dot(c, -4, -2, 2, INK); dot(c, 4, -2, 2, INK);
    c.restore();
  }
  drawFighter(c, g.cells, t, g.player === "cells");
  drawFighter(c, g.germs, t, g.player === "germs");

  for (const p of g.pops) {
    const k = p.t / 0.5;
    c.globalAlpha = 1 - k;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const d = (p.big ? 80 : 34) * k;
      dot(c, p.x + Math.cos(a) * d, p.y + Math.sin(a) * d, (p.big ? 11 : 5) * (1 - k * 0.5), p.side === "cells" ? CELL : GERM, 2);
    }
    c.globalAlpha = 1;
  }
}

const NOTES: Partial<Record<GameEvent | "win" | "lose", number[]>> = {
  pop: [620], hit: [190], knockout: [300, 420, 600], win: [523, 659, 784, 1047], lose: [392, 330, 262],
};

function play(audio: AudioContext | null, name: keyof typeof NOTES) {
  const notes = NOTES[name];
  if (!audio || !notes) return;
  notes.forEach((hz, i) => {
    const o = audio.createOscillator(), v = audio.createGain(), at = audio.currentTime + i * 0.11;
    o.type = "triangle"; o.frequency.value = hz;
    v.gain.setValueAtTime(0.12, at); v.gain.exponentialRampToValueAtTime(0.001, at + 0.13);
    o.connect(v).connect(audio.destination);
    o.start(at); o.stop(at + 0.14);
  });
}

export default function GermGame() {
  const [team, setTeam] = useState<Side | null>(null);
  const [round, setRound] = useState(0);
  const [winner, setWinner] = useState<Side | null>(null);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(true);

  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const keys = useRef(new Set<string>());
  const finger = useRef<{ x: number; y: number } | null>(null);
  const punching = useRef(false);
  const pausedRef = useRef(false);
  const soundRef = useRef(true);

  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => { soundRef.current = sound; }, [sound]);
  useEffect(() => () => { void audio.current?.close(); }, []);

  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!canvas.current || !c) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.current.width = W * ratio;
    canvas.current.height = H * ratio;
    c.scale(ratio, ratio);

    const g = newGame(team ?? "cells");
    if (!team) { draw(c, g, 0); return; }

    const held = keys.current;
    held.clear(); finger.current = null; punching.current = false;
    let last = 0, t = 0, frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (!pausedRef.current) {
        t += dt;
        let x = 0, y = 0;
        for (const k of held) { const v = KEYS[k]; if (v) { x += v[0]; y += v[1]; } }
        const me = g[team];
        if (!x && !y && finger.current) {
          const dx = finger.current.x - me.x, dy = finger.current.y - me.y, d = Math.hypot(dx, dy);
          if (d > 8) { x = dx / d; y = dy / d; }
        }
        step(g, { x, y, punch: held.has("Space") || punching.current }, dt);
        if (soundRef.current) for (const e of new Set(g.events)) play(audio.current, e);
      }
      draw(c, g, t);
      if (bar.current) bar.current.style.width = `${100 - g.health}%`;
      if (g.winner) {
        if (soundRef.current) play(audio.current, g.winner === team ? "win" : "lose");
        setWinner(g.winner);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const down = (e: KeyboardEvent) => {
      if (!KEYS[e.code] && e.code !== "Space") return;
      if (e.code === "Space" && (e.target as HTMLElement).closest?.("button, a")) return;
      e.preventDefault();
      held.add(e.code);
    };
    const up = (e: KeyboardEvent) => held.delete(e.code);
    const away = () => { held.clear(); finger.current = null; punching.current = false; setPaused(true); };
    const hidden = () => { if (document.hidden) away(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", away);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", away);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [team, round]);

  const start = (side: Side) => {
    try { audio.current ??= new AudioContext(); void audio.current.resume(); } catch { /* no sound, still fun */ }
    setWinner(null); setPaused(false); setTeam(side); setRound((r) => r + 1);
    (document.activeElement as HTMLElement | null)?.blur();
    wrap.current?.scrollIntoView({ block: "start" });
  };

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    finger.current = { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };
  const lift = () => { finger.current = null; };
  const stopPunch = () => { punching.current = false; };
  const playing = team && !winner;
  const btn = "sticker rounded-full px-5 py-2 font-display text-lg";

  return (
    <div ref={wrap} className="mx-auto w-full max-w-[min(480px,calc((100dvh-210px)*0.774))] min-w-[280px] scroll-mt-3">
      <div className="mb-2 flex items-center gap-2 font-hand text-xl font-bold">
        <span>sick</span>
        <div className="h-5 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-[#8fd0ff]">
          <div ref={bar} className="h-full border-r-[3px] border-ink bg-[#7fb23a]" style={{ width: "50%" }} />
        </div>
        <span>healthy</span>
      </div>

      <div className="relative border-8 border-white shadow-xl">
        <canvas
          ref={canvas}
          role="img"
          aria-label="The arena: a germ and a white blood cell with boxing gloves, with the baby up above"
          className="block w-full select-none"
          style={{ aspectRatio: `${W} / ${H}`, touchAction: playing ? "none" : "auto" }}
          onPointerDown={(e) => { if (playing) { e.currentTarget.setPointerCapture(e.pointerId); point(e); } }}
          onPointerMove={(e) => { if (finger.current) point(e); }}
          onPointerUp={lift}
          onPointerCancel={lift}
        />
        {(!playing || paused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-ink/75 p-5 text-center text-card" aria-live="polite">
            {winner ? (
              <>
                <p className="font-display text-4xl leading-none">{winner === team ? "You win!" : "Good fight!"}</p>
                <p className="font-hand text-2xl font-bold leading-tight">
                  {winner === "cells" ? "The baby stays healthy." : "The baby got sick. Time for rest and cuddles."}
                </p>
                <button type="button" className={`${btn} bg-accent text-ink`} onClick={() => start(team!)}>play again</button>
                <button type="button" className={`${btn} bg-card text-ink`} onClick={() => start(team === "cells" ? "germs" : "cells")}>switch teams</button>
              </>
            ) : team ? (
              <>
                <p className="font-display text-4xl">Paused</p>
                <button type="button" className={`${btn} bg-accent text-ink`} onClick={(e) => { e.currentTarget.blur(); setPaused(false); }}>keep playing</button>
              </>
            ) : (
              <>
                <p className="font-display text-4xl leading-none">Pick your team</p>
                <button type="button" className={`${btn} bg-[#fffaf1] text-[#3a1420]`} onClick={() => start("cells")}>White Blood Cells</button>
                <button type="button" className={`${btn} bg-[#7fb23a] text-[#3a1420]`} onClick={() => start("germs")}>Germs</button>
                <p className="font-hand text-2xl font-bold leading-tight">Pop the other team. Fill the bar with your color: blue for cells, green for germs.</p>
              </>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        className="mt-3 w-full touch-none select-none rounded-[22px] border-[5px] border-white bg-primary py-3 font-display text-3xl text-on-primary shadow-lg active:translate-y-1 disabled:opacity-50"
        disabled={!playing || paused}
        onPointerDown={(e) => { e.preventDefault(); punching.current = true; }}
        onPointerUp={stopPunch}
        onPointerLeave={stopPunch}
        onPointerCancel={stopPunch}
        onContextMenu={(e) => e.preventDefault()}
      >
        PUNCH!
      </button>
      <div className="mt-2 flex items-start justify-between gap-3 font-hand text-xl font-bold leading-tight">
        <p>
          <span className="md:hidden">Drag to move. Tap PUNCH!</span>
          <span className="hidden md:inline">Arrow keys to move. Space to punch.</span>
          {team && <span className="block">You are: {TEAM[team]}</span>}
        </p>
        <button type="button" className="shrink-0 underline underline-offset-4" aria-pressed={sound} onClick={(e) => { e.currentTarget.blur(); setSound((s) => !s); }}>
          sound {sound ? "on" : "off"}
        </button>
      </div>
    </div>
  );
}
