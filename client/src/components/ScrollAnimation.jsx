import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 42, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const ScrollAnimation = ({ children, className, delay = 0 }) => (
  <motion.div
    variants={variants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    transition={{
      type: "spring",
      stiffness: 90,
      damping: 22,
      mass: 0.9,
      delay,
      filter: { duration: 0.6, ease: "easeOut" },
    }}
    className={className}
  >
    {children}
  </motion.div>
);
