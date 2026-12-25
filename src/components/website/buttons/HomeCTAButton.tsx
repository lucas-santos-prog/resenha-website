import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Link from "next/link";

const whatsappNumber = "5511939420626";

const BePlayer = `Olá! Vim pelo website.

Gostaria de saber como faço para ser jogador?`;

const BeParticipant = `Olá! Vim pelo website.

Gostaria de saber como faço para participar das resenhas do time?`;

const SchedulingAMatch = `Olá! Vim pelo website.

Gostaria de marcar um amistoso contra sua equipe?`;

const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export default function HomeCTAButton() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group mt-10 inline-flex items-center gap-3 rounded-lg bg-primary px-10 py-5 font-heading text-sm font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-primary/80">
        Quero participar
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-65" align="center">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="mb-2 text-lg">Opções</DropdownMenuLabel>

          <DropdownMenuItem>
            <Link
              href={whatsappLink(BePlayer)}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              Quero ser jogador
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem>
            <Link
              href={whatsappLink(BeParticipant)}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              Quero participar da resenha
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem>
            <Link
              href={whatsappLink(SchedulingAMatch)}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer"
            >
              Marcar amistoso
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
