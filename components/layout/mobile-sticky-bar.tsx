import Link from "next/link";
import {Button} from "@/components/ui/button";

export function MobileStickyBar() {
    return (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A0A0B]/95 backdrop-blur border-t border-white/15 px-4 py-3 grid grid-cols-2 gap-3">
            <Button
                asChild
                variant="outline"
                className="h-10 rounded-md border-white/25 bg-transparent text-[#FAFAFA] hover:bg-white/10 font-semibold"
            >
                <Link href="#sedes">Sedes</Link>
            </Button>
            <Button
                asChild
                className="h-10 rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold"
            >
                <Link href="/checkout">Inscribirme</Link>
            </Button>
        </div>
    );
}