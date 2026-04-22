import { motion } from "framer-motion";
import { Linkedin, Instagram, Dribbble, Youtube } from "lucide-react";

const socialIcons = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Instagram, label: "Instagram" },
  { icon: Dribbble, label: "Dribbble" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080808] w-full relative">
      <div className="section-container w-full py-16 md:py-24 overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {/* Top row: social icons + quote */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12 mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex gap-3 md:gap-4"
          >
            {socialIcons.map(({ icon: Icon, label }) => (
              <motion.a
                key={label}
                href="#"
                whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.4)" }}
                transition={{ duration: 0.2 }}
                className="w-11 h-11 md:w-14 md:h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all"
                aria-label={label}
              >
                <Icon size={18} strokeWidth={1.5} />
              </motion.a>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-sm md:text-xl text-white/50 max-w-xs md:max-w-sm md:text-right font-light leading-relaxed"
          >
            We believe design is not decoration but the quiet structure that shapes experience.
          </motion.p>
        </div>

        {/* Giant metallic "ARC DEZINE" */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="metallic-text text-[18vw] md:text-[16vw] font-bold leading-none tracking-tighter select-none text-center w-full"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          ARC Dezine
        </motion.h2>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-10 md:mt-16 text-white/30 text-[10px] md:text-xs tracking-widest gap-3 md:gap-4">
          <div className="flex gap-6 md:gap-8 uppercase">
            <span>Cookies Policy</span>
            <span>Privacy Rights</span>
          </div>
          <span className="uppercase">All rights reserved © 2026</span>
        </div>
      </div>
    </footer>
  );
}
