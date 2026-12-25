import {
  Globe,
  Users,
  Zap,
  Timer,
  Target,
  Shield,
  MessageCircle,
} from "lucide-react";

export const ABOUT_IMG =
  "https://media.base44.com/images/public/user_69c2205d3c392257ecaa0835/3b6889dc7_home-about-image.png";

export const features = [
  {
    icon: Globe,
    title: "Imersão Linguística",
    desc: "Pratique idiomas de forma natural durante as partidas e resenhas.",
  },
  {
    icon: Users,
    title: "Zero Julgamento",
    desc: "Um espaço seguro para errar, aprender e evoluir sem pressão.",
  },
  {
    icon: Zap,
    title: "Partidas Dinâmicas",
    desc: "7 minutos ou 2 gols. Ritmo rápido, diversão garantida.",
  },
];

export const stats = [
  { icon: Timer, value: "7", label: "MINUTOS", desc: "por partida" },
  { icon: Target, value: "2", label: "GOLS", desc: "para vencer" },
  { icon: Shield, value: "4", label: "EQUIPES", desc: "por resenha" },
  { icon: MessageCircle, value: "0", label: "JULGAMENTOS", desc: "sempre" },
];

export const SPONSOR = {
  name: null,
  tagline: null,
  offer: null,
  logo: null,
  url: null,
  cta: null,
};

export const KITS_DATA = [
  {
    id: "oficial",
    name: "Uniforme Oficial",
    description:
      "Vista a paixão pelo Resenha FC com nosso uniforme oficial. Qualidade, conforto e um só objetivo: jogar junto!",
    image: "/images/kits/kit-1-2027.png",
    label: "UNIFORME OFICIAL",
    lot: "2º LOTE DE 2027",
  },
  {
    id: "compressao",
    name: "Camisa de Compressão",
    description:
      "Performance e identidade dentro e fora de campo. Segunda pele oficial Resenha FC.",
    image: "/images/kits/kit-termico-1.png",
    label: "SEGUNDA PELE",
    lot: "2º LOTE DE 2027",
  },
];

export const actualLote = {
  lote: "fev - 2027",
  sell: 0,
  total: 10,
};

export const slides = [
  {
    image: "/images/banners/hero-banner-1.jpeg",
    subtitle: "resenhas semanais",
    title: "JOGO GARANTIDO.",
    titleLine2: "POR APENAS",
    titleLine3: "R$ 30,00.",
    description: "Partidas dinâmicas, bola rolando e diversão na certa.",
    cta: { label: "Quero Participar", link: "/#sobre" },
  },
  {
    image: "/images/banners/hero-banner-2.jpeg",
    subtitle: "novo lote aberto",
    title: "CONFORTO.",
    titleLine2: "QUALIDADE.",
    titleLine3: "ESTILO.",
    description: "Garanta o seu uniforme personalizado no próximo lote.",
    cta: { label: "Garantir meu Kit", link: "/#kits" },
  },
  {
    image: "/images/banners/hero-banner-3.jpeg",
    subtitle: "seja nosso parceiro",
    title: "PATROCINE",
    titleLine2: "O PROJETO",
    titleLine3: "RESENHA FC.",
    description: "Apoie o nosso time e dê mais visibilidade à sua marca.",
    cta: { label: "Seja Patrocinador", link: "/#sponsor" },
  },
];
