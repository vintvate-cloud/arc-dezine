import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { val: "225+", label: "Completed design studies" },
  { val: "36", label: "Ongoing spatial explorations" },
  { val: "12", label: "Cross-disciplinary collaborators" },
  { val: "98%", label: "Return rate across commissions" },
];

export default function Stats({ className = "" }: { className?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    });
    return () => ctx.revert();
  }, []);

  return (
    // This section acts as the "curtain" — it has a solid background so it 
    // physically covers the pinned Hero image as it scrolls upward over it.
    // The rounded top + decorative rule creates the physical "curtain edge".
    <section 
      ref={sectionRef}
      className={`relative z-20 bg-background rounded-t-[4rem] -mt-24 md:-mt-32 shadow-soft overflow-hidden ${className}`}
    >
      {/* Decorative curtain-top edge */}
      <div ref={handleRef} className="flex items-center justify-center pt-8 pb-2">
        <div className="w-12 h-1 rounded-full bg-primary/10" />
      </div>


      <div className="section-container py-20 md:py-28">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-secondary/60 uppercase tracking-[0.3em] text-xs mb-12 md:mb-16"
        >
          By the numbers
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="backdrop-blur-xl bg-black/[0.02] border border-primary/5 rounded-xl p-12 md:p-14 flex flex-col gap-8 justify-between min-h-[280px] shadow-card cursor-default hover:bg-black/[0.05] transition-colors duration-300"
            >
              <span className="text-6xl md:text-[5rem] leading-none font-light text-primary tabular-nums font-display tracking-tighter">
                {stat.val}
              </span>
              <span className="text-secondary/70 text-xs uppercase tracking-[0.25em] leading-relaxed mt-auto">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
