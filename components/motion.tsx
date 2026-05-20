"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { useRef, useEffect, useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/cn";

/* ── FadeUp + StaggerChildren ────────────────────────────────────────── */

type FadeUpProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
};

export function FadeUp({ children, delay = 0, duration = 0.7, distance = 28, className }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: distance }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChildren({
  children,
  staggerDelay = 0.08,
  className,
}: {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: staggerDelay, delayChildren: 0.1 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── TextReveal — line-by-line mask reveal ───────────────────────────── */

type TextRevealProps = {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
  duration?: number;
};

export function TextReveal({ children, as: Tag = "div", className, delay = 0, duration = 1.0 }: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className={cn("overflow-hidden", className)} aria-label={typeof children === "string" ? children : undefined}>
      <motion.div
        initial={reduce ? false : { y: "100%" }}
        animate={inView ? { y: "0%" } : {}}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <Tag className="m-0">{children}</Tag>
      </motion.div>
    </div>
  );
}

/* ── WeightFlipCascade — E4 entrance for H6 hero text ───────────────── */

export function WeightFlipCascade({
  lines,
  className,
}: {
  lines: Array<{ text: string; weight: "light" | "bold" }>;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      {lines.map((l, i) => (
        <div key={i} className="overflow-hidden">
          <motion.span
            initial={reduce ? false : { y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.2 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "block",
              l.weight === "light" ? "font-light italic" : "font-semibold"
            )}
          >
            {l.text}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

/* ── MagneticButton — premium CTA ────────────────────────────────────── */

export function MagneticButton({
  children,
  href,
  className,
  variant = "primary",
  strength = 0.25,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
  variant?: "primary" | "ghost";
  strength?: number;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 18 });
  const sy = useSpring(y, { stiffness: 180, damping: 18 });
  const reduce = useReducedMotion();

  function handleMove(e: MouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }
  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  const styles =
    variant === "primary"
      ? "bg-ink text-cream hover:bg-maroon"
      : "border border-fg/30 text-fg hover:border-fg";

  const Inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={cn(
        "inline-flex items-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.28em] font-medium transition-colors duration-500",
        styles,
        className
      )}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="inline-block"
      >
        {Inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className="inline-block"
    >
      {Inner}
    </button>
  );
}

/* ── NumberCounter ───────────────────────────────────────────────────── */

export function NumberCounter({ to, duration = 2, prefix = "", suffix = "" }: { to: number; duration?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [val, setVal] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);
  return (
    <span ref={ref}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

/* ── CardTiltLayer — tilt on hover (3D) ─────────────────────────────── */

export function CardTiltLayer({ children, className, max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const srx = useSpring(rotX, { stiffness: 180, damping: 22 });
  const sry = useSpring(rotY, { stiffness: 180, damping: 22 });
  const reduce = useReducedMotion();
  function handleMove(e: MouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rotY.set((px - 0.5) * max * 2);
    rotX.set(-(py - 0.5) * max * 2);
  }
  function reset() {
    rotX.set(0);
    rotY.set(0);
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn("relative", className)}
      style={{ transformPerspective: 1200, rotateX: srx, rotateY: sry }}
    >
      {children}
    </motion.div>
  );
}

/* ── ImageRevealMask ────────────────────────────────────────────────── */

export function ImageRevealMask({ src, alt, className, direction = "up" }: { src: string; alt: string; className?: string; direction?: "up" | "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const initial =
    direction === "up"
      ? { clipPath: "inset(100% 0 0 0)" }
      : direction === "left"
      ? { clipPath: "inset(0 100% 0 0)" }
      : { clipPath: "inset(0 0 0 100%)" };
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        initial={reduce ? false : initial}
        animate={inView ? { clipPath: "inset(0 0 0 0)" } : {}}
        transition={{ duration: 1.4, ease: [0.7, 0, 0.3, 1] }}
        className="block w-full h-full object-cover"
      />
    </div>
  );
}

/* ── Marquee ────────────────────────────────────────────────────────── */

export function Marquee({ children, className, speed = 30 }: { children: ReactNode; className?: string; speed?: number }) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="flex whitespace-nowrap" style={{ animation: `marquee ${speed}s linear infinite` }}>
        <div className="flex shrink-0 items-center gap-16 pr-16">{children}</div>
        <div className="flex shrink-0 items-center gap-16 pr-16" aria-hidden>{children}</div>
      </div>
    </div>
  );
}

/* ── ScrollHint ─────────────────────────────────────────────────────── */

export function ScrollHint({ label = "Scroll" }: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.6 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/70"
    >
      <span className="type-eyebrow text-[10px]">{label}</span>
      <motion.span
        className="block w-px h-10 bg-cream/40"
        animate={{ scaleY: [0.4, 1, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top" }}
      />
    </motion.div>
  );
}

/* ── ScrollProgress ──────────────────────────────────────────────────── */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <motion.div
      className="fixed top-0 inset-x-0 h-px bg-fg/60 origin-left z-50"
      style={{ scaleX }}
      aria-hidden
    />
  );
}

/* ── Parallax block ─────────────────────────────────────────────────── */

export function Parallax({ children, className, strength = 80 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

export { AnimatePresence, motion };
