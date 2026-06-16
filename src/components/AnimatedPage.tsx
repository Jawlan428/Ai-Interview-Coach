import { motion } from "framer-motion";

const variants = {
  initial: { opacity: 0, y: 16, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit:    { opacity: 0, y: -16, filter: "blur(4px)" },
};

const AnimatedPage = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    variants={variants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
    style={{ width: "100%" }}
  >
    {children}
  </motion.div>
);

export default AnimatedPage;
