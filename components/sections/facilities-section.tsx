import Image from 'next/image';
import {Container} from '@/components/container';
import {GYM_FACILITIES} from '@/lib/gym-data';
import {cn} from '@/lib/utils';

export function FacilitiesSection() {
    return (
        <section id="instalaciones" className="scroll-mt-24 py-12 lg:py-16">
            <Container className="flex flex-col gap-6">
                <h2 className="font-heading text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                    Equipamiento pensado para entrenar sin esperas
                </h2>

                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                    {GYM_FACILITIES.map((item) => (
                        <article
                            key={item.number}
                            className={cn(
                                'flex h-full flex-col overflow-hidden rounded-md border border-border bg-card',
                                item.colSpanClass
                            )}
                        >
                            <div className="relative h-60 w-full border-b border-border bg-background">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    unoptimized
                                    sizes="(max-width: 1024px) 100vw, 58vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-col gap-2 p-6">
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="font-heading text-lg font-semibold tracking-normal text-foreground">
                                        {item.title}
                                    </h3>
                                    <span className="text-xs font-medium tabular-nums tracking-normal text-primary">
                    {item.number}
                  </span>
                                </div>
                                <p className="text-sm tracking-normal text-muted-foreground">{item.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}