'use client';

import {useState} from 'react';
import Link from 'next/link';
import {IconMenu2, IconX} from '@tabler/icons-react';
import {BrandLogo} from '@/components/brand-logo';
import {Button} from '@/components/ui/button';
import {Container} from '@/components/container';

const NAV_ITEMS = [
  { label: 'Sedes y horarios', href: '/#sedes' },
  { label: 'Instalaciones', href: '/#instalaciones' },
  { label: 'Planes', href: '/#planes' },
  { label: 'Reglamento', href: '/#reglamento' },
  { label: 'Contacto', href: '/#contacto' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleOpenEnrollment = (planName?: string) => {
    setMobileMenuOpen(false);
    window.dispatchEvent(
        new CustomEvent('fitnow:open-enrollment', {
          detail: { plan: planName ?? 'Plan Fitnow' },
        })
    );
  };

  return (
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <Container className="flex items-center justify-between gap-6 py-4">
          <BrandLogo />

          {/* Navegación Desktop */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-semibold tracking-normal text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
            ))}
          </nav>

          {/* Acciones Desktop (h-10, 6px radius) */}
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <Button
                asChild
                variant="secondary"
                className="h-10 rounded-md border border-border bg-secondary px-4 text-sm font-semibold tracking-normal text-secondary-foreground hover:bg-border"
            >
              <Link href="/#sedes">Pase de prueba</Link>
            </Button>
            <Button
                type="button"
                className="h-10 rounded-md bg-primary px-5 text-sm font-semibold tracking-normal text-primary-foreground hover:bg-primary-hover"
                onClick={() => handleOpenEnrollment('Plan Fitnow')}
            >
              Inscribirme
            </Button>
          </div>

          {/* Botón Menú Móvil */}
          <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-10 w-10 rounded-md border border-border bg-secondary text-foreground lg:hidden"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <IconX size={20} stroke={1.5} /> : <IconMenu2 size={20} stroke={1.5} />}
          </Button>
        </Container>

        {/* Menú Desplegable Móvil */}
        {mobileMenuOpen && (
            <div className="border-t border-border bg-card lg:hidden">
              <Container className="flex flex-col gap-4 py-5">
                <nav aria-label="Navegación móvil" className="flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item) => (
                      <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="rounded-md px-3 py-2.5 text-sm font-semibold tracking-normal text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                  ))}
                </nav>
                <div className="grid grid-cols-2 gap-2 border-t border-border pt-4">
                  <Button
                      asChild
                      variant="secondary"
                      className="h-10 w-full rounded-md border border-border bg-secondary text-sm font-semibold tracking-normal text-secondary-foreground hover:bg-border"
                  >
                    <Link href="/#sedes" onClick={() => setMobileMenuOpen(false)}>
                      Pase de prueba
                    </Link>
                  </Button>
                  <Button
                      type="button"
                      className="h-10 w-full rounded-md bg-primary text-sm font-semibold tracking-normal text-primary-foreground hover:bg-primary-hover"
                      onClick={() => handleOpenEnrollment('Plan Fitnow')}
                  >
                    Inscribirme
                  </Button>
                </div>
              </Container>
            </div>
        )}
      </header>
  );
}