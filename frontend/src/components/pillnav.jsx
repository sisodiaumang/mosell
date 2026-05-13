// src/components/PillNav.jsx
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { useTheme } from './ThemeContext'; // Ensure this path is correct

// Helper to get computed style property from a dummy element,
// which will respect CSS variables and current theme.
// This function needs access to the DOM, so it's run inside useEffect or after mount.
const getHslVar = (varName, fallbackValue) => {
  if (typeof window === 'undefined') return fallbackValue;
  const root = window.document.documentElement;
  const computedStyle = window.getComputedStyle(root);
  const hsl = computedStyle.getPropertyValue(varName).trim();
  return hsl ? `hsl(${hsl})` : fallbackValue;
};


const PillNav = ({
  logo,
  logoAlt = 'Logo',
  items,
  activeHref = '/',
  className = '',
  ease = 'power3.easeOut',
  onMobileMenuClick,
  initialLoadAnimation = false
}) => {
  const { theme } = useTheme();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navItemsRef = useRef(null);
  const logoRef = useRef(null);

  // Use refs to store dynamically computed colors for GSAP
  const pillActiveColorRef = useRef('');
  const pillTextColorRef = useRef('');
  const hoveredPillTextColorRef = useRef('');
  const mobileMenuBgRef = useRef('');
  const hamburgerLineColorRef = useRef('');


  useEffect(() => {
    // Dynamically resolve colors when theme changes or on mount
    pillActiveColorRef.current = getHslVar('--primary-hsl', 'rgb(63, 114, 175)'); // bg-primary
    pillTextColorRef.current = getHslVar('--foreground-hsl', '#000000'); // text-foreground
    hoveredPillTextColorRef.current = getHslVar('--primary-foreground-hsl', '#ffffff'); // text-primary-foreground
    mobileMenuBgRef.current = getHslVar('--card-hsl', '#ffffff'); // bg-card
    hamburgerLineColorRef.current = getHslVar('--primary-foreground-hsl', '#ffffff'); // bg-primary-foreground

    const layout = () => {
      circleRefs.current.forEach(circle => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
          backgroundColor: pillActiveColorRef.current // Use resolved color for hover circle
        });

        const label = pill.querySelector('.pill-label');
        const white = pill.querySelector('.pill-label-hover');

        if (label) gsap.set(label, { y: 0, color: pillTextColorRef.current }); // Set initial color
        if (white) gsap.set(white, { y: h + 12, opacity: 0, color: hoveredPillTextColorRef.current }); // Set initial color

        const index = circleRefs.current.indexOf(circle);
        if (index === -1) return;

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease, overwrite: 'auto' }, 0);

        if (label) {
          tl.to(label, { y: -(h + 8), duration: 2, ease, overwrite: 'auto' }, 0);
        }

        if (white) {
          gsap.set(white, { y: Math.ceil(h + 100), opacity: 0 }); // Ensure initial opacity 0
          tl.to(white, { y: 0, opacity: 1, duration: 2, ease, overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();

    const onResize = () => layout();
    window.addEventListener('resize', onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    const menu = mobileMenuRef.current;
    if (menu) {
      // Set initial background for mobile menu immediately
      gsap.set(menu, { visibility: 'hidden', opacity: 0, scaleY: 1, backgroundColor: mobileMenuBgRef.current });
    }

    if (initialLoadAnimation) {
      const logoElement = logoRef.current;
      const navItems = navItemsRef.current;

      if (logoElement) {
        gsap.set(logoElement, { scale: 0 });
        gsap.to(logoElement, {
          scale: 1,
          duration: 0.6,
          ease
        });
      }

      if (navItems) {
        gsap.set(navItems, { width: 0, overflow: 'hidden' });
        gsap.to(navItems, {
          width: 'auto',
          duration: 0.6,
          ease,
          onComplete: () => gsap.set(navItems, { overflow: 'visible' })
        });
      }
    }

    return () => window.removeEventListener('resize', onResize);
  }, [items, ease, initialLoadAnimation, theme]); // Added theme to dependencies to re-run layout() on theme change

  const handleEnter = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease,
      overwrite: 'auto'
    });
  };

  const handleLeave = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, {
      duration: 0.2,
      ease,
      overwrite: 'auto'
    });
  };

  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);

    const hamburger = hamburgerRef.current;
    const menu = mobileMenuRef.current;

    if (hamburger) {
      const lines = hamburger.querySelectorAll('.hamburger-line');
      // Set line colors dynamically for GSAP (though Tailwind classes handle this for static)
      gsap.to(lines, { backgroundColor: hamburgerLineColorRef.current, duration: 0.3, ease });

      if (newState) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.3, ease });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease });
      }
    }

    if (menu) {
      // Ensure GSAP explicitly sets the background color when opening/closing
      gsap.set(menu, { backgroundColor: mobileMenuBgRef.current });

      if (newState) {
        gsap.set(menu, { visibility: 'visible' });
        gsap.fromTo(
          menu,
          { opacity: 0, y: 10, scaleY: 1 },
          {
            opacity: 1,
            y: 0,
            scaleY: 1,
            duration: 0.3,
            ease,
            transformOrigin: 'top center'
          }
        );
      } else {
        gsap.to(menu, {
          opacity: 0,
          y: 10,
          scaleY: 1,
          duration: 0.2,
          ease,
          transformOrigin: 'top center',
          onComplete: () => {
            gsap.set(menu, { visibility: 'hidden' });
          }
        });
      }
    }

    onMobileMenuClick?.();
  };

  const isExternalLink = href =>
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('//') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#');

  const isRouterLink = href => href && !isExternalLink(href);

  return (
    <div className="relative z-50 top-0">
      <nav
        className={`flex items-center box-border max-w-max mx-auto h-[42px] ${className}
                    max-md:w-full max-md:justify-between max-md:px-4 max-md:bg-transparent`}
        aria-label="Primary"
      >
        {logo && (
          <div ref={logoRef} className="mr-4">
            <img src={logo} alt={logoAlt} className="h-[36px] w-auto" />
          </div>
        )}

        <div className="relative flex items-center h-[42px] rounded-full bg-light-blue-gray dark:bg-darkest-blue max-md:hidden" ref={navItemsRef}>
          <ul className="list-none flex items-stretch gap-[3px] m-0 p-[3px] h-full" role="menubar">
            {items.map((item, i) => (
              <li key={item.href || `item-${i}`} role="none" className="flex h-full">
                {isRouterLink(item.href) ? (
                  <Link
                    role="menuitem"
                    to={item.href}
                    className={`relative inline-flex items-center justify-center h-full px-[18px] text-[16px] font-semibold
                                rounded-full box-border whitespace-nowrap cursor-pointer overflow-hidden leading-none
                                bg-light-blue-gray text-foreground dark:bg-muted dark:text-foreground
                                ${activeHref === item.href ? 'bg-white' : ''}`}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                  >
                    <span
                      className="hover-circle absolute left-1/2 bottom-0 rounded-full z-10 block pointer-events-none will-change-transform"
                      aria-hidden="true"
                      ref={el => {
                        circleRefs.current[i] = el;
                      }}
                    />
                    <span className="label-stack relative inline-block leading-none z-20">
                      <span className="pill-label relative inline-block leading-none z-20 will-change-transform">{item.label}</span>
                      <span className="pill-label-hover absolute left-0 top-0 z-30 inline-block will-change-transform opacity-0" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                    {activeHref === item.href && (
                      <span className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full z-40 bg-primary dark:bg-primary"></span>
                    )}
                  </Link>
                ) : (
                  <a
                    role="menuitem"
                    href={item.href}
                    className={`relative inline-flex items-center justify-center h-full px-[18px] text-[16px] font-semibold
                                rounded-full box-border whitespace-nowrap cursor-pointer overflow-hidden leading-none
                                bg-light-blue-gray text-foreground dark:bg-muted dark:text-foreground
                                ${activeHref === item.href ? 'bg-white' : ''}`}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                  >
                    <span
                      className="hover-circle"
                      aria-hidden="true"
                      ref={el => {
                        circleRefs.current[i] = el;
                      }}
                    />
                    <span className="label-stack relative inline-block leading-none z-20">
                      <span className="pill-label relative inline-block leading-none z-20 will-change-transform">{item.label}</span>
                      <span className="pill-label-hover absolute left-0 top-0 z-30 inline-block will-change-transform opacity-0" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                    {activeHref === item.href && (
                      <span className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full z-40 bg-primary dark:bg-primary"></span>
                    )}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <button
          className="md:hidden w-[42px] h-[42px] rounded-full border-none flex flex-col items-center justify-center gap-1 cursor-pointer p-0 relative bg-primary dark:bg-primary"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          ref={hamburgerRef}
        >
          <span className="hamburger-line block w-4 h-[2px] bg-primary-foreground dark:bg-primary-foreground rounded-sm transition-all duration-75 ease-in transform-origin-center" />
          <span className="hamburger-line block w-4 h-[2px] bg-primary-foreground dark:bg-primary-foreground rounded-sm transition-all duration-75 ease-in transform-origin-center" />
        </button>
      </nav>

      <div
        className="md:hidden absolute top-[3em] left-4 right-4 rounded-[27px] shadow-lg z-[998] opacity-0 transform-origin-top-center invisible"
        ref={mobileMenuRef}
      >
        <ul className="list-none m-0 p-[3px] flex flex-col gap-[3px]">
          {items.map((item, i) => (
            <li key={item.href || `mobile-item-${i}`}>
              {isRouterLink(item.href) ? (
                <Link
                  to={item.href}
                  className={`block py-3 px-4 text-[16px] font-medium rounded-full transition-all duration-200 ease-in
                              ${activeHref === item.href ? ' bg-blue text-primary-foreground dark:bg-primary dark:text-primary-foreground' : 'bg-card text-foreground dark:bg-input dark:text-foreground hover:bg-primary hover:text-primary-foreground dark:hover:bg-primary dark:hover:text-primary-foreground'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className={`block py-3 px-4 text-[16px] font-medium rounded-full transition-all duration-200 ease-in
                              ${activeHref === item.href ? 'is-active bg-blue text-primary-foreground dark:bg-primary dark:text-primary-foreground' : 'bg-card text-foreground dark:bg-input dark:text-foreground hover:bg-primary hover:text-primary-foreground dark:hover:bg-primary dark:hover:text-primary-foreground'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PillNav;