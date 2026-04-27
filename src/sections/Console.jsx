import { motion } from "framer-motion";
import { consoleMessages } from "../utils/data";

export default function Console() {
  return (
    <section className="py-24 px-6 border-y border-outline-variant/10">
      <motion.div
        className="max-w-3xl mx-auto bg-surface-container-lowest p-8 rounded-xl font-mono text-sm ghost-border"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-2 mb-6 text-outline">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          <span className="ml-4 text-xs">debug_console.exe</span>
        </div>

        <motion.div
          className="space-y-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {consoleMessages.map((message, idx) => (
            <motion.p
              key={idx}
              className={message.includes("[LOG]") ? "text-primary" : "text-on-surface-variant"}
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              {message.includes("[LOG]") ? (
                message
              ) : (
                <>
                  <span className="text-secondary">&gt;</span> {message}
                </>
              )}
            </motion.p>
          ))}

          <motion.div
            className="pt-4 flex gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: consoleMessages.length * 0.1 + 0.2 }}
            viewport={{ once: true }}
          >
            <motion.span
              className="animate-pulse text-primary font-bold"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              _
            </motion.span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
