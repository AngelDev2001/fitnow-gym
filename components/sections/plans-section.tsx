import Link from "next/link";
import {IconCheck, IconX} from "@tabler/icons-react";
import {Container} from "@/components/container";
import {Button} from "@/components/ui/button";

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PlanItem {
  id: "black" | "fitnow" | "vip";
  name: string;
  price: string;
  badge?: string;
  ctaLabel: string;
  featured?: boolean;
  features: PlanFeature[];
}

const PLANS: PlanItem[] = [
  {
    id: "black",
    name: "Plan Black",
    price: "S/ 69",
    ctaLabel: "Elegir Plan Black",
    features: [
      { text: "Uso libre de máquinas en todo momento", included: true },
      { text: "Acceso a 1 sede a tu elección", included: true },
      { text: "1 ingreso por día en horario completo", included: true },
      { text: "Sin asesoría de entrenadores en sala", included: false },
    ],
  },
  {
    id: "fitnow",
    name: "Plan Fitnow",
    price: "S/ 89",
    badge: "Más elegido",
    ctaLabel: "Empezar con Fitnow",
    featured: true,
    features: [
      { text: "Uso libre de máquinas en todo momento", included: true },
      {
        text: "Asesoría de entrenadores en sala (uso, técnica y ejecución)",
        included: true,
      },
      {
        text: "Acceso a las 4 sedes (Canevaro, Av., Pasaje y Chorrillos Av. Huaylas)",
        included: true,
      },
      { text: "1 ingreso por día en horario completo", included: true },
    ],
  },
  {
    id: "vip",
    name: "Plan VIP",
    price: "S/ 109",
    ctaLabel: "Elegir Plan VIP",
    features: [
      { text: "Todo lo incluido en el Plan Fitnow", included: true },
      { text: "Asesoría nutricional incluida", included: true },
      {
        text: "Hasta 5 invitados gratis al mes (1 por visita)",
        included: true,
      },
      {
        text: "Acceso a las 4 sedes (Canevaro, Av., Pasaje y Chorrillos Av. Huaylas)",
        included: true,
      },
    ],
  },
];

export function PlansSection() {
  return (
      <section
          id="planes"
          className="w-full bg-[#FAFAFA] text-[#09090B] py-16 lg:py-24"
      >
        <Container className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#09090B]">
              Elige el plan que va contigo
            </h2>
            <p className="text-base text-[#52525B]">
              Membresías mensuales individuales con un ingreso diario. Sin
              contratos largos ni costos ocultos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PLANS.map((plan) => (
                <article
                    key={plan.id}
                    className={`p-6 rounded-md bg-[#FFFFFF] border border-[#E4E4E7] flex flex-col justify-between gap-6 h-full ${
                        plan.featured ? "border-t-[3px] border-t-[#00E5FF]" : ""
                    }`}
                >
                  <div className="flex flex-col gap-5">
                    <header className="flex flex-col gap-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-heading text-lg font-semibold text-[#09090B]">
                          {plan.name}
                        </h3>
                        {plan.badge && (
                            <span className="text-xs font-medium text-[#09090B]">
                        {plan.badge}
                      </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-1.5">
                    <span className="font-heading text-3xl lg:text-4xl font-bold text-[#09090B] tabular-nums">
                      {plan.price}
                    </span>
                        <span className="text-sm text-[#52525B]">/ mes</span>
                      </div>
                    </header>

                    <ul className="flex flex-col gap-3 pt-4 border-t border-[#E4E4E7]">
                      {plan.features.map((feature) => (
                          <li key={feature.text} className="flex items-start gap-2.5">
                            {feature.included ? (
                                <IconCheck
                                    size={16}
                                    stroke={1.5}
                                    className="mt-0.5 text-[#09090B] shrink-0"
                                />
                            ) : (
                                <IconX
                                    size={16}
                                    stroke={1.5}
                                    className="mt-0.5 text-[#71717A] shrink-0"
                                />
                            )}
                            <span
                                className={`text-sm ${
                                    feature.included ? "text-[#09090B]" : "text-[#52525B]"
                                }`}
                            >
                        {feature.text}
                      </span>
                          </li>
                      ))}
                    </ul>
                  </div>

                  <footer>
                    {plan.featured ? (
                        <Button
                            asChild
                            className="h-10 w-full rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold"
                        >
                          <Link href={`/checkout?plan=${plan.id}`}>
                            {plan.ctaLabel}
                          </Link>
                        </Button>
                    ) : (
                        <Button
                            asChild
                            variant="outline"
                            className="h-10 w-full rounded-md border-[#09090B] bg-transparent text-[#09090B] hover:bg-[#F4F4F5] font-semibold"
                        >
                          <Link href={`/checkout?plan=${plan.id}`}>
                            {plan.ctaLabel}
                          </Link>
                        </Button>
                    )}
                  </footer>
                </article>
            ))}
          </div>

          <p className="text-sm text-[#52525B] pt-4 border-t border-[#E4E4E7]">
            Paga en línea con tarjeta o Yape vía Izipay, o acércate a recepción con
            Plin o efectivo.
          </p>
        </Container>
      </section>
  );
}