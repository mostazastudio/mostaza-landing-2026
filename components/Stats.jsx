"use client";

import { motion } from "framer-motion";
import { content } from "@/constants/content";

export default function Stats() {
  return (
    <section id="trayectoria" className="bg-primary px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {content.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="text-center"
            >
              <p className="mb-2 text-4xl font-extrabold text-accent md:text-5xl">
                {stat.value}
              </p>
              <p className="text-base text-white/80 md:text-lg">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
