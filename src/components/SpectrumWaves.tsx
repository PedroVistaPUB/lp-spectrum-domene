import { useEffect, useRef } from "react";

type Props = { intensity?: number };

/**
 * Fixed full-page "spectrum" background.
 *
 * Performance notes — do not undo these:
 *  - renders at HALF resolution and gets its glow from a CSS blur, because
 *    per-stroke ctx.shadowBlur was what made scrolling stutter;
 *  - capped at 30fps and paused while the tab is hidden;
 *  - quadratic curves keep the lines round without extra sample points.
 */
export default function SpectrumWaves({ intensity = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d", { alpha: true, desynchronized: true } as CanvasRenderingContext2DSettings);
    if (!ctx) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const SCALE = 0.5;
    let w = 0, h = 0, needsDraw = true;

    const resize = () => {
      w = Math.max(1, Math.round(cv.clientWidth * SCALE));
      h = Math.max(1, Math.round(cv.clientHeight * SCALE));
      cv.width = w;
      cv.height = h;
      needsDraw = true;
    };
    resize();

    let scrollY = window.scrollY;
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };
    window.addEventListener("resize", onResize);

    let hidden = document.hidden;
    const onVis = () => { hidden = document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    const LINES = window.innerWidth < 760 ? 12 : 18;
    const lines = Array.from({ length: LINES }, (_, i) => {
      const t = LINES === 1 ? 0.5 : i / (LINES - 1);
      return {
        t,
        color: t < 0.34 ? "#22DFFF" : t < 0.5 ? "#7FE6FF" : t < 0.72 ? "#FF7A2F" : "#22DFFF",
        amp: 0.06 + 0.16 * Math.sin(t * Math.PI),
        freq: 0.9 + t * 1.7,
        speed: 0.16 + t * 0.34,
        phase: t * Math.PI * 2.4,
        alpha: (0.16 + 0.44 * Math.sin(t * Math.PI)) * intensity,
      };
    });

    const FRAME = 1000 / 30;
    let last = -1e9;
    let raf = 0;
    const px: number[] = [];
    const py: number[] = [];

    const draw = (ms: number) => {
      raf = requestAnimationFrame(draw);
      if (hidden) return;
      if (!needsDraw && ms - last < FRAME) return;
      last = ms;
      needsDraw = false;

      const time = reduced ? 0 : ms / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineWidth = 1.4;

      const drift = scrollY * 0.0012;
      const centerY = h * 0.52;
      const SEG = 26;
      const step = (w + 2 * (w / SEG)) / (SEG + 2);

      for (const L of lines) {
        const baseY = centerY + (L.t - 0.5) * h * 0.92;
        px.length = 0;
        py.length = 0;
        for (let i = -1; i <= SEG + 1; i++) {
          const x = i * step - step;
          const u = x / w;
          const uc = u < 0 ? 0 : u > 1 ? 1 : u;
          const env = Math.sin(uc * Math.PI);
          px.push(x);
          py.push(
            baseY +
              Math.sin(u * Math.PI * L.freq * 2 + time * L.speed * 2 + L.phase + drift) * h * L.amp * env +
              Math.sin(u * Math.PI * L.freq * 5.3 - time * L.speed * 1.3 + L.phase) * h * L.amp * 0.28 * env
          );
        }
        ctx.beginPath();
        ctx.strokeStyle = L.color;
        ctx.globalAlpha = L.alpha;
        ctx.moveTo(px[0], py[0]);
        for (let i = 1; i < px.length - 1; i++) {
          ctx.quadraticCurveTo(px[i], py[i], (px[i] + px[i + 1]) / 2, (py[i] + py[i + 1]) / 2);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      window.clearTimeout(resizeTimer);
    };
  }, [intensity]);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[.85] [filter:blur(2px)_saturate(1.15)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, rgba(5,5,6,0) 0%, rgba(5,5,6,.55) 70%, rgba(5,5,6,.8) 100%)",
        }}
      />
    </>
  );
}
