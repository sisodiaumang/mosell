import { useState, useEffect } from 'react';

/**
 * A custom hook to determine if the screen width is mobile-sized.
 * @param {number} breakpoint - The width in pixels to consider the mobile breakpoint (default: 768px).
 * @returns {boolean} - True if the screen width is less than the breakpoint.
 */
export const useIsMobile = (breakpoint = 768) => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < breakpoint);

    useEffect(() => {
        // Handler to call on window resize
        const handleResize = () => {
            setIsMobile(window.innerWidth < breakpoint);
        };

        // Add event listener
        window.addEventListener('resize', handleResize);

        // Call handler right away so state gets updated with initial window size
        handleResize();

        // Remove event listener on cleanup
        return () => window.removeEventListener('resize', handleResize);
    }, [breakpoint]); // Only re-run effect if breakpoint changes

    return isMobile;
};