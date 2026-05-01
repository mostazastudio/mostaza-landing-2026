"use client";

import { motion } from "framer-motion";
import { content } from "@/constants/content";
import ContactButton from "@/components/ContactButton";

export default function Hero() {
  return (
    <section id="hero" className="relative flex items-center justify-center bg-primary px-6 py-16 pt-24 md:py-20 md:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto max-w-3xl w-full text-left"
      >
        <h1 className="mb-4 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
          {content.hero.title}
        </h1>
        <p className="mb-6 text-base leading-relaxed text-white/80 md:text-lg">
          {content.hero.subtitle}
        </p>
        <ContactButton className="bg-accent text-primary hover:bg-accent/90" />
      </motion.div>
    </section>
  );
}
