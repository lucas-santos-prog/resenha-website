"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SPONSOR } from "../../../../utils/constants";

const whatsappUrlMessage = "Olá, quero me apoiar a sua equipe!";

export default function HomeSponsorSection() {
  return (
    <section
      id="sponsor"
      className="py-10 bg-navy-mid/40 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-8 h-px bg-orange/30" />
          <span className="font-mono text-orange/50 text-[10px] tracking-[0.5em] uppercase">
            Patrocinador Master
          </span>
          <span className="w-8 h-px bg-orange/30" />
        </div>

        {/* Banner card */}
        <motion.a
          href={
            SPONSOR.url != null
              ? SPONSOR.url
              : `https://wa.me/5511939420626?text=${whatsappUrlMessage}`
          }
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.4 }}
          className="group relative flex flex-col sm:flex-row items-center gap-8 bg-navy border border-orange/20 hover:border-orange/60 p-8 sm:p-10 transition-all duration-500 cursor-pointer overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-linear-to-r from-orange/5 via-transparent to-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-orange/40" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-orange/40" />

          {/* Logo placeholder */}
          <div className="relative z-10 shrink-0 w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center bg-white/5 border border-white/10 rounded-sm overflow-hidden">
            <img
              src={SPONSOR.logo != null ? SPONSOR.logo : "/images/logo.png"}
              alt={
                SPONSOR.name != null ? SPONSOR.name : "Tenha sua marca aqui!"
              }
              className="w-full h-full object-contain p-3 filter grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Text content */}
          <div className="relative z-10 flex-1 text-center sm:text-left">
            <p className="font-mono text-orange/50 text-[10px] tracking-[0.3em] uppercase mb-1">
              {SPONSOR.tagline != null
                ? SPONSOR.tagline
                : "parceiro oficial do resenha fc"}
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-wider uppercase mb-3">
              {SPONSOR.name != null ? SPONSOR.name : "Tenha sua marca aqui!"}
            </h3>
            <p className="text-gray-light/40 font-body text-sm leading-relaxed max-w-lg">
              {SPONSOR.offer != null
                ? SPONSOR.offer
                : "Acesse e confira a oferta exclusiva para os membros do projeto"}
            </p>
          </div>

          {/* CTA */}
          <div className="relative z-10 shrink-0">
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-heading text-sm font-bold tracking-[0.15em] uppercase group-hover:bg-primary/90 transition-colors duration-300">
              {SPONSOR.cta != null ? SPONSOR.cta : "quero apoiar"}
              <ExternalLink
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </span>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
