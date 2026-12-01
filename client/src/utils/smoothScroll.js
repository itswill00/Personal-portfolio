import Lenis from "lenis";

let instance = null;

export const initSmoothScroll = () => {
  if (instance) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  instance = new Lenis({
    duration: 1.05,
    easing: (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.15,
    syncTouch: false,
  });

  let rafId;
  const raf = (time) => {
    instance.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(rafId);
    instance.destroy();
    instance = null;
  };
};

export const scrollToTop = (immediate = true) => {
  if (instance) {
    instance.scrollTo(0, { immediate });
    return;
  }
  window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
};
