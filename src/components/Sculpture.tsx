import { useEffect, useRef, useState } from "react";

import { createMercury } from "./mercury";

export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = canvas.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const light = new Image();
    let renderer: ReturnType<typeof createMercury>;
    let visible = false;
    let elapsed = 0;
    let last = 0;
    let frame = 0;

    function tick(now: number) {
      if (last) elapsed += Math.min(now - last, 80);
      last = now;
      if (!renderer) return;
      renderer.draw(elapsed);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!motion.matches || !visible || document.hidden) return;
      if (!light.src) {
        light.src = "/waves/silver.webp";
        return;
      }
      if (!light.naturalWidth) return;
      renderer ??= createMercury(element, light);
      if (!renderer) return;
      renderer.draw(elapsed);
      setReady(true);
      frame = requestAnimationFrame(tick);
    }

    function reset() {
      cancelAnimationFrame(frame);
      renderer?.dispose();
      renderer = undefined;
    }

    function preferenceChanged() {
      if (motion.matches) sync();
      else {
        reset();
        setReady(false);
      }
    }

    function lost(event: Event) {
      event.preventDefault();
      reset();
      setReady(false);
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const pixels = Math.min(1440, Math.ceil(Math.min(width, height) * devicePixelRatio));
      if (!pixels || pixels === element.width) return;
      element.width = element.height = pixels;
      renderer?.draw(elapsed);
    });
    light.onload = sync;
    visibility.observe(element);
    size.observe(element);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", preferenceChanged);
    element.addEventListener("webglcontextlost", lost);
    element.addEventListener("webglcontextrestored", sync);
    return () => {
      light.onload = null;
      visibility.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preferenceChanged);
      element.removeEventListener("webglcontextlost", lost);
      element.removeEventListener("webglcontextrestored", sync);
      reset();
    };
  }, []);

  return (
    <div className="sculpture" data-ready={ready}>
      <img src="/waves/3.webp" alt="" width="1720" height="1720" fetchPriority="high"
        srcSet={import.meta.env.PROD ? "/waves/3-480.webp 480w, /waves/3-800.webp 800w, /waves/3-1200.webp 1200w, /waves/3.webp 1720w" : undefined}
        sizes="(max-width: 800px) 90vw, min(52vw, 960px)" decoding="async" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
