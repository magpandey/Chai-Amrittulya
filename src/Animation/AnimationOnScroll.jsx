import React from 'react';
//eslint-disable-next-line
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { fadeInUp } from './variants';

const AnimateOnScroll = ({
  children,
  variant = fadeInUp,
  threshold = 0.1,          // lower threshold for mobile
  rootMargin = '0px 0px -50px 0px', // start animation slightly before element comes into view
  className = '',
  once = true,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const { ref, inView } = useInView({
    triggerOnce: once,
    threshold,
    rootMargin,
  });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variant}
      className={className}
      // No extra CSS that might clip content
    >
      {children}
    </motion.div>
  );
};

export default AnimateOnScroll;