import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Frame sequence definitions
const sequences = [
  { folder: "frame1", count: 40, label: "01", title: "Concept", desc: "Every great space begins as a quiet idea — a sketch on paper, a whisper of intention." },
  { folder: "frame2", count: 40, label: "02", title: "Structure", desc: "Bones of light and steel emerge — the invisible made tangible through precision." },
  { folder: "frame3", count: 40, label: "03", title: "Vision", desc: "The final breath — when architecture transcends shelter and becomes poetry." },
];

const TOTAL_FRAMES = sequences.reduce((sum, s) => sum + s.count, 0); // 584

// Build flat frame list: [{ src, seqIndex }]
const allFrames: { src: string; seqIndex: number }[] = [];
sequences.forEach((seq, si) => {
  for (let i = 1; i <= seq.count; i++) {
    const n = String(i).padStart(3, "0");
    allFrames.push({ src: `/frames/${seq.folder}/ezgif-frame-${n}.jpg`, seqIndex: si });
  }
});

interface ImmersionStoryProps {
  /** Pre-loaded frame images from useAssetPreloader */
  preloadedFrames?: HTMLImageElement[];
}

export default function ImmersionStory({ preloadedFrames }: ImmersionStoryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const handleRef = useRef<HTMLDivElement>(null);

  const [ready, setReady] = useState(false);
  const [activeSeq, setActiveSeq] = useState(0);

  // Draw a specific frame index onto canvas
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih || !cw || !ch) return;

    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, cw, ch);

    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      // Rotate 90° clockwise so landscape frame fills portrait screen
      // After rotation: image width maps to canvas height, image height maps to canvas width
      const scale = Math.max(cw / ih, ch / iw);
      const sw = ih * scale; // rotated width = original height
      const sh = iw * scale; // rotated height = original width
      const ox = (cw - sw) / 2;
      const oy = (ch - sh) / 2;

      ctx.save();
      ctx.translate(cw / 2, ch / 2);
      ctx.rotate(Math.PI / 2); // 90° clockwise
      ctx.drawImage(img, -sh / 2, -sw / 2, sh, sw);
      ctx.restore();
    } else {
      // Desktop: cover-fit full bleed
      const scale = Math.max(cw / iw, ch / ih);
      const sw = iw * scale;
      const sh = ih * scale;
      const ox = (cw - sw) / 2;
      const oy = (ch - sh) / 2;
      ctx.drawImage(img, ox, oy, sw, sh);
    }
  };

  // Smooth frame interpolation via RAF
  const animateToFrame = (targetIndex: number) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const current = frameIndexRef.current;
    if (current === targetIndex) return;

    // For scrub-driven animation we draw directly — no lerp needed
    frameIndexRef.current = targetIndex;
    drawFrame(targetIndex);

    // Update active sequence label
    const frame = allFrames[targetIndex];
    if (frame) setActiveSeq(frame.seqIndex);
  };

  // Resize canvas to match display size
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || canvas.offsetWidth || window.innerWidth;
    const h = rect.height || canvas.offsetHeight || window.innerHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    // Do NOT call ctx.scale here — drawFrame handles coordinate mapping manually
    drawFrame(frameIndexRef.current);
  };

  // Accept pre-loaded frames from parent (centralized preloader)
  useEffect(() => {
    if (preloadedFrames && preloadedFrames.length === allFrames.length) {
      imagesRef.current = preloadedFrames;
      setReady(true);
    }
  }, [preloadedFrames]);

  useEffect(() => {
    if (!ready) return;

    // Defer so DOM is fully painted and canvas has real dimensions
    const raf = requestAnimationFrame(() => {
      resizeCanvas();
      drawFrame(0);
    });

    const onResize = () => requestAnimationFrame(resizeCanvas);
    window.addEventListener("resize", onResize);

    const ctx = gsap.context(() => {
      const obj = { frame: 0 };

      // Flatten corners as it reaches the top
      gsap.to(sectionRef.current, {
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top top",
          scrub: true,
        }
      });

      // Fade out handle
      if (handleRef.current) {
        gsap.to(handleRef.current, {
          opacity: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 25%",
            end: "top top",
            scrub: true,
          }
        });
      }

      // Scale-up reveal effect: section starts slightly smaller and scales to full
      gsap.fromTo(sectionRef.current, 
        { scale: 0.92 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "top 10%",
            scrub: true,
          }
        }
      );

      gsap.to(obj, {
        frame: TOTAL_FRAMES - 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${TOTAL_FRAMES * 20 + 1500}`,   // Optimized scroll duration
          pin: true,
          pinSpacing: true,
          scrub: 0.3,
          anticipatePin: 1,
          onUpdate: (self) => {
            // Frames finish at ~71% scroll (1/1.4), leaving a perfect ~29% hold buffer
            const frameProgress = Math.min(self.progress * 1.4, 1); 
            const idx = Math.round(frameProgress * (TOTAL_FRAMES - 1));
            animateToFrame(idx);

            // Subtle scale-up during the hold phase (the last 29% of scroll)
            if (self.progress > 0.71) {
              const holdProgress = (self.progress - 0.71) / 0.29; // 0 to 1
              gsap.set(canvasRef.current, { scale: 1 + holdProgress * 0.05 });
            } else {
              gsap.set(canvasRef.current, { scale: 1 });
            }
          },
        },
        onUpdate: function () {
          const idx = Math.min(Math.round(obj.frame), TOTAL_FRAMES - 1);
          animateToFrame(idx);
        },
      });
    }, sectionRef);

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [ready]);

  const seq = sequences[activeSeq];

  // Sequence boundary frame indices for progress dots
  const seqStartFrames = sequences.reduce<number[]>((acc, s, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + sequences[i - 1].count);
    return acc;
  }, []);

  const progressPct = ((frameIndexRef.current) / (TOTAL_FRAMES - 1)) * 100;

  return (
    <section
      ref={sectionRef}
      className="relative z-30 w-full h-[115vh] overflow-hidden bg-[#0a0a0a] rounded-t-[4rem] -mt-48 md:-mt-80 shadow-2xl will-change-transform"
      style={{ transformOrigin: "center bottom" }}
    >
      {/* Decorative curtain-top edge */}
      <div ref={handleRef} className="absolute top-0 left-0 w-full flex items-center justify-center pt-8 pb-2 z-50">
        <div className="w-12 h-1 rounded-full bg-white/10" />
      </div>

      {/* Canvas — full bleed frame renderer (always visible since frames are pre-loaded) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Cinematic vignette */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)" }}
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      {/* Top bar */}
      <div className="absolute top-0 left-0 w-full flex items-center justify-between px-8 md:px-16 py-8 z-[50]">
        <span className="text-[10px] uppercase tracking-[0.6em] text-white/30 font-light">
          Immersion Story
        </span>
        <span className="text-[10px] uppercase tracking-[0.6em] text-white/30 font-light">
          ARC Dezine
        </span>
      </div>

      {/* Sequence label + text — bottom left */}
      <div className="absolute bottom-0 left-0 w-full px-6 md:px-16 lg:px-24 pb-10 md:pb-20 z-[50] pointer-events-none">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-5">
            <span className="text-white/30 text-[10px] uppercase tracking-[0.5em]">Phase</span>
            <div className="h-[1px] w-8 bg-white/20" />
            <span className="text-white/50 text-xs tracking-[0.3em] font-display">{seq.label}</span>
          </div>
          <h2
            key={activeSeq}
            className="text-2xl md:text-6xl lg:text-7xl font-display font-light tracking-tighter text-white leading-[0.92] mb-2 md:mb-4"
            style={{ transition: "opacity 0.5s ease" }}
          >
            {seq.title}
          </h2>
          <p className="hidden md:block text-sm md:text-base text-white/50 font-light leading-relaxed max-w-md">
            {seq.desc}
          </p>
        </div>
      </div>

      {/* Right side: vertical progress bar + sequence dots */}
      <div className="absolute right-6 md:right-14 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-[50]">
        {/* Continuous progress bar */}
        <div className="relative w-[1px] h-36 bg-white/10 rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full bg-white/50 origin-top transition-none"
            style={{ height: `${progressPct}%` }}
          />
        </div>

        {/* Sequence dots */}
        {sequences.map((s, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div
              className="w-1.5 h-1.5 rounded-full transition-all duration-500"
              style={{
                backgroundColor: activeSeq === i ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.2)",
                transform: activeSeq === i ? "scale(1.4)" : "scale(1)",
              }}
            />
            <span
              className="text-[8px] uppercase tracking-widest transition-all duration-500"
              style={{ color: activeSeq === i ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.15)" }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll hint — fades out after first sequence */}
      {activeSeq === 0 && frameIndexRef.current < 30 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[50] flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-[1px] h-8 bg-white/20 animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.5em] text-white/25">Scroll</span>
        </div>
      )}


    </section>
  );
}
