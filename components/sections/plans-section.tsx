'use client';

import Image from 'next/image';
import {IconCashBanknote, IconCheck, IconX} from '@tabler/icons-react';
import {Button} from '@/components/ui/button';
import {Container} from '@/components/container';
import {GYM_PLANS, type PlanId} from '@/lib/gym-data';
import {cn} from '@/lib/utils';

interface PlansSectionProps {
    onSelectPlan: (planId: PlanId) => void;
}

const PAYMENT_METHODS = [
    { name: 'Yape', src: '/payment-methods/yape.png' },
    { name: 'Plin', src: '/payment-methods/plin.png' },
    { name: 'Visa', src: '/payment-methods/visa.png' },
    { name: 'Mastercard', src: '/payment-methods/mastercard.png' },
];

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
    return (
        <section id="planes" className="scroll-mt-24 py-12 lg:py-16">
            <Container className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <h2 className="font-heading text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                        Planes mensuales claros en Soles
                    </h2>
                    <p className="text-base tracking-normal text-muted-foreground">
                        Todos nuestros planes son individuales, mensuales y permiten 1 ingreso diario según tu
                        disponibilidad.
                    </p>
                </div>

                {/* Grid de 3 Planes */}
                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
                    {GYM_PLANS.map((plan) => (
                        <article
                            key={plan.id}
                            className={cn(
                                'flex h-full flex-col justify-between gap-6 rounded-md bg-card p-6',
                                plan.featured ? 'border-2 border-primary' : 'border border-border'
                            )}
                        >
                            <div className="flex flex-col gap-4">
                                <header className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="font-heading text-lg font-semibold tracking-normal text-foreground">
                                            {plan.name}
                                        </h3>
                                        {plan.badge && (
                                            <span className="rounded-md border border-primary bg-secondary px-2.5 py-1 text-xs font-medium tracking-normal text-primary">
                        {plan.badge}
                      </span>
                                        )}
                                    </div>
                                    <div className="flex items-baseline gap-1.5">
                    <span className="font-heading text-4xl font-bold tabular-nums tracking-normal text-foreground">
                      S/ {plan.price}
                    </span>
                                        <span className="text-sm tracking-normal text-muted-foreground">
                      {plan.periodLabel}
                    </span>
                                    </div>
                                </header>

                                <ul className="flex flex-col gap-3 border-t border-border pt-4">
                                    {plan.features.map((feature) => (
                                        <li key={feature.text} className="flex items-start gap-2.5">
                                            {feature.included ? (
                                                <IconCheck
                                                    size={16}
                                                    stroke={1.5}
                                                    className="mt-0.5 shrink-0 text-primary"
                                                />
                                            ) : (
                                                <IconX
                                                    size={16}
                                                    stroke={1.5}
                                                    className="mt-0.5 shrink-0 text-muted-foreground"
                                                />
                                            )}
                                            <span
                                                className={cn(
                                                    'text-sm tabular-nums tracking-normal',
                                                    feature.included ? 'text-foreground' : 'text-muted-foreground'
                                                )}
                                            >
                        {feature.text}
                      </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <footer>
                                <Button
                                    type="button"
                                    variant={plan.featured ? 'default' : 'secondary'}
                                    onClick={() => onSelectPlan(plan.id)}
                                    className={cn(
                                        'h-10 w-full rounded-md px-5 text-sm font-semibold tracking-normal',
                                        plan.featured
                                            ? 'bg-primary text-primary-foreground hover:bg-primary-hover'
                                            : 'border border-border bg-secondary text-foreground hover:bg-border'
                                    )}
                                >
                                    {plan.ctaLabel}
                                </Button>
                            </footer>
                        </article>
                    ))}
                </div>

                {/* Métodos de Pago Visuales */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-border bg-card p-4">
          <span className="text-sm font-semibold tracking-normal text-foreground">
            Métodos de pago aceptados en recepción:
          </span>

                    <div className="flex flex-wrap items-center gap-2">
                        {PAYMENT_METHODS.map((method) => (
                            <div
                                key={method.name}
                                className="flex h-10 items-center gap-2 rounded-md border border-border bg-secondary px-3.5"
                            >
                                <Image
                                    src={method.src}
                                    alt={`Logo ${method.name}`}
                                    unoptimized
                                    width={22}
                                    height={22}
                                    className="h-5 w-auto shrink-0 object-contain"
                                />
                                <span className="text-xs font-medium tracking-normal text-foreground">
                  {method.name}
                </span>
                            </div>
                        ))}

                        {/* Efectivo S/ */}
                        <div className="flex h-10 items-center gap-2 rounded-md border border-border bg-secondary px-3.5">
                            <IconCashBanknote size={20} stroke={1.5} className="shrink-0 text-primary" />
                            <span className="text-xs font-medium tabular-nums tracking-normal text-foreground">
                Efectivo S/
              </span>
                        </div>
                    </div>
                </div>

                {/* Nota compacta de condiciones */}
                <p className="text-sm tracking-normal text-muted-foreground">
                    Planes 100% mensuales e individuales · 1 ingreso por día · La vigencia corre desde la
                    fecha indicada al matricularte sin congelamientos, traspasos ni devoluciones. La asesoría
                    en sala es orientación técnica general (no entrenamiento personalizado 1 a 1).
                </p>
            </Container>
        </section>
    );
}