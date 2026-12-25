"use client";

import { motion } from "framer-motion";
import { Ticket, Goal } from "lucide-react";
import { features } from "../../../../utils/constants";
import HomeAboutSectionCTAButton from "../buttons/HomeAboutSectionCTAButton";

export default function HomeAboutPreviewSection() {
  return (
    <section id="sobre" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-linear-to-b from-transparent to-orange/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={"/images/player.png"}
                alt="Inter Del Valle team"
                className="w-full h-125 object-contain object-center"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/60 to-transparent" />
            </div>

            {/* Stats overlay */}
            <div className="absolute -bottom-6 -right-6 bg-orange px-8 py-6 rounded-sm">
              <span className="font-heading text-4xl font-bold text-navy block">
                2027
              </span>
              <span className="font-mono text-navy/70 text-xs tracking-wider uppercase">
                Fundação
              </span>
            </div>

            {/* Decorative corner */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-orange/40" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-orange" />
              <span className="font-mono text-orange text-xs tracking-[0.4em] uppercase">
                Sobre o Projeto
              </span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              MAIS QUE UM
              <br />
              <span className="text-orange">TIME DE FUTEBOL</span>
            </h2>

            <p className="text-gray-light/60 text-lg font-body leading-relaxed mb-8">
              O <span className="capitalize">Resenha FC</span> é um projeto que
              combina futebol com prática de idiomas. Através de resenhas
              mensais e partidas amistosas, criamos um ambiente onde falar uma
              nova língua é tão natural quanto jogar bola.
            </p>

            {/* Resenha pricing card */}
            <div className="relative overflow-hidden border border-orange/30 bg-orange/5 rounded-sm p-6 mb-10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange/10 blur-3xl rounded-full" />

              <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Ticket size={18} className="text-orange" />
                    <span className="font-mono text-orange text-xs tracking-[0.2em] uppercase">
                      Resenhas de Futsete
                    </span>
                  </div>

                  <span className="font-heading text-4xl font-bold text-white">
                    R$ 30
                  </span>

                  <span className="text-gray-light/50 text-sm ml-2">
                    por jogador de linha
                  </span>
                </div>

                <div className="flex items-center gap-3 border-t border-white/10 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                  <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-orange/10 rounded-sm">
                    <Goal size={20} className="text-orange" />
                  </div>

                  <div>
                    <span className="block text-white font-heading text-sm font-bold uppercase tracking-wider">
                      Goleiros não pagam
                    </span>
                    <span className="text-gray-light/50 text-xs">
                      Participação gratuita
                    </span>
                  </div>
                </div>
              </div>

              <p className="relative text-gray-light/40 text-xs font-body mt-5 pt-4 border-t border-white/10">
                Encontros mensais com equipes sorteadas e partidas rápidas de
                até 7 minutos ou até uma equipe marcar 2 gols.
              </p>
            </div>

            {/* Feature cards */}
            <div className="space-y-4 mb-10">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-orange/10 border border-orange/20 rounded-sm group-hover:bg-orange/20 transition-colors">
                    <feature.icon size={20} className="text-orange" />
                  </div>

                  <div>
                    <h4 className="font-heading text-sm font-bold text-white tracking-wider uppercase">
                      {feature.title}
                    </h4>
                    <p className="text-gray-light/50 text-sm font-body mt-1">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <HomeAboutSectionCTAButton />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
