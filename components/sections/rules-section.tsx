import {IconAlertTriangle} from '@tabler/icons-react';
import {Container} from '@/components/container';
import {GYM_RULES_COLUMNS} from '@/lib/gym-data';

export function RulesSection() {
    return (
        <section id="reglamento" className="scroll-mt-24 py-12 lg:py-16">
            <Container className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <h2 className="font-heading text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                        Cultura y reglamento FIT NOW
                    </h2>
                    <p className="text-base tracking-normal text-muted-foreground">
                        Normas claras de convivencia, higiene y cuidado del equipamiento en nuestras tres sedes.
                    </p>
                </div>

                {/* Aviso obligatorio de toalla y DNI (borde perimetral uniforme de 1px) */}
                <div className="flex items-start gap-4 rounded-md border border-primary/50 bg-card p-6">
                    <IconAlertTriangle size={24} stroke={1.5} className="mt-0.5 shrink-0 text-primary" />
                    <div className="flex flex-col gap-1">
                        <h3 className="font-heading text-lg font-semibold tracking-normal text-foreground">
                            Uso obligatorio de toalla personal en recepción y sala
                        </h3>
                        <p className="text-sm tracking-normal text-muted-foreground">
                            Antes de ingresar deberás mostrar tu toalla personal y brindar tu número de DNI en
                            recepción. Sin toalla el acceso será denegado sin excepción.
                        </p>
                    </div>
                </div>

                {/* 3 Columnas de Normas */}
                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
                    {GYM_RULES_COLUMNS.map((column) => (
                        <article
                            key={column.title}
                            className="flex h-full flex-col gap-4 rounded-md border border-border bg-card p-6"
                        >
                            <h3 className="font-heading text-lg font-semibold tracking-normal text-foreground">
                                {column.title}
                            </h3>
                            <ul className="flex flex-col gap-3 border-t border-border pt-4">
                                {column.rules.map((rule) => (
                                    <li
                                        key={rule}
                                        className="flex items-start gap-2 text-sm tabular-nums tracking-normal text-muted-foreground"
                                    >
                    <span className="text-primary" aria-hidden="true">
                      •
                    </span>
                                        <span>{rule}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}