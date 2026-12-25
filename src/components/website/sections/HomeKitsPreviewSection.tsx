"use client";

// Framework Imports
import { useState } from "react";

// Component Imports
import Image from "next/image";
import { motion } from "framer-motion";

// Data Imports
import { actualLote, KITS_DATA } from "../../../../utils/constants";
import { ChevronLeft, ChevronRight, ShieldCheck, Wind } from "lucide-react";
import KitsPreviewSectionCTAButton from "../buttons/KitsPreviewSectionCTAButton";
export default function HomeKitsPreviewSection() {
  const [activeKit, setActiveKit] = useState(0);

  const previousKit = () => {
    setActiveKit((prev) => (prev - 1 + KITS_DATA.length) % KITS_DATA.length);
  };

  const nextKit = () => {
    setActiveKit((prev) => (prev + 1) % KITS_DATA.length);
  };
  return (
    <section
      id="kits"
      className="relative isolate overflow-hidden bg-[#0b1422] py-24"
    >
      <Image
        src="/images/kits/session-background.png"
        fill
        alt=""
        className="absolute inset-0 -z-20 bg-cover bg-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0b1422] via-[#0b1422]/95 to-[#0b1422]/45" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0b1422] via-transparent to-[#0b1422]/40" />

      <div className="pointer-events-none absolute right-[-5%] top-10 -z-10 select-none opacity-[0.035]">
        <span className="font-heading text-[350px] font-black text-white">
          RFC
        </span>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-orange" />
              <span className="font-mono text-xs uppercase tracking-[0.4em] text-orange">
                Coleção Oficial
              </span>
            </div>

            <h2 className="mb-5 font-heading text-5xl font-bold leading-[1.05] text-white sm:text-6xl">
              VISTA AS CORES DO
              <span className="mt-2 block text-orange">RESENHA FC</span>
            </h2>

            <p className="mb-9 max-w-lg font-body text-lg leading-relaxed text-gray-light/70">
              Nosso uniforme, nossa identidade. Vista a camisa, represente o
              escudo e faça parte dessa história.
            </p>

            {/* BENEFÍCIOS */}
            <div className="mb-11 flex flex-wrap gap-x-7 gap-y-5">
              {[
                { icon: ShieldCheck, label: `identidade oficial` },
                {
                  icon: Wind,
                  label: `lote ${actualLote.lote} - ${actualLote.sell}/${actualLote.total}`,
                },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <item.icon size={23} className="text-orange" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/70">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <KitsPreviewSectionCTAButton />

            <p className="mt-4 pl-2 font-body text-sm text-white/45">
              Garanta seu kit no lote atual e faça parte do nosso time.
            </p>
          </motion.div>

          {/* CARROSSEL */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative min-w-0"
          >
            {/* PRODUTOS — CARROSSEL COM CAMADAS */}
            <div className="relative flex min-h-117.5 items-center justify-center sm:min-h-142.5">
              {KITS_DATA.map((kit, index) => {
                const isActive = activeKit === index;

                return (
                  <motion.div
                    key={kit.id}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0.82,
                      scale: isActive ? 1 : 0.78,
                      x: isActive ? -25 : 105,
                      y: isActive ? 0 : -5,
                    }}
                    transition={{
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      zIndex: isActive ? 20 : 10,
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <img
                      src={kit.image}
                      alt={kit.name}
                      className={`object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.5)] ${
                        isActive ? "max-h-110 w-[85%]" : "max-h-95 w-[72%]"
                      }`}
                    />

                    {isActive && (
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
                        <span className="font-mono text-[10px] tracking-[0.35em] text-white/60">
                          {kit.label}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* SETA ESQUERDA */}
              <button
                onClick={previousKit}
                aria-label="Produto anterior"
                className="absolute left-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/40 text-white backdrop-blur-sm transition hover:border-orange hover:text-orange sm:left-2"
              >
                <ChevronLeft size={24} />
              </button>

              {/* SETA DIREITA */}
              <button
                onClick={nextKit}
                aria-label="Próximo produto"
                className="absolute right-0 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/40 text-white backdrop-blur-sm transition hover:border-orange hover:text-orange sm:right-2"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* MINIATURAS */}
            <div className="flex items-center justify-center gap-4">
              {KITS_DATA.map((kit, index) => (
                <button
                  key={kit.id}
                  onClick={() => setActiveKit(index)}
                  aria-label={`Selecionar ${kit.name}`}
                  className={`h-24 w-24 overflow-hidden rounded-sm border bg-navy-mid/80 p-2 transition-all duration-300 sm:h-28 sm:w-28 ${
                    activeKit === index
                      ? "border-orange shadow-[0_0_20px_rgba(255,100,0,0.2)]"
                      : "border-white/15 opacity-60 hover:border-white/50 hover:opacity-100"
                  }`}
                >
                  <img
                    src={kit.image}
                    alt={kit.name}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>

            {/* INDICADORES */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {KITS_DATA.map((kit, index) => (
                <button
                  key={kit.id}
                  onClick={() => setActiveKit(index)}
                  aria-label={`Ir para ${kit.name}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeKit === index
                      ? "w-7 bg-orange"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* DETALHE INFERIOR */}
      <div className="absolute bottom-0 left-0 h-1.5 w-full bg-linear-to-r from-orange via-orange/40 to-transparent" />
    </section>
  );
}
