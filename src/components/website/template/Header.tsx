"use client";

import { useState, useEffect } from "react";

import { Menu, X, Settings, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";

const LOGO = "/images/logo.png";

const navLinks = [
  { label: "Início", path: "/" },
  { label: "Sobre", path: "/#sobre" },
  { label: "comprar kit", path: "/#kits" },
  { label: "patrocínio", path: "/#sponsor" },
];

const user = {
  role: "USER",
};

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <img
        src={LOGO}
        alt="Inter del Valle"
        className="h-12 w-12 object-contain group-hover:scale-110 transition-transform duration-300"
      />
      <div className="hidden sm:block">
        <span className="font-heading text-xl font-bold text-white tracking-wider">
          RESENHA FC
        </span>
        <span className="block text-orange text-[10px] font-mono tracking-[0.3em] uppercase">
          Speak · Play · Repeat
        </span>
      </div>
    </Link>
  );
}

const whatsappUrlMessage = `Olá! Vim pelo website.\n\nGostaria de participar de uma resenha! \nComo faço?`;

export default function Header() {
  const whatsappUrl = `https://wa.me/5511939420626?text=${encodeURIComponent(whatsappUrlMessage)}`;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-md shadow-xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Logo />

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`px-4 py-2 font-heading text-sm tracking-widest uppercase transition-all duration-300 relative group ${
                  pathname === link.path
                    ? "text-orange"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-orange transition-all duration-300 ${
                    pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

            {/* {isAdmin && (
              <Link
                href="/admin"
                className={`px-4 py-2 font-heading text-sm tracking-widest uppercase transition-all duration-300 relative group flex items-center gap-1.5 ${
                  pathname === "/admin"
                    ? "text-orange"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <Settings size={13} />
                Admin
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-orange transition-all duration-300 ${pathname === "/admin" ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            )} */}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2 hover:text-orange transition-colors"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-mid/98 backdrop-blur-xl border-t border-orange/20"
          >
            <div className="px-6 py-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`block px-4 py-3 font-heading text-base tracking-widest uppercase transition-all ${
                    pathname === link.path
                      ? "text-orange border-l-2 border-orange"
                      : "text-white/70 hover:text-white hover:border-l-2 hover:border-white/30"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {/* {isAdmin && (
                <Link
                  href="/admin"
                  className={`flex items-center gap-2 px-4 py-3 font-heading text-base tracking-widest uppercase transition-all ${
                    location.pathname === "/admin"
                      ? "text-orange border-l-2 border-orange"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Settings size={14} /> Admin
                </Link>
              )} */}
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-4 px-4 py-3 bg-orange text-navy font-heading text-base font-bold tracking-widest uppercase text-center rounded-sm"
              >
                Quero Participar
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
