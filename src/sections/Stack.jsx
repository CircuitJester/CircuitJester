import { motion } from "framer-motion";
import { LayoutDashboard, Wifi, Cpu, Zap } from "lucide-react";
import { skillsData } from "../utils/data";

const iconMap = {
  "layout-dashboard": LayoutDashboard,
  wifi: Wifi,
  cpu: Cpu,
  zap: Zap,
};

export default function Stack() {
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
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-32 px-6" id="stack">
      <div className="text-center mb-20 space-y-4">
        <div className="text-secondary font-mono tracking-[0.3em] uppercase text-xs">
          Processing Capabilities
        </div>
        <h2 className="text-5xl font-headline font-bold">CORE ARCHITECTURE</h2>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
        variants={containerVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {skillsData.map((skill) => {
          const IconComponent = iconMap[skill.icon];
          return (
            <motion.div
              key={skill.id}
              className="group p-8 bg-surface-container-low rounded-xl border-b-2 border-transparent hover:border-primary transition-all duration-500"
              variants={itemVariant}
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 mb-6 flex items-center justify-center bg-primary/10 text-primary rounded-lg group-hover:shadow-signal-glow transition-all">
                {IconComponent && <IconComponent size={24} />}
              </div>
              <h3 className="text-xl font-headline font-bold mb-4">{skill.title}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.skills.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-surface-container-highest text-[10px] font-mono text-outline rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
