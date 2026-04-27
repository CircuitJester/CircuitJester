import { motion } from "framer-motion";

export default function Overview() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <section className="py-24 px-6 grid grid-cols-1 md:grid-cols-12 gap-12 bg-surface-container-low">
      <motion.div
        className="md:col-span-5 space-y-8"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="inline-block px-3 py-1 bg-primary-container/20 text-primary text-[10px] font-label font-bold tracking-[0.2em] rounded-full uppercase">
          01 / BIOS_DUMP
        </div>
        <h2 className="text-4xl font-headline font-bold">HARDWARE-LEVEL SPECIFICATIONS</h2>
        <p className="text-on-surface-variant leading-relaxed italic">
          "I build high-fidelity interfaces for low-level systems. My process is a feedback loop
          between technical rigour and aesthetic intuition."
        </p>
      </motion.div>

      <motion.div
        className="md:col-span-7 grid grid-cols-2 gap-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="p-6 bg-surface-container-highest/30 ghost-border rounded-xl space-y-2"
          whileHover={{ borderColor: "rgba(103, 215, 221, 0.5)" }}
          variants={fadeInUp}
        >
          <div className="text-outline text-[10px] font-label tracking-widest uppercase">Location</div>
          <div className="text-primary font-headline font-semibold text-xl">Bhubaneswar, IN</div>
        </motion.div>

        <motion.div
          className="p-6 bg-surface-container-highest/30 ghost-border rounded-xl space-y-2"
          whileHover={{ borderColor: "rgba(103, 215, 221, 0.5)" }}
          variants={fadeInUp}
        >
          <div className="text-outline text-[10px] font-label tracking-widest uppercase">Education</div>
          <div className="text-primary font-headline font-semibold text-xl">B.Tech, ECE</div>
        </motion.div>

        <motion.div
          className="p-6 bg-surface-container-highest/30 ghost-border rounded-xl space-y-2"
          whileHover={{ borderColor: "rgba(103, 215, 221, 0.5)" }}
          variants={fadeInUp}
        >
          <div className="text-outline text-[10px] font-label tracking-widest uppercase">Focus</div>
          <div className="text-primary font-headline font-semibold text-xl">Kinetic UI/UX & Embedded Electronics</div>
        </motion.div>

        <motion.div
          className="p-6 bg-surface-container-highest/30 ghost-border rounded-xl space-y-2"
          whileHover={{ borderColor: "rgba(255, 178, 186, 0.5)" }}
          variants={fadeInUp}
        >
          <div className="text-outline text-[10px] font-label tracking-widest uppercase">Active Status</div>
          <div className="text-secondary font-headline font-semibold text-xl">OPEN TO WORK</div>
        </motion.div>
      </motion.div>
    </section>
  );
}
