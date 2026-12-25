import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Resenha FC | Futebol e idiomas sem julgamentos",
    template: "%s | Resenha FC",
  },
  description:
    "Time de futebol para praticar idiomas estrangeiros em campo e na resenha. Um espaço sem julgamentos onde errar faz parte da evolução — e patrocínios ganham visibilidade real.",
  keywords: [
    "Resenha FC",
    "futebol e idiomas",
    "praticar idiomas em campo",
    "conversação em idiomas",
    "patrocínio esportivo",
  ],
  openGraph: {
    title: "Resenha FC | Futebol e idiomas sem julgamentos",
    description:
      "Pratique idiomas estrangeiros jogando futebol em um ambiente acolhedor, sem julgamentos e com foco em evolução.",
    type: "website",
    locale: "pt_BR",
    siteName: "Resenha FC",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resenha FC | Futebol e idiomas sem julgamentos",
    description: "Futebol, resenha e prática de idiomas sem medo de errar.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
