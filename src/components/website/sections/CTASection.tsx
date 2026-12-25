"use client";

import { motion } from "framer-motion";
import HomeCTAButton from "../buttons/HomeCTAButton";

export default function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-orange" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#0D1B2A 1px, transparent 1px), linear-gradient(90deg, #0D1B2A 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-navy/60 text-xs tracking-[0.4em] uppercase">
            Faça Parte
          </span>

          <h2 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-bold text-navy mt-4 leading-[0.9]">
            ENTRE EM
            <br />
            CAMPO
          </h2>

          <p className="mt-6 text-navy/70 text-lg font-body max-w-lg mx-auto">
            Não importa seu nível de idioma ou de futebol. O que importa é a
            vontade de participar.
          </p>

          <HomeCTAButton />
        </motion.div>
      </div>
    </section>
  );
}
