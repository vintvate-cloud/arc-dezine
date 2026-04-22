import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import GridDistortion from "./GridDistortion";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={containerRef} className="relative z-10 bg-background text-primary py-32 md:py-48 overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          {/* Left: Image with Parallax */}
          <div className="w-full md:w-1/2 aspect-[4/5] overflow-hidden rounded-sm relative">
            <GridDistortion
              imageSrc="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
              grid={18} mouse={0.12} strength={0.12} relaxation={0.93}
              className="w-full h-full"
            />
          </div>

          {/* Right: Editorial Text content */}
          <div className="w-full md:w-1/2 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-primary/40 uppercase tracking-[0.4em] text-[10px] mb-8"
            >
              Our Philosophy
            </motion.p>

            <motion.h2
              style={{ y: textY }}
              className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter leading-[1.1] mb-12 font-display"
            >
              We believe design is not decoration but the quiet structure that shapes experience.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 1 }}
              className="flex flex-col gap-8 text-primary/60 text-base md:text-lg font-light leading-relaxed max-w-lg"
            >
              <p>
                At ARC Dezine, we design with purpose and clarity, creating spaces that speak through light, scale, and the quiet confidence of lasting form.
              </p>
              <p>
                Our approach is rooted in the belief that luxury is found in the sensory — the warmth of morning light on oak, the stillness of a well-proportioned room, the tactile honesty of raw stone.
              </p>

              <button className="group flex items-center gap-6 mt-4 w-fit">
                <span className="text-primary text-xs uppercase tracking-[0.3em] border-b border-primary/20 pb-1 group-hover:border-primary transition-all">
                  Inquire
                </span>
                <div className="w-10 h-10 border border-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-all">
                  <ArrowRight size={16} />
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRight({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
