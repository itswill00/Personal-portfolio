import { m } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 38 },
  visible: { opacity: 1, y: 0 },
};

export const ScrollAnimation = ({ children, className, delay = 0 }) => (
  <m.div
    variants={variants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    transition={{
      type: "spring",
      stiffness: 95,
      damping: 22,
      mass: 0.85,
      delay,
    }}
    className={className}
  >
    {children}
  </m.div>
);
