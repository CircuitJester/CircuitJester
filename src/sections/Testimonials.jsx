import { motion } from "framer-motion";
import { testimonialsData } from "../utils/data";

export default function Testimonials() {
  const containerVariant = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-24 px-6 overflow-hidden">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="text-xs font-mono text-secondary mb-2">INCOMING_TRANSMISSIONS</div>
        <h2 className="text-4xl font-headline font-bold uppercase tracking-tight">
          SIGNAL TESTIMONIALS
        </h2>
      </motion.div>

      <motion.div
        className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto"
        variants={containerVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {testimonialsData.map((testimonial) => (
          <motion.div
            key={testimonial.id}
            className="flex-1 p-8 bg-surface-container-low rounded-2xl relative ghost-border"
            variants={itemVariant}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute -top-3 -left-3 text-primary text-4xl">❝</div>

            <div className="text-outline font-mono text-[10px] mb-4">
              DEC_STATUS: {testimonial.encrypted}
            </div>
            <p className="text-on-surface-variant italic mb-8">{testimonial.quote}</p>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest"></div>
              <div>
                <div className="font-headline font-bold text-sm">{testimonial.author}</div>
                <div className="text-[10px] text-outline">{testimonial.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
