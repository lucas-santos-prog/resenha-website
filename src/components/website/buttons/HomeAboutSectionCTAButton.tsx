import { ArrowRight, ShoppingCart } from "lucide-react";
import Link from "next/link";
const whatsappUrlMessage = `Olá! Vim pelo website.\n\nGostaria de participar de uma resenha! \nComo faço?`;

export default function HomeAboutSectionCTAButton() {
  const whatsappUrl = `https://wa.me/5511939420626?text=${encodeURIComponent(whatsappUrlMessage)}`;
  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-orange font-heading text-sm tracking-[0.2em] uppercase hover:gap-4 transition-all duration-300 group"
    >
      Quero participar da resenha
      <ArrowRight
        size={16}
        className="group-hover:translate-x-1 transition-transform"
      />
    </Link>
  );
}
