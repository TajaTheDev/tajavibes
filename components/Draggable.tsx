"use client";
import { useRef, useState } from "react";

// Lets pinboard items be nudged around with a mouse. Touch screens scroll normally.
export default function Draggable({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const start = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);

  return (
    <div
      className={`${className} md:cursor-grab md:active:cursor-grabbing`}
      style={{ ...style, translate: `${pos.x}px ${pos.y}px` }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        start.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false };
      }}
      onPointerMove={(e) => {
        const s = start.current;
        if (!s) return;
        const dx = e.clientX - s.x, dy = e.clientY - s.y;
        if (!s.moved && Math.hypot(dx, dy) < 6) return;
        if (!s.moved) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        s.moved = true;
        setPos({ x: s.px + dx, y: s.py + dy });
      }}
      onPointerUp={() => {
        if (start.current?.moved) {
          justDragged.current = true;
          setTimeout(() => (justDragged.current = false), 0);
        }
        start.current = null;
      }}
      onClickCapture={(e) => {
        if (justDragged.current) e.preventDefault();
      }}
    >
      {children}
    </div>
  );
}
