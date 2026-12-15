'use client';

import {Button} from '@/components/ui/button';
import {Container} from '@/components/container';
import {type BranchId, GYM_BRANCHES} from '@/lib/gym-data';

interface BranchesSectionProps {
    onSelectBranch: (branchId: BranchId) => void;
}

export function BranchesSection({ onSelectBranch }: BranchesSectionProps) {
    return (
        <section id="sedes" className="scroll-mt-24 py-12 lg:py-16">
            <Container className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <h2 className="font-heading text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                        Tres sedes en San Juan de Miraflores
                    </h2>
                    <p className="text-base tracking-normal text-muted-foreground">
                        Entrena en tu sede favorita o accede a las 3 sedes con los planes Fitnow y VIP.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
                    {GYM_BRANCHES.map((branch) => (
                        <article
                            key={branch.id}
                            className="flex h-full flex-col justify-between gap-6 rounded-md border border-border bg-card p-6"
                        >
                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-heading text-2xl font-semibold tracking-normal text-foreground">
                                            {branch.name}
                                        </h3>
                                        {branch.sundayBadge && (
                                            <span className="rounded-md border border-primary/40 bg-secondary px-2.5 py-1 text-xs font-medium tracking-normal text-primary">
                        {branch.sundayBadge}
                      </span>
                                        )}
                                    </div>
                                    <span className="text-sm tracking-normal text-muted-foreground">
                    {branch.zoneLabel}
                  </span>
                                </div>

                                <div className="flex flex-col divide-y divide-border border-t border-border">
                                    <div className="flex items-center justify-between gap-2 py-3">
                    <span className="text-sm tracking-normal text-muted-foreground">
                      Lunes a Sábado
                    </span>
                                        <span className="text-sm font-semibold tabular-nums tracking-normal text-foreground">
                      {branch.weekdaySchedule}
                    </span>
                                    </div>
                                    <div className="flex items-center justify-between gap-2 pt-3">
                                        <span className="text-sm tracking-normal text-muted-foreground">Domingos</span>
                                        <span
                                            className={
                                                branch.sundayBadge
                                                    ? 'text-sm font-semibold tabular-nums tracking-normal text-primary'
                                                    : 'text-sm font-semibold tabular-nums tracking-normal text-foreground'
                                            }
                                        >
                      {branch.sundaySchedule}
                    </span>
                                    </div>
                                </div>
                            </div>

                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => onSelectBranch(branch.id)}
                                className="h-10 w-full rounded-md border border-border bg-secondary px-4 text-sm font-semibold tracking-normal text-foreground hover:bg-border"
                            >
                                Inscribirme en {branch.name}
                            </Button>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}