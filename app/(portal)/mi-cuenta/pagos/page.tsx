import Link from "next/link";
import {IconArrowLeft, IconDownload} from "@tabler/icons-react";
import {Container} from "@/components/container";
import {Button} from "@/components/ui/button";

const SAMPLE_PAYMENTS = [
    {
        id: "B001-000412",
        date: "18 Dic 2026",
        plan: "Plan Fitnow (4 sedes)",
        method: "Izipay · Yape QR",
        amount: "S/ 89.00",
        status: "Pagado",
    },
    {
        id: "B001-000289",
        date: "18 Nov 2026",
        plan: "Plan Fitnow (4 sedes)",
        method: "Izipay · Tarjeta",
        amount: "S/ 89.00",
        status: "Pagado",
    },
];

export default function PaymentsHistoryPage() {
    return (
        <div className="min-h-dvh bg-[#0A0A0B] text-[#FAFAFA]">
            <header className="border-b border-white/15">
                <Container className="h-16 flex items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] inline-flex items-center gap-1.5"
                    >
                        <IconArrowLeft size={16} stroke={1.5} />
                        <span>Volver al inicio</span>
                    </Link>
                    <span className="font-heading text-base font-bold">
            FITNOW <span className="text-[#00E5FF]">GYM</span>
          </span>
                </Container>
            </header>

            <main className="py-10 lg:py-14">
                <Container className="flex flex-col gap-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <h1 className="font-heading text-2xl lg:text-3xl font-bold">
                                Historial de pagos y suscripciones
                            </h1>
                            <p className="text-sm text-[#A1A1AA] mt-1">
                                Consulta tus renovaciones, método de pago y comprobantes.
                            </p>
                        </div>
                        <Button
                            asChild
                            className="h-10 px-5 rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold self-start sm:self-auto"
                        >
                            <Link href="/checkout?plan=fitnow">Renovar plan</Link>
                        </Button>
                    </div>

                    <div className="rounded-md border border-[#27272A] overflow-x-auto bg-[#121215]">
                        <table className="w-full text-left text-sm min-w-[640px]">
                            <thead className="border-b border-[#27272A] text-xs text-[#A1A1AA]">
                            <tr>
                                <th className="py-3.5 px-4 font-medium">Comprobante</th>
                                <th className="py-3.5 px-4 font-medium">Fecha</th>
                                <th className="py-3.5 px-4 font-medium">Plan</th>
                                <th className="py-3.5 px-4 font-medium">Método</th>
                                <th className="py-3.5 px-4 font-medium">Monto</th>
                                <th className="py-3.5 px-4 font-medium">Estado</th>
                                <th className="py-3.5 px-4 font-medium text-right">Boleta</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-[#27272A]">
                            {SAMPLE_PAYMENTS.map((payment) => (
                                <tr key={payment.id} className="hover:bg-white/[0.02]">
                                    <td className="py-3.5 px-4 font-medium tabular-nums">
                                        {payment.id}
                                    </td>
                                    <td className="py-3.5 px-4 text-[#A1A1AA] tabular-nums">
                                        {payment.date}
                                    </td>
                                    <td className="py-3.5 px-4">{payment.plan}</td>
                                    <td className="py-3.5 px-4 text-[#A1A1AA]">
                                        {payment.method}
                                    </td>
                                    <td className="py-3.5 px-4 font-semibold tabular-nums">
                                        {payment.amount}
                                    </td>
                                    <td className="py-3.5 px-4 text-[#00E5FF] font-medium">
                                        {payment.status}
                                    </td>
                                    <td className="py-3.5 px-4 text-right">
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] hover:text-[#FAFAFA]"
                                        >
                                            <IconDownload size={15} stroke={1.5} />
                                            <span>PDF</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </Container>
            </main>
        </div>
    );
}