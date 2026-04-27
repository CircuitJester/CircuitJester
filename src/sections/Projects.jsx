import { motion } from "framer-motion";
import { projectsData } from "../utils/data";
import { FileText, Code } from "lucide-react";

export default function Projects() {
  return (
    <section className="py-32 px-6" id="schematics">
      <h2 className="text-5xl font-headline font-bold mb-16 text-center">ENGINEERING_LOGS</h2>

      <div className="space-y-24">
        {projectsData.map((project, idx) => (
          <motion.div
            key={project.id}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className={`relative aspect-video rounded-xl overflow-hidden ghost-border group ${
                project.order === "right" ? "lg:order-2" : ""
              }`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src={project.image}
                alt={project.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-6 flex gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-md ${
                      i === 0
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary/20 text-secondary"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className={`space-y-6 ${project.order === "right" ? "lg:order-1 text-left" : "text-left"}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3
                className={`text-4xl font-headline font-bold ${
                  idx === 0 ? "text-primary" : "text-secondary"
                }`}
              >
                {project.title}
              </h3>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                {project.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
