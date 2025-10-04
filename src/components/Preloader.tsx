import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const innerBarsRef = useRef<HTMLDivElement[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile for responsive animations
  // scale factor applied to the text when swapping to NAMASTE so it always fits on narrow screens
  const fitTextToContainer = (selector: string) => {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (!el) return;
    const parent = el.parentElement as HTMLElement | null;
    if (!parent) return;
    
    // reset any previous scaling
    el.style.transform = "translateY(0) scale(1)";
    el.style.whiteSpace = "nowrap";
    
    // Get viewport width and use aggressive scaling for mobile
    const viewportWidth = window.innerWidth;
    const parentWidth = parent.clientWidth - 40; // more padding
    
    // Force smaller font size on mobile first
    if (viewportWidth < 640) {
      el.style.fontSize = "1.75rem"; // Bigger for mobile
    } else if (viewportWidth < 768) {
      el.style.fontSize = "2.25rem";
    }
    
    // Then measure and scale if still too wide
    setTimeout(() => {
      const naturalWidth = el.scrollWidth;
      if (naturalWidth > parentWidth) {
        const scale = Math.min(0.8, parentWidth / naturalWidth); // Cap at 0.8 scale
        el.style.transform = `translateY(0) scale(${scale})`;
        el.style.transformOrigin = 'center';
      }
    }, 5);
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const innerBars = innerBarsRef.current;
    let increment = 0;

    const animateBars = () => {
      // Loop through the first two inner bars (based on the current increment)
      for (let i = 0; i < 2; i++) {
        // Generate a random width between 0 and 100%
        const randomWidth = Math.floor(Math.random() * 101);
        // Animate the width of the current inner bar to the random width
        gsap.to(innerBars[i + increment], {
          width: `${randomWidth}%`,
          duration: isMobile ? 0.3 : 0.2,
          ease: "power1.out"
        });
      }

      // Set a timeout to animate the inner bars back to 100% width
      setTimeout(() => {
        // Loop through the first two inner bars (based on the current increment)
        for (let i = 0; i < 2; i++) {
          // Animate the width of the current inner bar back to 100%
          gsap.to(innerBars[i + increment], {
            width: "100%",
            duration: isMobile ? 0.3 : 0.2,
            ease: "power1.out"
          });
        }
        // Increment the counter by 2 to move to the next two inner bars
        increment += 2;
        // Check if there are more inner bars to animate
        if (increment < innerBars.length) {
          // If there are more, call the animateBars function again
          animateBars();
        } else {
          // Setting the animation to hide preloader and show site content
          const preloaderTl = gsap.timeline();

          // First, change the text from KRIFA to NAMASTE
          preloaderTl.to(".site-name span", {
            opacity: 0,
            y: -10,
            duration: isMobile ? 0.4 : 0.3,
            ease: "power2.inOut",
            onComplete: () => {
              // Change the text content
              const textElement = document.querySelector(".site-name span");
              if (textElement) {
                textElement.textContent = "NAMASTE";
                // ensure it fits before fading it back in
                // small timeout to let DOM update widths
                setTimeout(() => fitTextToContainer('.site-name span'), 10);
              }
            }
          });

          preloaderTl.to(".site-name span", {
            opacity: 1,
            y: 0,
            duration: isMobile ? 0.4 : 0.3,
            ease: "power2.inOut"
          });

          preloaderTl.to(overlayRef.current, {
            x: "0%",
            duration: isMobile ? 1.2 : 1.0,
            ease: "power2.inOut"
          }, "-=0.1");

          preloaderTl.to(preloaderRef.current, {
            opacity: 0,
            duration: isMobile ? 1.0 : 0.8,
            ease: "power2.inOut",
            onComplete: () => {
              setIsVisible(false);
              onComplete();
            }
          }, "-=0.6");
        }
      }, isMobile ? 250 : 200);
    };

    // Start animation after a delay
    const timer = setTimeout(() => {
      // Fade in the text first
      gsap.fromTo(".site-name span", 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: isMobile ? 1.0 : 0.8, ease: "power2.out" }
      );
      
      // Then start the bar animation
      setTimeout(() => {
        animateBars();
      }, isMobile ? 400 : 300);
    }, isMobile ? 600 : 500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      ref={preloaderRef}
      className="preloader fixed inset-0 z-50"
      style={{
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        backgroundColor: '#000',
        zIndex: 50,
        fontFamily: '"Poppins", serif'
      }}
    >
      <div className="site-name absolute inset-0 flex items-center justify-center z-10 px-2 sm:px-4 md:px-6 lg:px-8">
        <span 
          className="font-bold sm:font-black uppercase tracking-tight text-white opacity-0 text-center leading-tight max-w-full overflow-hidden" 
          style={{ 
            fontFamily: '"Inter", sans-serif',
            fontSize: 'clamp(2rem, 8vw, 8rem)',
            maxWidth: '85vw'
          }}
        >
          KRIFA
        </span>
      </div>

      <div className="preloader-gutters absolute inset-0 z-20 flex">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="bar flex-1 relative bg-transparent">
            <div
              ref={(el) => {
                if (el) innerBarsRef.current[index] = el;
              }}
              className="inner-bar absolute top-0 left-0 w-0 h-full bg-white"
            />
          </div>
        ))}
      </div>

      <div
        ref={overlayRef}
        className="preloader-overlay absolute inset-0 z-30 bg-black"
        style={{
          transform: 'translateX(-100%)',
          backgroundColor: '#000'
        }}
      />
    </div>
  );
};

export default Preloader;
