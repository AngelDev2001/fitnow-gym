"use client";

import {useEffect, useState} from "react";
import Link from "next/link";
import {IconChevronLeft, IconChevronRight} from "@tabler/icons-react";
import {Container} from "@/components/container";
import {Button} from "@/components/ui/button";
import {HERO_SLIDES} from "@/data/fitnow";

export function HeroSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentSlide = HERO_SLIDES[currentIndex];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
        }, 6500);
        return () => clearInterval(timer);
    }, []);

    const goToPrevious = () => {
        setCurrentIndex(
            (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
        );
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    };

    return (
        <section
            id="top"
            className="relative w-full min-h-[600px] lg:min-h-[700px] bg-[#0A0A0B] flex flex-col justify-end overflow-hidden"
        >
            {/* Imagen de fondo */}
            <img
                src={currentSlide.imageSrc}
                alt={currentSlide.imageAlt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
            />

            {/* Scrim direccional para legibilidad en Desktop y Mobile */}
            <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(90deg, rgba(10,10,11,0.92) 0%, rgba(10,10,11,0.68) 52%, rgba(10,10,11,0.28) 100%), linear-gradient(180deg, rgba(10,10,11,0.62) 0%, rgba(10,10,11,0.16) 38%, rgba(10,10,11,0.92) 100%)",
                }}
            />

            {/* Contenido principal */}
            <Container className="relative z-20 pt-28 pb-8 lg:pb-12 flex flex-col gap-10 lg:gap-14">
                <div className="max-w-3xl flex flex-col gap-5">
                    <h1 className="font-heading text-3xl sm:text-4xl lg:text-[52px] font-bold leading-[1.12] text-[#FAFAFA] text-balance">
                        {currentSlide.title}
                    </h1>

                    <p className="text-base lg:text-lg text-[#FAFAFA]/85 tabular-nums max-w-2xl">
                        {currentSlide.subtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                        <Button
                            asChild
                            className="h-10 px-6 rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold w-full sm:w-auto"
                        >
                            <Link href="#planes">Ver planes</Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-10 px-6 rounded-md border-white/30 bg-transparent hover:bg-white/10 hover:border-white/60 text-[#FAFAFA] font-semibold w-full sm:w-auto"
                        >
                            <Link href="#sedes">Explorar sedes</Link>
                        </Button>
                    </div>
                </div>

                {/* Controles del Slider */}
                <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-6">
            <span className="text-sm font-semibold text-[#FAFAFA] tabular-nums shrink-0">
              {currentSlide.counter}
            </span>

                        <div className="flex items-center gap-1.5 sm:gap-2">
                            {HERO_SLIDES.map((slide, index) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    onClick={() => setCurrentIndex(index)}
                                    aria-label={`Ir al slide ${index + 1}`}
                                    className={`h-1 w-7 sm:w-14 rounded-sm transition-colors ${
                                        index === currentIndex
                                            ? "bg-[#00E5FF]"
                                            : "bg-white/25 hover:bg-white/50"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={goToPrevious}
                            aria-label="Slide anterior"
                            className="w-10 h-10 rounded-md border border-white/25 hover:border-white/60 text-[#FAFAFA] flex items-center justify-center transition-colors"
                        >
                            <IconChevronLeft size={18} stroke={1.5} />
                        </button>
                        <button
                            type="button"
                            onClick={goToNext}
                            aria-label="Siguiente slide"
                            className="w-10 h-10 rounded-md border border-white/25 hover:border-white/60 text-[#FAFAFA] flex items-center justify-center transition-colors"
                        >
                            <IconChevronRight size={18} stroke={1.5} />
                        </button>
                    </div>
                </div>
            </Container>
        </section>
    );
}