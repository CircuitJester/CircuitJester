import { motion } from "framer-motion";
import { Mail, Share2 } from "lucide-react";

export default function Contact() {

  return (
    <section className="py-32 px-6" id="terminal">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl font-headline font-black tracking-tight leading-none uppercase">
            ESTABLISH
            <br />
            <span className="text-primary">LINK_SOURCE</span>
          </h2>
          <p className="text-on-surface-variant text-lg">
            Ready to integrate? Drop a packet below or find me on the encrypted frequencies.
          </p>

          <motion.div
            className="space-y-4 pt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="mailto:sahooommprakash42@gmail.com"
              className="flex items-center gap-4 group cursor-pointer"
              whileHover={{ x: 10 }}
            >
              <div className="w-10 h-10 flex items-center justify-center bg-surface-container-high rounded group-hover:bg-primary/20 transition-all">
                <Mail className="text-primary" size={20} />
              </div>
              <span className="font-mono text-sm group-hover:text-primary transition-colors">
                sahooommprakash42@gmail.com
              </span>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/omm-prakash-sahoo-847a82346/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group cursor-pointer"
              whileHover={{ x: 10 }}
            >
              <div className="w-10 h-10 flex items-center justify-center bg-surface-container-high rounded group-hover:bg-primary/20 transition-all">
                <Share2 className="text-primary" size={20} />
              </div>
              <span className="font-mono text-sm group-hover:text-primary transition-colors">
                LINKEDIN.COM/IN/OmmPrakashSahoo
              </span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
