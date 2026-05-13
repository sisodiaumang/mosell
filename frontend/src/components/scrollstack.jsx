import { useLayoutEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import "./scrollstack.css";

export const ScrollStackItem = ({ children, itemClassName = "" }) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
);

const ScrollStack = ({
  children,
  className = "",
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = "20%",
  scaleEndPosition = "10%",
  baseScale = 0.85,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete,
}) => {
  const scrollerRef = useRef(null);
  const stackCompletedRef = useRef(false);
  const animationFrameRef = useRef(null);
  const lenisRef = useRef(null);
  const cardsRef = useRef([]);
  const lastTransformsRef = useRef(new Map());
  const isUpdatingRef = useRef(false);

  const calculateProgress = useCallback((scrollTop, start, end) => {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    return (scrollTop - start) / (end - start);
  }, []);

  const parsePercentage = useCallback((value, containerHeight) => {
    if (typeof value === "string" && value.includes("%")) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return parseFloat(value);
  }, []);

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY,
        containerHeight: window.innerHeight,
      };
    } else {
      const scroller = scrollerRef.current;
      return {
        scrollTop: scroller.scrollTop,
        containerHeight: scroller.clientHeight,
      };
    }
  }, [useWindowScroll]);

  const getElementOffset = useCallback(
    (element) => {
      if (useWindowScroll) {
        const rect = element.getBoundingClientRect();
        return rect.top + window.scrollY;
      } else {
        return element.offsetTop;
      }
    },
    [useWindowScroll]
  );

  const updateCardTransforms = useCallback(() => {
    if (!cardsRef.current.length || isUpdatingRef.current) return;
    isUpdatingRef.current = true;

    const { scrollTop, containerHeight } = getScrollData();
    const stackPositionPx = parsePercentage(stackPosition, containerHeight);
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight);

    const endElement = useWindowScroll
      ? document.querySelector(".scroll-stack-end")
      : scrollerRef.current?.querySelector(".scroll-stack-end");
    const endElementTop = endElement ? getElementOffset(endElement) : 0;

    const startColor = { r: 219, g: 226, b: 239 }; // DBE2EF
    const endColor = { r: 63, g: 114, b: 175 };   // 3F72AF
    const lerp = (a, b, t) => a + (b - a) * t;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      const cardTop = getElementOffset(card);
      const triggerStart = cardTop - stackPositionPx - itemStackDistance * i;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinStart = cardTop - stackPositionPx - itemStackDistance * i;
      const pinEnd = endElementTop - containerHeight / 2;

      const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd);
      const targetScale = baseScale + i * itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount ? i * rotationAmount * scaleProgress : 0;

      let blur = 0;
      if (blurAmount) {
        let topCardIndex = 0;
        for (let j = 0; j < cardsRef.current.length; j++) {
          const jCardTop = getElementOffset(cardsRef.current[j]);
          const jTriggerStart = jCardTop - stackPositionPx - itemStackDistance * j;
          if (scrollTop >= jTriggerStart) topCardIndex = j;
        }
        if (i < topCardIndex) {
          const depthInStack = topCardIndex - i;
          blur = Math.max(0, depthInStack * blurAmount);
        }
      }

      let translateY = 0;
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;
      if (isPinned) {
        translateY = scrollTop - cardTop + stackPositionPx + itemStackDistance * i;
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * i;
      }

      const newTransform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100,
      };

      const lastTransform = lastTransformsRef.current.get(i);
      const hasChanged =
        !lastTransform ||
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
        Math.abs(lastTransform.rotation - newTransform.rotation) > 0.1 ||
        Math.abs(lastTransform.blur - newTransform.blur) > 0.1;

      if (hasChanged) {
        card.style.transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale}) rotate(${newTransform.rotation}deg)`;
        card.style.filter = newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : "";

        // Dynamic solid background color
        const t = Math.min(Math.max(scaleProgress, 0), 1);
        const r = Math.round(lerp(startColor.r, endColor.r, t));
        const g = Math.round(lerp(startColor.g, endColor.g, t));
        const b = Math.round(lerp(startColor.b, endColor.b, t));
        card.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

        lastTransformsRef.current.set(i, newTransform);
      }

      if (i === cardsRef.current.length - 1) {
        const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (isInView && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          onStackComplete?.();
        } else if (!isInView && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    });

    isUpdatingRef.current = false;
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    calculateProgress,
    parsePercentage,
    getScrollData,
    getElementOffset,
  ]);

  const handleScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const setupLenis = useCallback(() => {
    const lenisOptions = {
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
      infinite: false,
      wheelMultiplier: 1,
      lerp: 0.1,
      syncTouch: true,
      syncTouchLerp: 0.075,
    };

    let lenis;
    if (useWindowScroll) {
      lenis = new Lenis(lenisOptions);
      lenis.on("scroll", handleScroll);
      const raf = (time) => {
        lenis.raf(time);
        animationFrameRef.current = requestAnimationFrame(raf);
      };
      animationFrameRef.current = requestAnimationFrame(raf);
    } else {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      lenis = new Lenis({
        ...lenisOptions,
        wrapper: scroller,
        content: scroller.querySelector(".scroll-stack-inner"),
      });
      lenis.on("scroll", handleScroll);
      const raf = (time) => {
        lenis.raf(time);
        animationFrameRef.current = requestAnimationFrame(raf);
      };
      animationFrameRef.current = requestAnimationFrame(raf);
    }

    lenisRef.current = lenis;
    return lenis;
  }, [handleScroll, useWindowScroll]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const cards = Array.from(
      useWindowScroll
        ? document.querySelectorAll(".scroll-stack-card")
        : scroller.querySelectorAll(".scroll-stack-card")
    );
    cardsRef.current = cards;

    // Set dynamic bottom padding based on number of cards but clamp it
    const inner = scroller.querySelector(".scroll-stack-inner");
    const containerHeight = useWindowScroll ? window.innerHeight : scroller.clientHeight;
    const computedExtra = cards.length * (itemDistance + itemStackDistance);

    // Prevent the stack from growing unbounded: allow extra space up to a reasonable limit.
    // Adjust the multiplier (1.5) or minimumAllowed (800) as needed for your layout.
    const maxAllowedExtra = Math.max(containerHeight * 1.5, 800);
    const paddingBottom = Math.min(computedExtra + 100, maxAllowedExtra + 100);

    if (inner) {
      inner.style.paddingBottom = `${paddingBottom}px`;
      // Ensure inner doesn't collapse smaller than the container height
      inner.style.minHeight = `${containerHeight}px`;
    }
    // Remove cards that are buried deeper than 3 by animating them upward out of the stack
    const leavingSet = new Set();

    const updateLeaving = () => {
        if (!cardsRef.current.length) return;

        const { scrollTop, containerHeight } = getScrollData();
        const stackPositionPx = parsePercentage(stackPosition, containerHeight);

        // compute topCardIndex (last card that has started stacking)
        let topCardIndex = 0;
        for (let j = 0; j < cardsRef.current.length; j++) {
            const jCard = cardsRef.current[j];
            if (!jCard) continue;
            const jCardTop = getElementOffset(jCard);
            const jTriggerStart = jCardTop - stackPositionPx - itemStackDistance * j;
            if (scrollTop >= jTriggerStart) topCardIndex = j;
        }

        // iterate a copy because we may remove items from DOM during the loop
        Array.from(cardsRef.current).forEach((card, i) => {
            if (!card || card.dataset.leaving) return;

            const depthAbove = topCardIndex - i;
            if (depthAbove > 3) {
                card.dataset.leaving = "1";
                leavingSet.add(card);

                // snapshot sizes/position
                const rect = card.getBoundingClientRect();
                const scroller = scrollerRef.current;
                const leaveDistance = Math.max(containerHeight, 300) + depthAbove * 20;
                const transitionDuration = 600;

                // prepare card to animate out of flow while keeping visual position
                if (useWindowScroll || !scroller) {
                    // position relative to viewport
                    card.style.position = "fixed";
                    card.style.left = `${rect.left}px`;
                    card.style.top = `${rect.top}px`;
                    card.style.width = `${rect.width}px`;
                    card.style.zIndex = 9999;
                } else {
                    // position relative to scroller
                    const scrollerRect = scroller.getBoundingClientRect();
                    const offsetTop = rect.top - scrollerRect.top + scroller.scrollTop;
                    card.style.position = "absolute";
                    card.style.left = "0";
                    card.style.top = `${offsetTop}px`;
                    card.style.width = "100%";
                    card.style.zIndex = 9999;
                }

                // ensure smooth animation and visibility transition
                card.style.transition = `transform ${transitionDuration}ms ease, opacity ${transitionDuration}ms ease`;
                // force reflow so transition applies from current position
                void card.offsetHeight;

                // animate upward + fade out
                card.style.transform = `translate3d(0, ${-leaveDistance}px, 0)`;
                card.style.opacity = "0";

                // cleanup after animation: remove element from DOM and from active lists so transforms stop affecting it
                const cleanup = () => {
                    if (card.parentNode) card.parentNode.removeChild(card);
                    cardsRef.current = cardsRef.current.filter((c) => c !== card);
                    lastTransformsRef.current.forEach((_, key) => {
                        // keys may have shifted; just clear stale entries
                        if (!cardsRef.current[key]) lastTransformsRef.current.delete(key);
                    });
                    leavingSet.delete(card);
                };

                // prefer transitionend but fallback to timeout
                const handleTransitionEnd = (e) => {
                    if (e.propertyName === "transform" || e.propertyName === "opacity") {
                        card.removeEventListener("transitionend", handleTransitionEnd);
                        cleanup();
                    }
                };
                card.addEventListener("transitionend", handleTransitionEnd);

                // safety remove after duration + small buffer
                setTimeout(() => {
                    if (card.dataset.leaving) cleanup();
                }, transitionDuration + 100);
            }
        });
    };

    // attach leaving updater to scroll events produced by Lenis (or call once immediately)
    const attachLeavingListener = () => {
        // Try to hook into Lenis if present
        const lenis = lenisRef.current;
        if (lenis && typeof lenis.on === "function") {
            lenis.on("scroll", updateLeaving);
        } else {
            // fallback: window/scroller native scroll
            const scroller = scrollerRef.current;
            const target = useWindowScroll ? window : scroller;
            if (target && typeof target.addEventListener === "function") {
                target.addEventListener("scroll", updateLeaving, { passive: true });
            }
        }
    };

    // call once now and ensure listener is attached after Lenis is created
    // (setupLenis will be called later in this effect)
    attachLeavingListener();
    cards.forEach((card, i) => {
      if (i < cards.length - 1) card.style.marginBottom = `${itemDistance}px`;
      card.style.willChange = "transform, filter, background-color";
      card.style.transformOrigin = "top center";
      card.style.backfaceVisibility = "hidden";
      card.style.transform = "translateZ(0)";
      card.style.position = "relative";
    });

    setupLenis();
    updateCardTransforms();

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (lenisRef.current) lenisRef.current.destroy();
      stackCompletedRef.current = false;
      cardsRef.current = [];
      lastTransformsRef.current.clear();
      isUpdatingRef.current = false;
    };
  }, [
    itemDistance,
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    setupLenis,
    updateCardTransforms,
  ]);

  return (
    <div
      className={`scroll-stack-scroller ${className}`.trim()}
      ref={scrollerRef}
    >
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;
