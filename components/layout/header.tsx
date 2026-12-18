"use client";

import { useState } from "react";
import Link from "next/link";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/data/fitnow";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
      <header className="absolute top-0 inset-x-0 z-40 w-full">
        <Container className="py-5 flex items-center justify-between gap-6">
          {/* Logotipo */}
          <Link
              href="#top"
              className="flex items-center gap-2.5 shrink-0"
              onClick={() => setMobileMenuOpen(false)}
          >
            <svg
                className="w-7 h-7 text-[#00E5FF] shrink-0"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
            >
              <circle cx="20.5" cy="7.5" r="3" fill="currentColor" />
              <path
                  d="M8 10.5C11.5 14.5 16.5 15.5 22 14.5C26 13.8 29 11.8 31 9.5C30.5 14.5 26.5 18.5 20.5 19.5L11 28L16.5 19.5C11.5 18.5 8 15 8 10.5Z"
                  fill="currentColor"
              />
              <path
                  d="M18.5 21L25.5 23.5L17.5 29.5L20 25L15.5 24L18.5 21Z"
                  fill="currentColor"
              />
            </svg>
            <span className="font-heading text-lg font-bold text-[#FAFAFA]">
            FITNOW <span className="text-[#00E5FF]">GYM</span>
          </span>
          </Link>

          {/* Navegación Desktop */}
          <nav
              aria-label="Navegación principal"
              className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-[#FAFAFA]/85 hover:text-[#FAFAFA] transition-colors"
                >
                  {link.label}
                </Link>
            ))}
          </nav>

          {/* Acciones Desktop */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Button
                asChild
                variant="ghost"
                className="h-10 px-4 text-[#FAFAFA]/90 hover:text-[#FAFAFA] hover:bg-white/10"
            >
              <Link href="/mi-cuenta">Mi cuenta</Link>
            </Button>
            <Button
                asChild
                className="h-10 px-5 rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold"
            >
              <Link href="/checkout">Inscribirme</Link>
            </Button>
          </div>

          {/* Botón Menú Mobile */}
          <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="lg:hidden w-10 h-10 rounded-md border border-white/25 bg-[#0A0A0B]/70 backdrop-blur flex items-center justify-center text-[#FAFAFA]"
          >
            {mobileMenuOpen ? (
                <IconX size={20} stroke={1.5} />
            ) : (
                <IconMenu2 size={20} stroke={1.5} />
            )}
          </button>
        </Container>

        {/* Menú Desplegable Mobile */}
        {mobileMenuOpen && (
            <div className="lg:hidden bg-[#0A0A0B]/95 backdrop-blur border-b border-white/15">
              <Container className="py-5 flex flex-col gap-3">
                <nav aria-label="Menú móvil" className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                      <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-2.5 text-sm font-medium text-[#FAFAFA]/90 hover:text-[#00E5FF] border-b border-white/10 last:border-b-0"
                      >
                        {link.label}
                      </Link>
                  ))}
                </nav>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button
                      asChild
                      variant="outline"
                      className="h-10 rounded-md border-white/25 bg-transparent text-[#FAFAFA] hover:bg-white/10"
                  >
                    <Link
                        href="/mi-cuenta"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                      Mi cuenta
                    </Link>
                  </Button>
                  <Button
                      asChild
                      className="h-10 rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold"
                  >
                    <Link
                        href="/checkout"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                      Inscribirme
                    </Link>
                  </Button>
                </div>
              </Container>
            </div>
        )}
      </header>
  );
}