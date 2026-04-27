import { motion } from "framer-motion";
import { timelineData } from "../utils/data";

export default function Timeline() {
  return (
    <section className="py-24 px-6 bg-surface-container-lowest" id="logs">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="flex items-center gap-6 mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-headline font-bold">SYSTEM UPTIME LOG</h2>
          <div className="flex-grow h-[1px] bg-outline-variant/30"></div>
          <span className="font-mono text-xs text-primary">v_HISTORY.04</span>
        </motion.div>

        <div className="space-y-12">
          {timelineData.map((entry, idx) => (
            <motion.div
              key={entry.id}
              className="relative pl-8 border-l border-primary/20"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className={`absolute -left-1.5 top-0 w-3 h-3 rounded-full ${
                  entry.statusColor === "primary"
                    ? "bg-primary shadow-[0_0_8px_#67d7dd]"
                    : "bg-outline-variant"
                }`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
              />

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <span className="font-mono text-xs text-secondary">
                  [ TIMESTAMP: {entry.timestamp} ]
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded border ${
                    entry.statusColor === "primary"
                      ? "bg-primary/10 text-primary border-primary/20"
                      : "bg-outline-variant/10 text-outline border-outline-variant/20"
                  }`}
                >
                  {entry.status}
                </span>
              </div>

              <h4 className="text-xl font-headline font-bold">{entry.title}</h4>
              <p className="mt-2 text-on-surface-variant max-w-2xl">{entry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
