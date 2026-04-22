import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticWrapper from "./MagneticWrapper";
import gsap from "gsap";

const heroTexts = [
  "Crafting spaces that breathe",
  "Where texture meets emotion",
  "Designed for quiet luxury",
  "Architecture that feels alive"
];

interface HeroProps {
  isReady?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement>;
}

export default function Hero({ isReady = false, videoRef: externalVideoRef }: HeroProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const internalVideoRef = useRef<HTMLVideoElement>(null);
  const videoRef = externalVideoRef || internalVideoRef;
  const textRef = useRef<HTMLHeadingElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle video parallax
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  // Hero content fades out as curtain approaches
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-10%"]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const tl = gsap.timeline({ repeat: -1 });

    heroTexts.forEach((text, i) => {
      // Logic for changing the state-driven text
      tl.to({}, { 
        duration: 3.2, // 1.2s transition + 2s delay
        onStart: () => setCurrentIndex(i)
      });
    });

    return () => {
      tl.kill();
    };
  }, [isReady]);

  return (
    <section ref={sectionRef} className="sticky top-0 h-screen w-full overflow-hidden z-0 bg-background">
      {/* Background Video — soft reveal on entry */}
      <motion.div
        style={{ y: videoY }}
        className="absolute inset-0 z-0 overflow-hidden"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={isReady ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0 }}
        transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* Neutral cinematic depth — no whitish haze */}
        <div className="absolute inset-0 bg-black/10" />
      </motion.div>

      {/* Hero copy */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 h-full px-5 w-full flex flex-col items-center justify-center text-center pb-16 md:pb-12"
      >
        <div className="overflow-hidden mb-8 px-4 py-2">
          <AnimatePresence mode="wait">
            <motion.h1
              key={currentIndex}
              className="text-[1.9rem] sm:text-4xl md:text-5xl lg:text-7xl leading-[1.1] tracking-tighter font-display text-primary font-medium flex flex-wrap justify-center italic max-w-4xl"
            >
              {heroTexts[currentIndex].split(" ").map((word, i) => (
                <span key={i} className="flex overflow-hidden mr-3">
                  {word.split("").map((char, j) => (
                    <motion.span
                      key={j}
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-110%", opacity: 0 }}
                      transition={{ 
                        duration: 0.8, 
                        delay: (i * 0.1) + (j * 0.03), 
                        ease: [0.22, 1, 0.36, 1] 
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isReady ? { opacity: 0.6, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
          className="text-primary/60 max-w-2xl mx-auto mb-10 text-[10px] md:text-sm font-light tracking-[0.3em] md:tracking-[0.4em] uppercase"
        >
          ARC Dezine — Architecture d'exception
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 2.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <MagneticWrapper strength={0.25}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="relative flex items-center gap-4 bg-[#e8e6e1]/90 backdrop-blur-sm rounded-full py-1.5 pl-1.5 pr-6 transition-all font-medium text-sm shadow-xl mx-auto overflow-hidden group"
            >
              <div className="absolute left-1.5 top-1.5 w-10 h-10 bg-primary rounded-full z-0 group-hover:scale-[15] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center" />
              <div className="relative z-10 flex items-center justify-center w-10 h-10 text-background rounded-full">
                <ArrowRight size={18} strokeWidth={2} />
              </div>
              <span className="relative z-[11] tracking-wide pr-2 text-primary group-hover:text-background transition-colors duration-300 pointer-events-none">
                Experience Stillness
              </span>
            </motion.button>
          </MagneticWrapper>
        </motion.div>
      </motion.div>
    </section>
  );
}
