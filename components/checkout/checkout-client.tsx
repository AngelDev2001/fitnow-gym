"use client";

import {useMemo, useState} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {IconArrowLeft, IconCheck, IconCreditCard, IconLock, IconQrcode,} from "@tabler/icons-react";
import {Container} from "@/components/container";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";

interface CheckoutPlan {
    id: "black" | "fitnow" | "vip";
    name: string;
    price: number;
    branchesScope: string;
    benefit: string;
}

const CHECKOUT_PLANS: Record<CheckoutPlan["id"], CheckoutPlan> = {
    black: {
        id: "black",
        name: "Plan Black",
        price: 69,
        branchesScope: "1 sede a elección",
        benefit: "Uso libre de máquinas",
    },
    fitnow: {
        id: "fitnow",
        name: "Plan Fitnow",
        price: 89,
        branchesScope: "Acceso a las 4 sedes (SJM y Chorrillos)",
        benefit: "Asesoría de entrenadores en sala",
    },
    vip: {
        id: "vip",
        name: "Plan VIP",
        price: 109,
        branchesScope: "Acceso a las 4 sedes (SJM y Chorrillos)",
        benefit: "Asesoría nutricional + hasta 5 invitados/mes",
    },
};

const BRANCH_OPTIONS = [
    { id: "canevaro", label: "Sede Canevaro (SJM)" },
    { id: "av", label: "Sede Av. (SJM)" },
    { id: "pasaje", label: "Sede Pasaje (SJM)" },
    { id: "chorrillos", label: "Sede Chorrillos (Av. Huaylas)" },
];

export function CheckoutClient() {
    const searchParams = useSearchParams();

    const initialPlanParam = searchParams.get("plan");
    const initialPlan: CheckoutPlan["id"] =
        initialPlanParam === "black" ||
        initialPlanParam === "fitnow" ||
        initialPlanParam === "vip"
            ? initialPlanParam
            : "fitnow";

    const initialBranchParam = searchParams.get("sede");
    const initialBranch = BRANCH_OPTIONS.some((b) => b.id === initialBranchParam)
        ? (initialBranchParam as string)
        : "canevaro";

    const [selectedPlanId, setSelectedPlanId] =
        useState<CheckoutPlan["id"]>(initialPlan);
    const [selectedBranch, setSelectedBranch] = useState<string>(initialBranch);
    const [paymentMethod, setPaymentMethod] = useState<"card" | "yape">("card");
    const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);

    // Datos del cliente
    const [fullName, setFullName] = useState("");
    const [documentNumber, setDocumentNumber] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [startDate, setStartDate] = useState("");

    // Datos de tarjeta (Izipay embed)
    const [cardNumber, setCardNumber] = useState("");
    const [cardExpiry, setCardExpiry] = useState("");
    const [cardCvv, setCardCvv] = useState("");
    const [cardHolder, setCardHolder] = useState("");

    const [isProcessing, setIsProcessing] = useState(false);
    const [orderCompleted, setOrderCompleted] = useState(false);

    const activePlan = useMemo(
        () => CHECKOUT_PLANS[selectedPlanId],
        [selectedPlanId]
    );

    const formattedPrice = `S/ ${activePlan.price.toFixed(2)}`;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!acceptedTerms) return;
        setIsProcessing(true);

        // Aquí se conectará la generación del formToken de Izipay (/api/izipay/token)
        setTimeout(() => {
            setIsProcessing(false);
            setOrderCompleted(true);
        }, 900);
    };

    if (orderCompleted) {
        return (
            <main className="min-h-[75dvh] bg-[#F4F4F5] text-[#09090B] py-16 lg:py-24">
                <Container className="max-w-xl">
                    <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-md p-8 flex flex-col items-center text-center gap-5">
                        <div className="w-12 h-12 rounded-md bg-[#00E5FF] text-[#050507] flex items-center justify-center">
                            <IconCheck size={24} stroke={2} />
                        </div>
                        <div className="space-y-1.5">
                            <h1 className="font-heading text-2xl font-bold text-[#09090B]">
                                Inscripción registrada
                            </h1>
                            <p className="text-sm text-[#52525B]">
                                Tu solicitud para <strong className="text-[#09090B]">{activePlan.name}</strong>{" "}
                                ({formattedPrice}) fue procesada. Recuerda llevar tu{" "}
                                <strong className="text-[#09090B]">toalla personal y DNI</strong>{" "}
                                en recepción.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
                            <Button
                                asChild
                                className="h-10 flex-1 rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold"
                            >
                                <Link href="/mi-cuenta/pagos">Ver historial de pagos</Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="h-10 flex-1 rounded-md border-[#D4D4D8] text-[#09090B]"
                            >
                                <Link href="/">Volver al inicio</Link>
                            </Button>
                        </div>
                    </div>
                </Container>
            </main>
        );
    }

    return (
        <main className="min-h-dvh bg-[#F4F4F5] text-[#09090B] py-8 lg:py-12">
            <Container>
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                    {/* Columna Izquierda: Datos + Pago */}
                    <div className="lg:col-span-7 flex flex-col gap-6">
                        {/* Bloque 1: Datos del Cliente */}
                        <section className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-md p-6 flex flex-col gap-5">
                            <h1 className="font-heading text-xl font-bold text-[#09090B]">
                                1. Tus datos para activar tu membresía
                            </h1>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#09090B]">
                    Nombre completo
                  </span>
                                    <Input
                                        required
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="Ej. Diego Paredes"
                                        className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B]"
                                    />
                                </label>

                                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#09090B]">
                    DNI o CE
                  </span>
                                    <Input
                                        required
                                        value={documentNumber}
                                        onChange={(e) => setDocumentNumber(e.target.value)}
                                        placeholder="8 dígitos"
                                        className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] tabular-nums"
                                    />
                                </label>

                                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#09090B]">
                    Correo electrónico
                  </span>
                                    <Input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="nombre@correo.com"
                                        className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B]"
                                    />
                                </label>

                                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#09090B]">
                    Celular / WhatsApp
                  </span>
                                    <Input
                                        type="tel"
                                        required
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="987 654 321"
                                        className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] tabular-nums"
                                    />
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#09090B]">
                    Sede principal
                  </span>
                                    <Select
                                        value={selectedBranch}
                                        onValueChange={setSelectedBranch}
                                    >
                                        <SelectTrigger className="h-10 w-full rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B]">
                                            <SelectValue placeholder="Selecciona tu sede" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {BRANCH_OPTIONS.map((branch) => (
                                                <SelectItem key={branch.id} value={branch.id}>
                                                    {branch.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </label>

                                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-[#09090B]">
                    Fecha de inicio
                  </span>
                                    <Input
                                        type="date"
                                        required
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] tabular-nums"
                                    />
                                </label>
                            </div>
                        </section>

                        {/* Bloque 2: Método de Pago (Izipay) */}
                        <section className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-md p-6 flex flex-col gap-5">
                            <h2 className="font-heading text-xl font-bold text-[#09090B]">
                                2. Método de pago
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("card")}
                                    className={`h-12 px-4 rounded-md border flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${
                                        paymentMethod === "card"
                                            ? "border-[#09090B] bg-[#F4F4F5] text-[#09090B]"
                                            : "border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:border-[#A1A1AA]"
                                    }`}
                                >
                                    <IconCreditCard size={18} stroke={1.5} />
                                    <span>Tarjeta de Crédito / Débito</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("yape")}
                                    className={`h-12 px-4 rounded-md border flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${
                                        paymentMethod === "yape"
                                            ? "border-[#09090B] bg-[#F4F4F5] text-[#09090B]"
                                            : "border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:border-[#A1A1AA]"
                                    }`}
                                >
                                    <IconQrcode size={18} stroke={1.5} />
                                    <span>Yape con QR</span>
                                </button>
                            </div>

                            {paymentMethod === "card" ? (
                                <div className="flex flex-col gap-4 pt-1">
                                    <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#09090B]">
                      Número de tarjeta
                    </span>
                                        <Input
                                            required
                                            inputMode="numeric"
                                            value={cardNumber}
                                            onChange={(e) => setCardNumber(e.target.value)}
                                            placeholder="0000 0000 0000 0000"
                                            className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] tabular-nums"
                                        />
                                    </label>

                                    <div className="grid grid-cols-2 gap-4">
                                        <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-semibold text-[#09090B]">
                        Vencimiento
                      </span>
                                            <Input
                                                required
                                                value={cardExpiry}
                                                onChange={(e) => setCardExpiry(e.target.value)}
                                                placeholder="MM / AA"
                                                className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] tabular-nums"
                                            />
                                        </label>

                                        <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-semibold text-[#09090B]">
                        CVV
                      </span>
                                            <Input
                                                required
                                                inputMode="numeric"
                                                maxLength={4}
                                                value={cardCvv}
                                                onChange={(e) => setCardCvv(e.target.value)}
                                                placeholder="123"
                                                className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] tabular-nums"
                                            />
                                        </label>
                                    </div>

                                    <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#09090B]">
                      Nombre del titular
                    </span>
                                        <Input
                                            required
                                            value={cardHolder}
                                            onChange={(e) => setCardHolder(e.target.value)}
                                            placeholder="Como figura en la tarjeta"
                                            className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B]"
                                        />
                                    </label>
                                </div>
                            ) : (
                                <div className="p-5 rounded-md border border-[#E4E4E7] bg-[#FAFAFA] flex flex-col items-center text-center gap-3">
                                    <div className="p-3 rounded-md bg-[#FFFFFF] border border-[#E4E4E7]">
                                        <IconQrcode
                                            size={112}
                                            stroke={1.25}
                                            className="text-[#09090B]"
                                        />
                                    </div>
                                    <p className="text-sm font-bold text-[#09090B] tabular-nums">
                                        Monto exacto: {formattedPrice}
                                    </p>
                                    <p className="text-xs text-[#52525B] max-w-xs">
                                        1. Abre tu app Yape · 2. Escanea el código QR generado por
                                        Izipay · 3. Confirma tu pago. La activación es automática.
                                    </p>
                                </div>
                            )}

                            {/* Reglamento obligatorio */}
                            <label className="flex items-start gap-2.5 pt-2 text-xs text-[#52525B] cursor-pointer">
                                <input
                                    type="checkbox"
                                    required
                                    checked={acceptedTerms}
                                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                                    className="mt-0.5 rounded border-[#D4D4D8] text-[#09090B] focus:ring-[#09090B]"
                                />
                                <span>
                  He leído y acepto el reglamento de uso (incluye toalla
                  personal y DNI obligatorios en recepción) y los términos del
                  plan.
                </span>
                            </label>

                            <Button
                                type="submit"
                                disabled={!acceptedTerms || isProcessing}
                                className="h-12 w-full rounded-md bg-[#00E5FF] hover:bg-[#00C4DB] text-[#050507] font-semibold tabular-nums disabled:opacity-60"
                            >
                                {isProcessing
                                    ? "Procesando pago..."
                                    : `Pagar ${formattedPrice} ahora`}
                            </Button>
                        </section>
                    </div>

                    {/* Columna Derecha: Resumen del Pedido (Sticky) */}
                    <aside className="lg:col-span-5 lg:sticky lg:top-8 bg-[#FFFFFF] border border-[#E4E4E7] rounded-md p-6 flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-heading text-lg font-bold text-[#09090B]">
                                Resumen de inscripción
                            </h2>
                            <Select
                                value={selectedPlanId}
                                onValueChange={(value) =>
                                    setSelectedPlanId(value as CheckoutPlan["id"])
                                }
                            >
                                <SelectTrigger className="h-9 w-36 rounded-md bg-[#FAFAFA] border-[#D4D4D8] text-xs font-semibold text-[#09090B]">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="black">Plan Black</SelectItem>
                                    <SelectItem value="fitnow">Plan Fitnow</SelectItem>
                                    <SelectItem value="vip">Plan VIP</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex flex-col gap-2.5 text-sm pt-2 border-t border-[#E4E4E7]">
                            <div className="flex justify-between gap-2">
                                <span className="text-[#52525B]">Plan seleccionado</span>
                                <span className="font-semibold text-[#09090B]">
                  {activePlan.name}
                </span>
                            </div>
                            <div className="flex justify-between gap-2">
                                <span className="text-[#52525B]">Vigencia</span>
                                <span className="text-[#09090B] tabular-nums">
                  1 mes (30 días continuos)
                </span>
                            </div>
                            <div className="flex justify-between gap-2">
                                <span className="text-[#52525B]">Sedes</span>
                                <span className="text-[#09090B] text-right">
                  {activePlan.branchesScope}
                </span>
                            </div>
                            <div className="flex justify-between gap-2">
                                <span className="text-[#52525B]">Beneficio</span>
                                <span className="text-[#09090B] text-right">
                  {activePlan.benefit}
                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 pt-4 border-t border-[#E4E4E7] text-sm">
                            <div className="flex justify-between tabular-nums">
                                <span className="text-[#52525B]">Subtotal</span>
                                <span className="text-[#09090B]">{formattedPrice}</span>
                            </div>
                            <div className="flex justify-between tabular-nums">
                                <span className="text-[#52525B]">Matrícula</span>
                                <span className="text-[#09090B]">S/ 0.00</span>
                            </div>
                            <div className="flex justify-between items-baseline pt-2 border-t border-[#E4E4E7]">
                <span className="font-semibold text-[#09090B]">
                  Total a pagar
                </span>
                                <span className="font-heading text-2xl font-bold text-[#09090B] tabular-nums">
                  {formattedPrice}
                </span>
                            </div>
                        </div>

                        <p className="text-xs text-[#52525B]">
                            Al completar el pago podrás revisar tu historial de suscripciones
                            y boletas en Mi Cuenta.
                        </p>
                    </aside>
                </form>
            </Container>
        </main>
    );
}

export function CheckoutHeader() {
    return (
        <header className="w-full bg-[#0A0A0B] border-b border-white/15">
            <Container className="h-16 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link
                        href="/#planes"
                        className="text-sm text-[#A1A1AA] hover:text-[#FAFAFA] inline-flex items-center gap-1.5"
                    >
                        <IconArrowLeft size={16} stroke={1.5} />
                        <span className="hidden sm:inline">Volver a planes</span>
                    </Link>
                    <span className="font-heading text-base font-bold text-[#FAFAFA]">
            FITNOW <span className="text-[#00E5FF]">GYM</span>
          </span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                    <IconLock size={15} stroke={1.5} className="text-[#00E5FF]" />
                    <span>Pago seguro con Izipay</span>
                </div>
            </Container>
        </header>
    );
}