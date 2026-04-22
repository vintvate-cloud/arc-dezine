import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
  /** Real preload progress 0–100 from centralized loader */
  assetProgress?: number;
  /** Whether all assets are fully loaded */
  assetsReady?: boolean;
}

const Preloader = ({ onComplete, assetProgress = 0, assetsReady = false }: PreloaderProps) => {
  const [displayProgress, setDisplayProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const panelTopRef = useRef<HTMLDivElement>(null);
  const panelBottomRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);

  // Track whether the minimum visual animation has completed
  const minTimePassedRef = useRef(false);
  const assetsReadyRef = useRef(false);
  const exitTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasExitedRef = useRef(false);

  // Keep ref in sync
  assetsReadyRef.current = assetsReady;

  const triggerExit = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      }
    });

    // Phase 1: Snap progress to 100 quickly
    const counterObj = { value: displayProgress };
    tl.to(counterObj, {
      value: 100,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: () => {
        setDisplayProgress(Math.round(counterObj.value));
      }
    });

    // Phase 2: Fade out UI elements
    tl.to(uiRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.8,
      ease: "power3.inOut"
    }, "+=0.3");

    // Phase 3: Split panels from center
    tl.to(panelTopRef.current, {
      y: "-100%",
      duration: 1.4,
      ease: "expo.inOut"
    }, "-=0.2");

    tl.to(panelBottomRef.current, {
      y: "100%",
      duration: 1.4,
      ease: "expo.inOut"
    }, "<"); // Synchronize with top panel

    exitTimelineRef.current = tl;
  }, [displayProgress, onComplete]);

  useEffect(() => {
    // Branding reveal animation (staggered)
    if (brandRef.current) {
      const chars = brandRef.current.querySelectorAll(".char");
      gsap.fromTo(chars,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: "power3.out", delay: 0.5 }
      );
    }

    // Minimum display time: at least 2.5s before we allow exit
    const minTimer = setTimeout(() => {
      minTimePassedRef.current = true;
      // If assets already loaded, exit now
      if (assetsReadyRef.current) {
        triggerExit();
      }
    }, 2500);

    return () => {
      clearTimeout(minTimer);
      if (exitTimelineRef.current) exitTimelineRef.current.kill();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Drive the display counter from real asset progress
  useEffect(() => {
    // Animate display progress smoothly toward real progress
    // But cap at 95% until assets are fully ready (to prevent reaching 100 early)
    const target = assetsReady ? assetProgress : Math.min(assetProgress, 95);
    
    if (target > displayProgress) {
      const obj = { value: displayProgress };
      const tween = gsap.to(obj, {
        value: target,
        duration: 0.6,
        ease: "power1.out",
        onUpdate: () => {
          setDisplayProgress(Math.round(obj.value));
        }
      });
      return () => { tween.kill(); };
    }
  }, [assetProgress, assetsReady]); // eslint-disable-line react-hooks/exhaustive-deps

  // When assets become ready + min time passed → trigger exit
  useEffect(() => {
    if (assetsReady && minTimePassedRef.current && !hasExitedRef.current) {
      triggerExit();
    }
  }, [assetsReady, triggerExit]);

  const splitText = (text: string) => {
    return text.split("").map((char, index) => (
      <span key={index} className="char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center text-primary pointer-events-none overflow-hidden"
    >
      {/* Background Panels */}
      <div
        ref={panelTopRef}
        className="absolute top-0 left-0 w-full h-[50.5%] bg-background z-0"
      />
      <div
        ref={panelBottomRef}
        className="absolute bottom-0 left-0 w-full h-[50.5%] bg-background z-0"
      />

      {/* UI Content Layer */}
      <div ref={uiRef} className="relative z-10 w-full h-full flex flex-col items-center justify-center px-8">
        {/* Top Right Counter */}
        <div className="absolute top-8 right-8 md:top-12 md:right-12 overflow-hidden">
          <div className="flex items-baseline font-light tracking-tighter opacity-100 overflow-hidden">
            <span className="text-4xl md:text-5xl lg:text-6xl font-extralight font-mono leading-none">
              {String(displayProgress).padStart(3, '0')}
            </span>
            <span className="text-xl md:text-2xl ml-2 font-light opacity-30">/ 100</span>
          </div>
        </div>

        {/* Center Branding */}
        <div className="flex flex-col items-center text-center">
          <div
            ref={brandRef}
            className="text-3xl md:text-6xl lg:text-7xl font-light tracking-[0.2em] uppercase mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {splitText("ARC Dezine")}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
            className="text-[10px] md:text-sm tracking-[0.4em] md:tracking-[0.5em] uppercase font-light"
          >
            ARCHITECTURE D'EXCEPTION
          </motion.div>
        </div>

        {/* Bottom Left Status */}
        <div className="absolute bottom-12 left-12 hidden md:block">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1, duration: 2 }}
            className="flex flex-col text-[10px] tracking-[0.3em] uppercase space-y-2 text-secondary"
          >
            <span>Crafting sensory</span>
            <span>atmospheres</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
