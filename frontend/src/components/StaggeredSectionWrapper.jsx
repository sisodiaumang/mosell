// src/components/StaggeredSectionWrapper.js
import React from 'react';
import { motion } from 'framer-motion';

// Parent container variants to orchestrate children animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // Time delay between each child animating in
      ease: [0.6, 0.05, -0.01, 0.9],
    },
  },
};

// Child item variants
export const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, 0.05, -0.01, 0.9],
    },
  },
};

const StaggeredSectionWrapper = ({ children, className }) => {
  return (
    <motion.section
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  );
};

export default StaggeredSectionWrapper;