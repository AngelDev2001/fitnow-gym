import Link from "next/link";
import {IconBrandApple, IconBrandGooglePlay, IconCheck,} from "@tabler/icons-react";
import {Container} from "@/components/container";

export function AppDownloadSection() {
    return (
        <section
            id="app-movil"
            className="w-full bg-[#F4F4F5] text-[#09090B] py-16 lg:py-24 border-b border-[#E4E4E7]"
        >
            <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Columna Izquierda: Copy + QR + Tiendas */}
                <div className="lg:col-span-6 flex flex-col gap-6">
                    <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] text-[#09090B] text-balance">
                        Tu entrenamiento, dentro y fuera del gimnasio.
                    </h2>
                    <p className="text-base lg:text-lg text-[#52525B] max-w-xl">
                        Descarga gratis la app para personalizar tus rutinas, registrar
                        pesos y repeticiones en segundos, controlar tus descansos y ver tu
                        evolución semana tras semana.
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-5">
                        {/* Código QR */}
                        <div className="p-3 rounded-md bg-[#FFFFFF] border border-[#E4E4E7] self-start shrink-0">
                            <svg
                                className="w-24 h-24 text-[#09090B]"
                                viewBox="0 0 120 120"
                                fill="none"
                                aria-label="Código QR para descargar la app"
                            >
                                <rect
                                    x="8"
                                    y="8"
                                    width="32"
                                    height="32"
                                    rx="2"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <rect x="16" y="16" width="16" height="16" fill="currentColor" />
                                <rect
                                    x="80"
                                    y="8"
                                    width="32"
                                    height="32"
                                    rx="2"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <rect x="88" y="16" width="16" height="16" fill="currentColor" />
                                <rect
                                    x="8"
                                    y="80"
                                    width="32"
                                    height="32"
                                    rx="2"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <rect x="16" y="88" width="16" height="16" fill="currentColor" />
                                <rect x="48" y="12" width="10" height="10" fill="currentColor" />
                                <rect x="64" y="12" width="8" height="14" fill="currentColor" />
                                <rect x="48" y="30" width="14" height="8" fill="currentColor" />
                                <rect x="12" y="48" width="10" height="12" fill="currentColor" />
                                <rect x="28" y="48" width="12" height="8" fill="currentColor" />
                                <rect x="48" y="48" width="24" height="24" rx="4" fill="#09090B" />
                                <circle cx="60" cy="60" r="5" fill="#00E5FF" />
                                <rect x="80" y="48" width="12" height="10" fill="currentColor" />
                                <rect x="98" y="48" width="12" height="12" fill="currentColor" />
                                <rect x="80" y="64" width="14" height="8" fill="currentColor" />
                                <rect x="48" y="82" width="10" height="12" fill="currentColor" />
                                <rect x="64" y="82" width="12" height="8" fill="currentColor" />
                                <rect x="82" y="82" width="10" height="10" fill="currentColor" />
                                <rect x="98" y="82" width="12" height="12" fill="currentColor" />
                                <rect x="48" y="100" width="14" height="10" fill="currentColor" />
                                <rect x="82" y="100" width="28" height="10" fill="currentColor" />
                            </svg>
                        </div>

                        {/* Botones de tiendas */}
                        <div className="flex flex-col gap-3 w-full sm:w-auto">
                            <Link
                                href="#app-movil"
                                className="h-12 px-5 rounded-md bg-[#09090B] hover:bg-[#27272A] text-[#FAFAFA] flex items-center gap-3 transition-colors"
                            >
                                <IconBrandGooglePlay
                                    size={20}
                                    stroke={1.5}
                                    className="text-[#00E5FF] shrink-0"
                                />
                                <span className="text-sm font-semibold">
                  Disponible en Google Play
                </span>
                            </Link>

                            <Link
                                href="#app-movil"
                                className="h-12 px-5 rounded-md bg-[#09090B] hover:bg-[#27272A] text-[#FAFAFA] flex items-center gap-3 transition-colors"
                            >
                                <IconBrandApple
                                    size={20}
                                    stroke={1.5}
                                    className="text-[#00E5FF] shrink-0"
                                />
                                <span className="text-sm font-semibold">
                  Descárgalo en el App Store
                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Columna Derecha: Bloque cian con 2 mockups superpuestos */}
                <div className="lg:col-span-6">
                    <div className="rounded-md bg-[#00E5FF] p-5 sm:p-8 flex items-center justify-center overflow-hidden min-h-[380px] sm:min-h-[460px]">
                        <div className="relative w-full max-w-[460px] h-[350px] sm:h-[390px] flex items-center justify-center">
                            {/* Teléfono 2 (Detrás) */}
                            <div className="hidden sm:flex absolute right-1 top-3 w-[225px] rounded-[22px] bg-[#0A0A0B] border-4 border-[#18181B] p-4 flex-col gap-3 shadow-2xl">
                                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#FAFAFA]">
                    Mis Rutinas
                  </span>
                                    <span className="text-xs font-medium text-[#00E5FF] tabular-nums">
                    Semana 6
                  </span>
                                </div>

                                <div className="p-2.5 rounded-md bg-[#141417] border border-white/10 flex flex-col gap-1">
                  <span className="text-xs font-semibold text-[#FAFAFA]">
                    Empuje · Fuerza
                  </span>
                                    <span className="text-[11px] text-[#A1A1AA] tabular-nums">
                    5 ejercicios · 52 min
                  </span>
                                </div>

                                <div className="p-2.5 rounded-md bg-[#141417] border border-white/10 flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#A1A1AA]">
                      Progreso fuerza
                    </span>
                                        <span className="text-[11px] font-semibold text-[#00E5FF] tabular-nums">
                      +12.5%
                    </span>
                                    </div>
                                    <svg
                                        className="w-full h-20"
                                        viewBox="0 0 180 64"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <rect x="6" y="42" width="18" height="20" rx="2" fill="#27272A" />
                                        <rect x="34" y="34" width="18" height="28" rx="2" fill="#27272A" />
                                        <rect x="62" y="28" width="18" height="34" rx="2" fill="#27272A" />
                                        <rect x="90" y="22" width="18" height="40" rx="2" fill="#27272A" />
                                        <rect
                                            x="118"
                                            y="14"
                                            width="18"
                                            height="48"
                                            rx="2"
                                            fill="#00E5FF"
                                            fillOpacity="0.7"
                                        />
                                        <rect x="146" y="6" width="18" height="56" rx="2" fill="#00E5FF" />
                                    </svg>
                                </div>
                            </div>

                            {/* Teléfono 1 (Adelante) */}
                            <div className="relative sm:absolute sm:left-2 sm:bottom-2 w-full max-w-[260px] sm:w-[245px] rounded-[22px] bg-[#0A0A0B] border-4 border-[#18181B] p-4 flex flex-col gap-3 shadow-2xl z-10">
                                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#00E5FF]">
                    Entrenamiento activo
                  </span>
                                    <span className="text-xs text-[#A1A1AA] tabular-nums">
                    3/4
                  </span>
                                </div>

                                <div className="flex flex-col gap-0.5">
                  <span className="font-heading text-base font-semibold text-[#FAFAFA]">
                    Press Banca Olímpico
                  </span>
                                    <span className="text-xs text-[#A1A1AA]">
                    Pecho · Barra libre
                  </span>
                                </div>

                                {/* Tabla compacta */}
                                <div className="rounded-md bg-[#141417] border border-white/10 p-2.5 flex flex-col gap-2">
                                    <div className="grid grid-cols-4 text-[11px] text-[#A1A1AA]">
                                        <span>Serie</span>
                                        <span>Peso</span>
                                        <span>Reps</span>
                                        <span className="text-right">Estado</span>
                                    </div>

                                    <div className="grid grid-cols-4 items-center text-xs text-[#FAFAFA] pt-1.5 border-t border-white/10">
                                        <span className="tabular-nums">1</span>
                                        <span className="tabular-nums">60 kg</span>
                                        <span className="tabular-nums">10</span>
                                        <span className="flex justify-end text-[#00E5FF]">
                      <IconCheck size={15} stroke={2} />
                    </span>
                                    </div>

                                    <div className="grid grid-cols-4 items-center text-xs text-[#FAFAFA] pt-1.5 border-t border-white/10">
                                        <span className="tabular-nums">2</span>
                                        <span className="tabular-nums">70 kg</span>
                                        <span className="tabular-nums">8</span>
                                        <span className="flex justify-end text-[#00E5FF]">
                      <IconCheck size={15} stroke={2} />
                    </span>
                                    </div>

                                    <div className="grid grid-cols-4 items-center text-xs text-[#FAFAFA] pt-1.5 border-t border-white/10">
                                        <span className="tabular-nums">3</span>
                                        <span className="tabular-nums">75 kg</span>
                                        <span className="tabular-nums">6</span>
                                        <span className="text-right text-[#A1A1AA]">—</span>
                                    </div>
                                </div>

                                {/* Barra de descanso */}
                                <div className="rounded-md bg-[#00E5FF] px-3 py-2 flex items-center justify-between text-[#050507]">
                                    <span className="text-xs font-semibold">Descanso</span>
                                    <span className="text-sm font-bold tabular-nums">00:45</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}