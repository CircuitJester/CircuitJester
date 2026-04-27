import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { specData } from "../utils/data";

export default function Specs() {
  return (
    <section className="py-32 px-6">
      <motion.div
        className="max-w-4xl mx-auto p-12 bg-surface-container-low rounded-3xl ghost-border"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-3xl font-headline font-bold mb-12 text-primary flex items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span>⚙️</span>
          SYSTEM SPECIFICATIONS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-secondary text-[10px] font-bold tracking-widest uppercase mb-4">
              CERTIFICATIONS & MILESTONES
            </div>
            <ul className="space-y-4 font-body">
              {specData.certifications.map((cert, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-center gap-3 border-b border-outline-variant/30 pb-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="text-primary">
                    <Check size={16} />
                  </span>
                  <span className="text-on-surface">{cert}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-secondary text-[10px] font-bold tracking-widest uppercase mb-4">
              TOOLING_INVENTORY
            </div>
            <div className="grid grid-cols-2 gap-4">
              {specData.tools.map((tool, idx) => (
                <motion.div
                  key={idx}
                  className="bg-surface-container-highest/40 p-4 rounded-xl text-center ghost-border"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-xs font-mono text-outline mb-1">{tool.label}</div>
                  <div className="text-primary font-bold">{tool.value}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
