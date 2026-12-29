import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="athar-scroll-progress-track"
      aria-hidden="true"
      data-testid="scroll-progress-track"
    >
      <motion.div
        className="athar-scroll-progress-bar"
        style={{ scaleX }}
        data-testid="scroll-progress-bar"
      />
    </div>
  );
};
