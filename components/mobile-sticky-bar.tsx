'use client';

import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {Container} from '@/components/container';

interface MobileStickyBarProps {
    onOpenEnrollment: () => void;
}

export function MobileStickyBar({ onOpenEnrollment }: MobileStickyBarProps) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur md:hidden">
            <Container className="grid grid-cols-2 gap-2 py-3">
                <Button
                    asChild
                    variant="secondary"
                    className="h-10 w-full rounded-md border border-border bg-secondary text-sm font-semibold tracking-normal text-foreground hover:bg-border"
                >
                    <Link href="#sedes">Sedes</Link>
                </Button>
                <Button
                    type="button"
                    onClick={onOpenEnrollment}
                    className="h-10 w-full rounded-md bg-primary text-sm font-semibold tracking-normal text-primary-foreground hover:bg-primary-hover"
                >
                    Inscribirme
                </Button>
            </Container>
        </div>
    );
}