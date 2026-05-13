import React, { useState, useEffect, useRef, memo } from "react";
import { Vortex } from "./ui/shadcn-io/vortex";

// Component containing the animation logic for non-Firefox browsers
const VortexAnimation = () => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Dynamically set particle count for mobile vs. desktop
  const particleCount = window.innerWidth < 768 ? 50 : 550;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (containerRef.current) {
            observer.unobserve(containerRef.current);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full mx-auto h-[45rem] overflow-hidden">
      {isVisible && (
        <Vortex
          backgroundColor="black"
          rangeY={800}
          particleCount={particleCount}
          baseHue={120}
          className="flex items-center flex-col justify-center px-2 md:px-10 py-4 w-full h-[60rem]"
        >
          <h2 className="text-white text-2xl md:text-6xl font-bold text-center">
            Full Screen Vortex
          </h2>
          <p className="text-white text-sm md:text-2xl max-w-xl mt-6 text-center">
            Green-tinted vortex with optimized particle count for better performance
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition duration-200 rounded-lg text-white shadow-[0px_2px_0px_0px_#FFFFFF40_inset]">
              Explore
            </button>
            <button className="px-4 py-2 text-white">Documentation</button>
          </div>
        </Vortex>
      )}
    </div>
  );
};


// Main component that decides what to render
const Background = memo(() => {
  const [isFirefox, setIsFirefox] = useState(false);

  useEffect(() => {
    // We check this in useEffect to avoid server-side rendering (SSR) issues
    setIsFirefox(navigator.userAgent.toLowerCase().includes("firefox"));
  }, []);

  // If it's Firefox, render a simple, static background with the same content
  if (isFirefox) {
    return (
      <div className="w-full mx-auto h-screen overflow-hidden bg-black flex items-center flex-col justify-center px-2 md:px-10 py-4">
        <h2 className="text-white text-2xl md:text-6xl font-bold text-center">
          Full Screen Vortex
        </h2>
        <p className="text-white text-sm md:text-2xl max-w-xl mt-6 text-center">
          Green-tinted vortex with optimized particle count for better performance
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition duration-200 rounded-lg text-white shadow-[0px_2px_0px_0px_#FFFFFF40_inset]">
            Explore
          </button>
          <button className="px-4 py-2 text-white">Documentation</button>
        </div>
      </div>
    );
  }

  // For all other browsers, render the full animation component
  return <VortexAnimation />;
});

Background.displayName = "Background";

export default Background;