import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import profileImage from "../assets/hero.png";

export default function Hero() {
  const containerVariant = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden px-6">
      <div className="absolute inset-0 z-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, #1da0a6 0%, transparent 70%)',
      }}></div>

      <motion.div
        className="z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        variants={containerVariant}
        initial="hidden"
        animate="show"
      >
        {/* Left side - Text content */}
        <div className="space-y-6">
          <motion.div
            className="flex items-center gap-4 text-primary font-mono text-sm tracking-widest"
            variants={itemVariant}
          >
            <span className="animate-pulse">●</span>
            <span>SYSTEM INITIALIZED</span>
            <span className="text-outline">//</span>
            <span className="text-secondary">Uptime: 99.98%</span>
          </motion.div>

          <motion.h1
            className="text-6xl lg:text-8xl font-headline font-black tracking-tighter text-on-surface leading-none relative group"
            variants={itemVariant}
          >
            OMM PRAKASH SAHOO
            <span className="absolute -top-1 left-0 text-primary/10 select-none group-hover:translate-x-1 transition-transform">
              OMM PRAKASH SAHOO
            </span>
          </motion.h1>

          <motion.div
            className="flex flex-col gap-6"
            variants={itemVariant}
          >
            <p className="text-on-surface-variant font-body text-lg leading-relaxed max-w-lg">
              Interdisciplinary Engineer bridging the gap between{" "}
              <span className="text-primary">Embedded Logic</span> and{" "}
              <span className="text-secondary">Human-Centered UI</span>. Designing systems that pulse
              with life.
            </p>
            <div className="space-y-1 font-mono text-[10px] text-outline">
              <div>LATENCY: 24MS</div>
              <div>SIGNAL_STRENGTH: OPTIMAL</div>
              <div>COORDINATES: 20.2961° N, 85.8245° E</div>
            </div>
          </motion.div>
        </div>

        {/* Right side - Photo with hyperglow */}
        <motion.div
          className="relative h-96 lg:h-full min-h-96 flex items-center justify-center"
          variants={itemVariant}
        >

          {/* Photo with enlarged size and breathing effect */}
          <motion.div
            className="relative w-96 h-[28rem] lg:w-[26rem] lg:h-[32rem] rounded-lg overflow-hidden"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Placeholder content */}
            <img 
              src={profileImage} 
              alt="Omm Prakash Sahoo - Profile"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] tracking-widest text-outline uppercase font-label">
          Scroll to Initialize
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
      </motion.div>
    </section>
  );
}
