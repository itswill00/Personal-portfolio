import { useEffect } from "react";

/**
 * Real "liquid glass": the frosted layer is plain CSS, the refraction comes
 * from an SVG displacement filter fed into backdrop-filter. Chromium is the
 * only engine that renders url() inside backdrop-filter, so the refraction is
 * enabled behind a runtime check and every other browser keeps the frosted
 * fallback (plus rim + sheen), which is the design intent there.
 */
const LiquidGlassFilter = () => {
  useEffect(() => {
    const root = document.documentElement;

    const brands = navigator.userAgentData?.brands ?? [];
    const isChromium =
      brands.some((brand) => brand.brand === "Chromium") ||
      /Chrome\/|Chromium|Edg\//.test(navigator.userAgent);
    const isWide = window.matchMedia("(min-width: 901px)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (isChromium && isWide && finePointer) root.classList.add("is-refracting");

    // Only composite glass that is near the viewport. Offscreen cards keep
    // their markup and colours but skip the expensive backdrop pass.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("glass-on", entry.isIntersecting);
        });
      },
      { rootMargin: "300px 0px" },
    );

    const observed = new WeakSet();
    const scan = () => {
      document.querySelectorAll(".liquid-glass").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
    };

    // Mark active scrolling so the WebGL rays and the aurora can idle for a
    // moment. Nothing visually changes during a scroll, but the compositor
    // stops re-running every glass backdrop at 60fps.
    let scrollTimer;
    const onScroll = () => {
      root.classList.add("is-scrolling");
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => root.classList.remove("is-scrolling"), 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(scrollTimer);
      mo.disconnect();
      io.disconnect();
      root.classList.remove("is-refracting", "is-scrolling");
    };
  }, []);

  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", pointerEvents: "none" }}
    >
      <defs>
        <filter
          id="lg-refract"
          x="-8%"
          y="-8%"
          width="116%"
          height="116%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.012"
            numOctaves="2"
            seed="9"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="1.4" result="soft" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="soft"
            scale="22"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default LiquidGlassFilter;
