// src/components/GlassCard.jsx
import React, { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

const GlassCard = ({ children, className = '' }) => {
  const tiltRef = useRef(null);

  useEffect(() => {
    const element = tiltRef.current;
    if (element) {
      VanillaTilt.init(element, {
        max: 15,          // Max tilt rotation (degrees)
        speed: 400,       // Speed of the enter/exit transition
        glare: true,      // If it should have a "glare" effect
        "max-glare": 0.5, // The glare opacity (1 = 100%, 0.5 = 50%)
        perspective: 1000, // Tilt perspective
        scale: 1.05       // How much the card scales up on hover
      });
    }

    // Cleanup function to destroy the instance
    return () => {
      if (element && element.vanillaTilt) {
        element.vanillaTilt.destroy();
      }
    };
  }, []); // Empty array ensures this runs only once

  return (
    <div
      ref={tiltRef}
      className={`
        relative p-6 rounded-lg
        bg-white/10 dark:bg-darker-blue/50
        backdrop-blur-sm
        border border-white/20 dark:border-light-blue-gray/20
        transform-style-3d
        transition-all duration-300
        ${className}
      `}
    >
      {/* This ensures the content has the correct 3D perspective */}
      <div style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
    </div>
  );
};

export default GlassCard;