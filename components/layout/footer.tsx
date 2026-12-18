import Link from "next/link";
import {IconBrandFacebook, IconBrandInstagram, IconBrandTiktok, IconBrandYoutube,} from "@tabler/icons-react";
import {Container} from "@/components/container";

const EXPLORE_LINKS = [
    { label: "Sedes y horarios", href: "#sedes" },
    { label: "Instalaciones", href: "#instalaciones" },
    { label: "App móvil", href: "#app-movil" },
    { label: "Planes", href: "#planes" },
    { label: "Reglamento", href: "#reglamento" },
];

const SUPPORT_LINKS = [
    { label: "Mi cuenta", href: "/mi-cuenta" },
    { label: "Historial de pagos", href: "/mi-cuenta/pagos" },
    { label: "Contacto y convenios", href: "#contacto" },
    { label: "Preguntas frecuentes", href: "#reglamento" },
];

export function Footer() {
    return (
        <footer className="w-full bg-[#0A0A0B] text-[#FAFAFA] border-t border-white/15 pb-20 lg:pb-0">
            <Container className="py-12 lg:py-14 flex flex-col gap-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Marca */}
                    <div className="lg:col-span-4 flex flex-col gap-3">
                        <Link
                            href="#top"
                            className="font-heading text-lg font-bold text-[#FAFAFA] self-start"
                        >
                            FITNOW <span className="text-[#00E5FF]">GYM</span>
                        </Link>
                        <p className="text-sm text-[#A1A1AA] max-w-xs">
                            Entrenamiento de fuerza y acondicionamiento físico en Lima Sur:
                            San Juan de Miraflores y Chorrillos.
                        </p>
                    </div>

                    {/* Explora (vertical) */}
                    <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-sm font-semibold text-[#FAFAFA]">
              Explora
            </span>
                        <nav aria-label="Explora" className="flex flex-col gap-2">
                            {EXPLORE_LINKS.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors self-start"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Atención (vertical) */}
                    <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="text-sm font-semibold text-[#FAFAFA]">
              Atención
            </span>
                        <nav aria-label="Atención" className="flex flex-col gap-2">
                            {SUPPORT_LINKS.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors self-start"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Libro de Reclamaciones y Redes */}
                    <div className="lg:col-span-3 flex flex-col items-start gap-4">
                        <Link
                            href="/libro-de-reclamaciones"
                        >
                            <img
                                src="/complaints-book.png"
                                alt="Libro de Reclamaciones FITNOW GYM"
                                className="w-48 h-24 object-contain"
                            />
                        </Link>

                        <div className="flex items-center gap-4">
                            <Link
                                href="https://www.tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                            >
                                <IconBrandTiktok size={20} stroke={1.5} />
                            </Link>
                            <Link
                                href="https://www.instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                            >
                                <IconBrandInstagram size={20} stroke={1.5} />
                            </Link>
                            <Link
                                href="https://www.facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                            >
                                <IconBrandFacebook size={20} stroke={1.5} />
                            </Link>
                            <Link
                                href="https://www.youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                            >
                                <IconBrandYoutube size={20} stroke={1.5} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Barra inferior legal */}
                <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[#A1A1AA]">
          <span className="tabular-nums">
            © 2026 FITNOW GYM · Todos los derechos reservados.
          </span>
                    <span>Desarrollado por Killa Digital</span>
                </div>
            </Container>
        </footer>
    );
}