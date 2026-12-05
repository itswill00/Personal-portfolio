import { m } from "framer-motion";

const DIR_MAP = {
  up: { y: 1 },
  down: { y: -1 },
  left: { x: 1 },
  right: { x: -1 },
};

/**
 * Scroll-triggered reveal with configurable direction, distance and stagger.
 *
 * @param {string}  direction  "up" | "down" | "left" | "right"
 * @param {number}  distance   px to travel (default 36)
 * @param {number}  delay       seconds before start
 * @param {number}  stagger     seconds between children (requires framer-motion children)
 * @param {boolean} once        play only once (default true)
 * @param {boolean} spring      use spring physics (default true)
 */
export const ScrollAnimation = ({
  children,
  className,
  direction = "up",
  distance = 36,
  delay = 0,
  stagger = 0,
  once = true,
  spring = true,
}) => {
  const axis = DIR_MAP[direction] || DIR_MAP.up;
  const hiddenOffset = {};
  if (axis.x) hiddenOffset.x = axis.x * distance;
  if (axis.y) hiddenOffset.y = axis.y * distance;

  const itemVariants = {
    hidden: { opacity: 0, ...hiddenOffset },
    visible: { opacity: 1, x: 0, y: 0 },
  };

  const containerVariants = stagger
    ? {
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }
    : undefined;

  const transition = spring
    ? {
        type: "spring",
        stiffness: 95,
        damping: 22,
        mass: 0.85,
        delay,
      }
    : {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay,
      };

  if (stagger) {
    return (
      <m.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-80px" }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      transition={transition}
      className={className}
    >
      {children}
    </m.div>
  );
};
