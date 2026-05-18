import { useRef, useState, type ReactNode } from "react";

export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setT({ rx: (0.5 - y) * 14, ry: (x - 0.5) * 14, mx: x * 100, my: y * 100 });
  };
  const reset = () => setT({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`relative preserve-3d transition-transform duration-200 ease-out ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-60 transition-opacity"
        style={{
          background: `radial-gradient(400px circle at ${t.mx}% ${t.my}%, oklch(0.82 0.18 210 / 0.25), transparent 40%)`,
        }}
      />
      {children}
    </div>
  );
}
