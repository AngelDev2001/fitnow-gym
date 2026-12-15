'use client';

import {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {IconChevronLeft, IconChevronRight} from '@tabler/icons-react';
import {Button} from '@/components/ui/button';
import {Container} from '@/components/container';
import {HERO_SLIDES} from '@/lib/gym-data';
import {cn} from '@/lib/utils';

interface HeroSectionProps {
  onOpenEnrollment: () => void;
}

export function HeroSection({ onOpenEnrollment }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const activeSlide = HERO_SLIDES[currentSlide];

  function handlePrev() {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function handleNext() {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  return (
      <section
          id="top"
          className="relative w-full overflow-hidden border-b border-border bg-background"
      >
        {/* Imagen de fondo full-bleed con next/image */}
        <Image
            src={activeSlide.image}
            alt={activeSlide.alt}
            fill
            unoptimized
            priority={currentSlide === 0}
            sizes="100vw"
            className="object-cover transition-opacity duration-300"
        />

        {/* Degradado direccional oscuro para contraste tipográfico */}
        <div
            className="absolute inset-0"
            style={{
              background:
                  'linear-gradient(90deg, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.74) 52%, rgba(9,9,11,0.35) 100%)',
            }}
            aria-hidden="true"
        />

        {/* Contenido interno dentro de <Container> */}
        <Container className="relative z-10 flex min-h-[580px] flex-col justify-between gap-12 py-12 lg:min-h-[660px] lg:py-16">
          <div className="flex flex-col gap-6 pt-4 lg:w-7/12">
            <div className="self-start rounded-md border border-border bg-card/90 px-3.5 py-1.5">
            <span className="text-xs font-medium tabular-nums tracking-normal text-foreground">
              San Juan de Miraflores · 3 Sedes: Canevaro, Av. y Pasaje
            </span>
            </div>

            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-normal text-foreground text-balance sm:text-5xl lg:text-[52px]">
              {activeSlide.title}
            </h1>

            <p className="text-base leading-relaxed tracking-normal text-foreground/90 text-balance sm:text-lg">
              {activeSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                  type="button"
                  onClick={onOpenEnrollment}
                  className="h-10 rounded-md bg-primary px-5 text-sm font-semibold tracking-normal text-primary-foreground hover:bg-primary-hover"
              >
                Elegir mi plan
              </Button>
              <Button
                  asChild
                  variant="secondary"
                  className="h-10 rounded-md border border-border bg-card/90 px-5 text-sm font-semibold tracking-normal text-foreground hover:bg-secondary"
              >
                <Link href="#sedes">Ver sedes y horarios</Link>
              </Button>
            </div>
          </div>

          {/* Controles del Slider */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
            <div className="flex flex-col gap-2">
            <span className="text-xs font-medium tabular-nums tracking-normal text-foreground">
              {activeSlide.counterLabel}
            </span>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, index) => (
                    <button
                        key={slide.id}
                        type="button"
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Slide ${index + 1}: ${slide.shortTitle}`}
                        className={cn(
                            'h-1 w-14 rounded-sm transition-colors sm:w-16',
                            index === currentSlide
                                ? 'bg-primary'
                                : 'bg-border hover:bg-muted-foreground'
                        )}
                    />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={handlePrev}
                  aria-label="Slide anterior"
                  className="h-10 w-10 rounded-md border border-border bg-card/90 text-foreground hover:bg-secondary"
              >
                <IconChevronLeft size={18} stroke={1.5} />
              </Button>
              <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={handleNext}
                  aria-label="Siguiente slide"
                  className="h-10 w-10 rounded-md border border-border bg-card/90 text-foreground hover:bg-secondary"
              >
                <IconChevronRight size={18} stroke={1.5} />
              </Button>
            </div>
          </div>
        </Container>
      </section>
  );
}