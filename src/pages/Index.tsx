import { useState, useEffect } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import HowWeWork from "@/components/HowWeWork";
import ProjectFeature from "@/components/ProjectFeature";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import ImmersionStory from "@/components/ImmersionStory";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useAssetPreloader } from "@/hooks/useAssetPreloader";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);

  // Centralized asset preloader — loads hero video + all frame images
  const { progress, ready: assetsReady, frameImages, videoRef } = useAssetPreloader();

  useEffect(() => {
    if (!isLoading) {
      const t = setTimeout(() => setIsReady(true), 150);
      return () => clearTimeout(t);
    }
  }, [isLoading]);

  return (
    <div className="relative w-full">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader
            key="preloader"
            onComplete={() => setIsLoading(false)}
            assetProgress={progress}
            assetsReady={assetsReady}
          />
        )}
      </AnimatePresence>

      <CustomCursor />

      <SmoothScroll>
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoading ? 0 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-background min-h-screen"
        >
          <Navbar isReady={isReady} />
          {/* Section 1: Hero (Pinned Video) */}
          <div className="relative z-0 h-[150vh]">
            <Hero isReady={isReady} videoRef={videoRef} />
          </div>

          {/* Section 2: Immersion Story (Reveal over Hero) */}
          <div className="relative z-10">
            <ImmersionStory preloadedFrames={frameImages} />
          </div>

          {/* Section 3: Metrics (Stats Reveal over Immersion Story) */}
          <div className="relative z-20">
            <Stats />
          </div>

          <About />
          <HowWeWork />
          <ProjectFeature />
          <Testimonials />
          <Gallery />
          <Footer />
        </motion.main>
      </SmoothScroll>
    </div>
  );
};

export default Index;
