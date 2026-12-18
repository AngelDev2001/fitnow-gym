import {Container} from "@/components/container";

const FACILITY_ZONES = [
    { number: "01", title: "Musculación y peso libre" },
    { number: "02", title: "Máquinas biomecánicas y poleas" },
    { number: "03", title: "Zona cardio y resistencia" },
    { number: "04", title: "Área funcional y lockers" },
];

export function FacilitiesSection() {
    return (
        <section
            id="instalaciones"
            className="w-full bg-[#0A0A0B] text-[#FAFAFA]"
        >
            {/* Bloque fotográfico full-bleed */}
            <div className="relative w-full min-h-[340px] lg:min-h-[460px] flex items-center overflow-hidden">
                <img
                    src="/images/hero-weight-room.jpg"
                    alt="Interior de la sala de musculación FITNOW GYM"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />

                <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(90deg, rgba(10,10,11,0.45) 0%, rgba(10,10,11,0.72) 52%, rgba(10,10,11,0.94) 100%)",
                    }}
                />

                <Container className="relative z-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-6 lg:col-start-7">
                        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[#FAFAFA] text-balance">
                            Todo lo que necesitas para progresar en cada sesión.
                        </h2>
                    </div>
                </Container>
            </div>

            {/* Lista de 4 áreas numeradas */}
            <div className="border-t border-white/15">
                <Container>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
                        {FACILITY_ZONES.map((zone, index) => (
                            <div
                                key={zone.number}
                                className={`py-7 lg:py-8 flex flex-col gap-2 ${
                                    index === 0
                                        ? "lg:pr-6"
                                        : index === FACILITY_ZONES.length - 1
                                            ? "lg:pl-6"
                                            : "lg:px-6"
                                } ${index >= 2 ? "sm:border-t sm:border-white/15 lg:border-t-0" : ""} ${
                                    index % 2 === 1 ? "sm:pl-6 sm:border-l sm:border-white/15 lg:border-l-0" : "sm:pr-6"
                                }`}
                            >
                <span className="text-xs font-semibold text-[#00E5FF] tabular-nums">
                  {zone.number}
                </span>
                                <h3 className="font-heading text-lg font-semibold text-[#FAFAFA]">
                                    {zone.title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </Container>
            </div>
        </section>
    );
}