import { useEffect, useRef, useState } from "react";

/**
 * Custom hook that returns:
 * [ref, shouldAnimate]
 * where shouldAnimate = true only when the element enters view while scrolling down.
 */
export default function useInViewScrollDirection(options = {}) {
  const ref = useRef(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollingDown, setScrollingDown] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollingDown(currentScrollY > lastScrollY);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Animate only if visible + scrolling down
        if (entry.isIntersecting && scrollingDown) {
          setShouldAnimate(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, ...options }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [scrollingDown, options]);

  return [ref, shouldAnimate];
}
