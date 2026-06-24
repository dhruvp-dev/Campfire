export const motion = {
  durations: {
    fast: 0.15,    // 150ms
    normal: 0.25,  // 250ms
    slow: 0.35,    // 350ms
  },
  easings: {
    easeInOut: [0.4, 0, 0.2, 1],
    easeOut: [0, 0, 0.2, 1],
    easeIn: [0.4, 0, 1, 1],
  },
  springs: {
    bounce: {
      type: 'spring',
      stiffness: 350,
      damping: 15,
    },
    gentle: {
      type: 'spring',
      stiffness: 120,
      damping: 14,
    },
  },
  transitions: {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.2, ease: 'easeOut' }
    },
    slideUp: {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -12 },
      transition: { duration: 0.25, ease: 'easeOut' }
    },
    scaleUp: {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.97 },
      transition: { duration: 0.2, ease: 'easeOut' }
    },
  },
} as const;
