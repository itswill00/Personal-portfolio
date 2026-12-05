import { m } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const AXIS = {
  up: { key: "y", sign: 1 },
  down: { key: "y", sign: -1 },
  left: { key: "x", sign: 1 },
  right: { key: "x", sign: -1 },
};

/**
 * Smooth scroll reveal: translate + opacity only, single tween.
 * No scale (blurs text and fights backdrop-filter cards), no overshoot.
 */
export const ScrollAnimation = ({
  children,
  className,
  direction = "up",
  distance = 24,
  delay = 0,
  duration = 0.6,
}) => {
  const axis = AXIS[direction] || AXIS.up;
  const from = { opacity: 0, [axis.key]: axis.sign * distance };
  const to = { opacity: 1, x: 0, y: 0 };

  return (
    <m.div
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, ease: EASE, delay }}
      className={className}
    >
      {children}
    </m.div>
  );
};
