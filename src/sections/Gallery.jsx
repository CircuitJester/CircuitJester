import { motion } from "framer-motion";
import { galleryData } from "../utils/data";

export default function Gallery() {
  const containerVariant = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-24 px-6 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="space-y-4">
            <div className="text-primary font-mono text-xs tracking-[0.4em]">VISUAL_ARCHIVE</div>
            <h2 className="text-4xl font-headline font-bold">INDUSTRIAL GALLERY</h2>
          </div>
          <div className="text-outline text-xs font-mono">FILES: 024 // CAPACITY: 1.2GB</div>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {galleryData.map((item) => (
            <motion.div
              key={item.id}
              className="aspect-square bg-surface rounded overflow-hidden ghost-border group"
              variants={itemVariant}
              whileHover={{ scale: 1.05 }}
            >
              <motion.img
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                src={item.image}
                alt={item.alt}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
