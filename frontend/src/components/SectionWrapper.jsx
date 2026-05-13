// src/components/SectionWrapper.js
import React from 'react';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, className, direction = 'left' }) => {
  const sectionVariants = {
    hiddenLeft: { opacity: 0, x: -100 },
    hiddenRight: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: [0.6, 0.05, -0.01, 0.9] }
    }
  };

  return (
    <motion.section
      className={className}
      variants={sectionVariants}
      initial={direction === 'right' ? 'hiddenRight' : 'hiddenLeft'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;