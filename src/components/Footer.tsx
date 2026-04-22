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
    <footer className="bg-[#080808] w-full h-screen flex items-center relative">
      <div className="section-container w-full py-12 overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        {/* Top row: social icons + quote */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex gap-4"
          >
            {socialIcons.map(({ icon: Icon, label }, i) => (
              <motion.a
                key={label}
                href="#"
                whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.4)" }}
                transition={{ duration: 0.2 }}
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all"
                aria-label={label}
              >
                <Icon size={20} strokeWidth={1.5} />
              </motion.a>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg md:text-xl text-white/60 max-w-sm md:text-right font-light leading-relaxed"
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
          className="metallic-text text-[14vw] md:text-[16vw] font-bold leading-none tracking-tighter select-none text-center w-full whitespace-nowrap"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          ARC Dezine
        </motion.h2>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mt-16 text-white/40 text-xs tracking-widest gap-4">
          <div className="flex gap-8 uppercase">
            <span>Cookies Policy</span>
            <span>Privacy Rights</span>
          </div>
          <span className="uppercase">All rights reserved © 2026</span>
        </div>
      </div>
    </footer>
  );
}
