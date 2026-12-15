import Link from 'next/link';
import {cn} from '@/lib/utils';

interface BrandLogoProps {
    className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
    return (
        <Link
            href="/#top"
            className={cn(
                'inline-flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                className
            )}
            aria-label="FITNOW GYM - Inicio"
        >
            <img src="/logo.png" className="h-8 w-8 shrink-0" alt=""/>
            <div className="flex items-baseline gap-1.5">
        <span className="font-heading text-lg font-bold tracking-normal text-foreground">
          FITNOW
        </span>
                <span className="font-heading text-lg font-bold tracking-normal text-primary">
          GYM
        </span>
            </div>
        </Link>
    );
}