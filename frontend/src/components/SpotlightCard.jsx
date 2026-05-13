// src/components/SpotlightCard.jsx
import React, { useRef, useEffect } from 'react';
import { useTheme } from './ThemeContext'; // Ensure this path is correct

const SpotlightCard = ({ children, className = '' }) => {
  const cardRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Define the spotlight color based on the current theme
    const spotlightColor = theme === 'dark'
      ? 'rgba(219, 226, 239, 0.1)' // A subtle light glow for dark mode
      : 'rgba(63, 114, 175, 0.15)'; // A subtle blue glow for light mode
    
    // Set the color as a CSS variable on the card
    card.style.setProperty('--spotlight-color', spotlightColor);

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set the mouse position as CSS variables
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };

    card.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (card) {
        card.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [theme]); // Rerun this effect if the theme changes

  return (
    <div
      ref={cardRef}
      className={`
        relative group overflow-hidden rounded-lg p-6 bg-white dark:bg-darker-blue 
        transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl
        
        /* This is the spotlight effect using Tailwind's 'before:' pseudo-element */
        before:absolute before:inset-0
        before:bg-[radial-gradient(300px_circle_at_var(--mouse-x)_var(--mouse-y),_var(--spotlight-color),_transparent_80%)]
        before:opacity-0 group-hover:before:opacity-100
        before:transition-opacity before:duration-300 before:z-0
        
        ${className}
      `}
    >
      {/* This wrapper ensures the content (text, buttons) always appears ON TOP of the spotlight */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default SpotlightCard;