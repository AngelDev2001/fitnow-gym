import Link from "next/link";
import {Container} from "@/components/container";
import {Button} from "@/components/ui/button";
import {GYM_BRANCHES} from "@/data/fitnow";

export function LocationsSection() {
    return (
        <section
            id="sedes"
            className="w-full bg-[#FAFAFA] text-[#09090B] py-16 lg:py-24"
        >
            <Container className="flex flex-col gap-10 lg:gap-12">
                {/* Encabezado asimétrico */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                    <div className="lg:col-span-4 lg:pt-1.5">
            <span className="text-sm font-semibold text-[#52525B]">
              Lima Sur · SJM y Chorrillos
            </span>
                    </div>

                    <div className="lg:col-span-8 flex flex-col gap-4">
                        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-[#09090B] text-balance">
                            Un gimnasio diseñado para que entrenes en serio y sin esperas.
                        </h2>
                        <p className="text-base text-[#52525B] max-w-3xl">
                            Equipamiento de alto tráfico, ambiente enfocado y cuatro sedes
                            ubicadas estratégicamente en San Juan de Miraflores y Chorrillos
                            para que elijas la que mejor encaja en tu rutina.
                        </p>
                    </div>
                </div>

                {/* Fotografía panorámica B&N */}
                <div className="w-full overflow-hidden rounded-md">
                    <img
                        src="/images/panoramic-sled.jpg"
                        alt="Atleta entrenando fuerza con trineo en FITNOW GYM"
                        className="w-full h-56 sm:h-72 lg:h-[420px] object-cover grayscale contrast-125"
                    />
                </div>

                {/* Grid abierto de 4 sedes (sin cajas pesadas) */}
                <div className="border-t border-[#E4E4E7]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E4E4E7]">
                        {GYM_BRANCHES.map((branch, index) => (
                            <div
                                key={branch.id}
                                className={`py-7 lg:pt-8 lg:pb-0 flex flex-col justify-between gap-6 ${
                                    index === 0
                                        ? "lg:pr-6"
                                        : index === GYM_BRANCHES.length - 1
                                            ? "lg:pl-6"
                                            : "lg:px-6"
                                } ${index >= 2 ? "sm:border-t sm:border-[#E4E4E7] lg:border-t-0" : ""} ${
                                    index % 2 === 1 ? "sm:pl-6 sm:border-l sm:border-[#E4E4E7] lg:border-l-0" : "sm:pr-6"
                                }`}
                            >
                                <div className="flex flex-col gap-4">
                                    <div>
                                        <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                                            {branch.name}
                                        </h3>
                                        <p className="text-sm text-[#52525B]">{branch.district}</p>
                                    </div>

                                    <div className="flex flex-col gap-2.5 pt-3 border-t border-[#E4E4E7]">
                                        <div className="flex flex-col">
                                            <span className="text-xs text-[#52525B]">Lun a Sáb</span>
                                            <span className="text-sm font-semibold text-[#09090B] tabular-nums">
                        {branch.weekdaysHours}
                      </span>
                                        </div>
                                        <div className="flex flex-col">
                      <span className="text-xs text-[#52525B]">
                        {branch.sundayLabel}
                      </span>
                                            <span className="text-sm font-semibold text-[#09090B] tabular-nums">
                        {branch.sundayHours}
                      </span>
                                        </div>
                                    </div>
                                </div>

                                <Button
                                    asChild
                                    variant="outline"
                                    className="h-10 w-full rounded-md border-[#09090B] bg-transparent text-[#09090B] hover:bg-[#09090B] hover:text-[#FAFAFA] font-semibold transition-colors"
                                >
                                    <Link href={`/checkout?sede=${branch.id}`}>
                                        Inscribirme aquí
                                    </Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}