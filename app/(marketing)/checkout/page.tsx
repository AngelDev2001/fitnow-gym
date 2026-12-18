import {Suspense} from "react";
import Link from "next/link";
import {Container} from "@/components/container";
import {CheckoutClient, CheckoutHeader,} from "@/components/checkout/checkout-client";

export default function CheckoutPage() {
    return (
        <div className="min-h-dvh flex flex-col bg-[#F4F4F5]">
            <CheckoutHeader />

            <Suspense
                fallback={
                    <Container className="py-12 text-sm text-[#52525B]">
                        Cargando formulario de pago...
                    </Container>
                }
            >
                <CheckoutClient />
            </Suspense>

            <footer className="mt-auto bg-[#0A0A0B] text-[#A1A1AA] border-t border-white/15 py-5">
                <Container className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="tabular-nums">
            © 2026 FITNOW GYM ·{" "}
              <Link
                  href="/libro-de-reclamaciones"
                  className="hover:text-[#FAFAFA]"
              >
              Libro de Reclamaciones
            </Link>
          </span>
                    <span>Desarrollado por Killa Digital</span>
                </Container>
            </footer>
        </div>
    );
}