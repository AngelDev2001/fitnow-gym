import Image from 'next/image';
import Link from 'next/link';
import {IconBrandFacebook, IconBrandInstagram, IconBrandTiktok, IconBrandYoutube,} from '@tabler/icons-react';
import {Container} from '@/components/container';
import {BrandLogo} from "@/components/brand-logo";

const FOOTER_LINKS = [
  { label: 'Sedes y horarios', href: '/#sedes' },
  { label: 'Instalaciones', href: '/#instalaciones' },
  { label: 'Planes', href: '/#planes' },
  { label: 'Reglamento', href: '/#reglamento' },
  { label: 'Contacto', href: '/#contacto' },
];

const SOCIAL_LINKS = [
  { label: 'TikTok FITNOW GYM', href: 'https://www.tiktok.com', icon: IconBrandTiktok },
  { label: 'Instagram FITNOW GYM', href: 'https://www.instagram.com', icon: IconBrandInstagram },
  { label: 'Facebook FITNOW GYM', href: 'https://www.facebook.com', icon: IconBrandFacebook },
  { label: 'YouTube FITNOW GYM', href: 'https://www.youtube.com', icon: IconBrandYoutube },
];

export function Footer() {
  return (
      <footer className="border-t border-border bg-background pb-20 md:pb-0">
        <Container className="flex flex-col gap-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-12">
            {/* Columna 1: Marca y Sedes */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <BrandLogo />
              <p className="text-sm leading-relaxed tracking-normal text-muted-foreground">
                Centro de entrenamiento físico y musculación con equipamiento completo y asesoría en
                sala.
              </p>
              <p className="text-sm tracking-normal text-muted-foreground">
                San Juan de Miraflores, Lima, Perú · Sedes: Canevaro, Av. y Pasaje.
              </p>
            </div>

            {/* Columna 2: Enlaces en Vertical */}
            <div className="flex flex-col gap-3 lg:col-span-3">
              <h3 className="font-heading text-sm font-semibold tracking-normal text-foreground">
                Navegación
              </h3>
              <nav aria-label="Enlaces del pie de página" className="flex flex-col gap-2.5">
                {FOOTER_LINKS.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="self-start text-sm tracking-normal text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                ))}
              </nav>
            </div>

            {/* Columna 3: Libro de Reclamaciones y Redes Sociales */}
            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
              <div className="flex flex-col items-start gap-2.5 lg:items-end">
              <span className="font-heading text-sm font-semibold tracking-normal text-foreground">
                Atención al consumidor
              </span>
                <Link
                    href="/libro-de-reclamaciones"
                    aria-label="Libro de Reclamaciones"
                    className="inline-flex items-center justify-center rounded-md"
                >
                  <Image
                      src="/complaints-book.png"
                      alt="Libro de Reclamaciones - Conforme al Código de Protección al Consumidor"
                      width={180}
                      height={68}
                      className="h-20 w-auto object-contain"
                  />
                </Link>
              </div>

              <div className="flex flex-col items-start gap-2.5 lg:items-end">
              <span className="font-heading text-sm font-semibold tracking-normal text-foreground">
                Redes sociales
              </span>
                <div className="flex items-center gap-2.5">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                        >
                          <Icon size={20} stroke={1.5} />
                        </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Barra inferior legal y crédito Killa Digital */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <span className="text-sm tabular-nums tracking-normal text-muted-foreground">
            &copy; 2026 FITNOW GYM · Todos los derechos reservados.
          </span>
            <a
                href="https://killa.digital"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium tracking-normal text-muted-foreground transition-colors hover:text-foreground"
            >
              Desarrollado por Killa Digital
            </a>
          </div>
        </Container>
      </footer>
  );
}