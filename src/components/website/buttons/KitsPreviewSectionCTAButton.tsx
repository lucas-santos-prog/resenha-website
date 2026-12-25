import { ArrowRight, ShoppingCart } from "lucide-react";
import Link from "next/link";

const whatsappUrlMessage = `Olá! Vim pelo website.\n\nGostaria de garantir o meu *kit*! \nComo faço para finalizar a reserva?`;

export default function KitsPreviewSectionCTAButton() {
  const whatsappUrl = `https://wa.me/5511939420626?text=${encodeURIComponent(whatsappUrlMessage)}`;

  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-4 rounded-sm bg-primary px-8 py-5 font-heading text-sm font-bold uppercase tracking-[0.18em] text-navy transition-all duration-300 hover:bg-primary/80"
    >
      <ShoppingCart size={20} />
      Reservar o meu
      <ArrowRight
        size={18}
        className="transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}
