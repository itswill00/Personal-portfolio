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
    const brands = navigator.userAgentData?.brands ?? [];
    const isChromium =
      brands.some((brand) => brand.brand === "Chromium") ||
      /Chrome\/|Chromium|Edg\//.test(navigator.userAgent);

    if (!isChromium) return undefined;

    const root = document.documentElement;
    root.classList.add("is-refracting");
    return () => root.classList.remove("is-refracting");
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
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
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
            scale="26"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default LiquidGlassFilter;
