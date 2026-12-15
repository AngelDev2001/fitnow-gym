'use client';

import {useState} from 'react';
import {IconX} from '@tabler/icons-react';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {type BranchId, GYM_BRANCHES, GYM_PLANS, type PlanId,} from '@/lib/gym-data';
import {cn} from '@/lib/utils';

interface EnrollmentModalProps {
    open: boolean;
    onClose: () => void;
    selectedPlanId: PlanId;
    onSelectPlan: (planId: PlanId) => void;
    selectedBranchId: BranchId;
    onSelectBranch: (branchId: BranchId) => void;
}

export function EnrollmentModal({
                                    open,
                                    onClose,
                                    selectedPlanId,
                                    onSelectPlan,
                                    selectedBranchId,
                                    onSelectBranch,
                                }: EnrollmentModalProps) {
    const [startDate, setStartDate] = useState('15 Dic 2026');
    const [dni, setDni] = useState('');
    const [fullName, setFullName] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [acceptedRules, setAcceptedRules] = useState(true);
    const [confirmed, setConfirmed] = useState(false);

    if (!open) return null;

    const activePlan = GYM_PLANS.find((p) => p.id === selectedPlanId) ?? GYM_PLANS[1];
    const activeBranch = GYM_BRANCHES.find((b) => b.id === selectedBranchId) ?? GYM_BRANCHES[0];

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!dni.trim() || !fullName.trim() || !whatsapp.trim()) {
            toast.error('Completa tu DNI, nombre completo y WhatsApp para reservar.');
            return;
        }

        if (!acceptedRules) {
            toast.error('Debes aceptar las Normas e Indicaciones de Fit Now.');
            return;
        }

        setConfirmed(true);
        toast.success(`Matrícula reservada · ${activePlan.name} (${activeBranch.name})`);
    }

    function handleResetAndClose() {
        setConfirmed(false);
        onClose();
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enrollment-modal-title"
        >
            <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-md border border-border bg-card">
                {/* Barra Superior del Modal */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-4">
                    <div className="flex items-center gap-2.5">
                        <svg
                            className="h-6 w-6 shrink-0 text-primary"
                            viewBox="0 0 36 36"
                            fill="none"
                            aria-hidden="true"
                        >
                            <circle cx="20.5" cy="7.5" r="3" fill="currentColor" />
                            <path
                                d="M8 10.5C11.5 14.5 16.5 15.5 22 14.5C26 13.8 29 11.8 31 9.5C30.5 14.5 26.5 18.5 20.5 19.5L11 28L16.5 19.5C11.5 18.5 8 15 8 10.5Z"
                                fill="currentColor"
                            />
                            <path
                                d="M18.5 21L25.5 23.5L17.5 29.5L20 25L15.5 24L18.5 21Z"
                                fill="currentColor"
                            />
                        </svg>
                        <h2
                            id="enrollment-modal-title"
                            className="font-heading text-lg font-semibold tracking-normal text-foreground"
                        >
                            Matrícula en línea · FITNOW GYM
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Step Pills */}
                        <div className="hidden flex-wrap items-center gap-2 sm:flex">
              <span className="rounded-md border border-primary bg-primary/10 px-2.5 py-1 text-xs font-medium tracking-normal text-primary">
                1. Plan y Sede
              </span>
                            <span className="text-xs text-muted-foreground">→</span>
                            <span className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium tracking-normal text-foreground">
                2. Inicio y Datos
              </span>
                            <span className="text-xs text-muted-foreground">→</span>
                            <span
                                className={cn(
                                    'rounded-md border px-2.5 py-1 text-xs font-medium tracking-normal',
                                    confirmed
                                        ? 'border-primary bg-primary/10 text-primary'
                                        : 'border-border bg-background text-muted-foreground'
                                )}
                            >
                3. Confirmación
              </span>
                        </div>

                        <Button
                            type="button"
                            variant="secondary"
                            size="icon"
                            onClick={handleResetAndClose}
                            aria-label="Cerrar modal de matrícula"
                            className="h-10 w-10 rounded-md border border-border bg-secondary text-foreground hover:bg-border"
                        >
                            <IconX size={18} stroke={1.5} />
                        </Button>
                    </div>
                </div>

                {/* Cuerpo del Modal: 2 Columnas */}
                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Columna Izquierda: Pasos Interactivos (7 cols) */}
                    <div className="flex flex-col gap-6 border-b border-border p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
                        {/* Selector de Plan Mensual */}
                        <div className="flex flex-col gap-2.5">
              <span className="text-sm font-semibold tracking-normal text-foreground">
                Elige tu plan mensual
              </span>
                            <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Planes mensuales">
                                {GYM_PLANS.map((plan) => {
                                    const isSelected = plan.id === selectedPlanId;
                                    return (
                                        <button
                                            key={plan.id}
                                            type="button"
                                            role="radio"
                                            aria-checked={isSelected}
                                            onClick={() => {
                                                setConfirmed(false);
                                                onSelectPlan(plan.id);
                                            }}
                                            className={cn(
                                                'flex w-full items-center justify-between gap-3 rounded-md border bg-secondary p-3.5 text-left transition-colors',
                                                isSelected
                                                    ? 'border-primary'
                                                    : 'border-border hover:border-muted-foreground'
                                            )}
                                        >
                                            <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-semibold tabular-nums tracking-normal text-foreground">
                          {plan.name} — S/ {plan.price} / mes
                        </span>
                                                <span
                                                    className={cn(
                                                        'text-sm tabular-nums tracking-normal',
                                                        isSelected && plan.featured ? 'text-primary' : 'text-muted-foreground'
                                                    )}
                                                >
                          {plan.shortSummary}
                        </span>
                                            </div>
                                            <span
                                                className={cn(
                                                    'h-4 w-4 shrink-0 rounded-full bg-background',
                                                    isSelected ? 'border-4 border-primary' : 'border border-border'
                                                )}
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Selector de Sede Principal (Pills h-10) */}
                        <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold tracking-normal text-foreground">
                Sede principal de inscripción
              </span>
                            <div
                                className="grid grid-cols-3 gap-2"
                                role="radiogroup"
                                aria-label="Sede principal de inscripción"
                            >
                                {GYM_BRANCHES.map((branch) => {
                                    const isSelected = branch.id === selectedBranchId;
                                    return (
                                        <button
                                            key={branch.id}
                                            type="button"
                                            role="radio"
                                            aria-checked={isSelected}
                                            onClick={() => {
                                                setConfirmed(false);
                                                onSelectBranch(branch.id);
                                            }}
                                            className={cn(
                                                'h-10 rounded-md border px-3 text-xs font-medium tracking-normal transition-colors',
                                                isSelected
                                                    ? 'border-primary bg-secondary text-foreground'
                                                    : 'border-border bg-background text-muted-foreground hover:border-muted-foreground'
                                            )}
                                        >
                                            {branch.name}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Fecha de Inicio y Datos Personales (Inputs h-10) */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="enroll-start-date"
                                    className="text-xs font-medium tracking-normal text-foreground"
                                >
                                    Fecha de inicio (corre desde este día)
                                </label>
                                <Input
                                    id="enroll-start-date"
                                    type="text"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="h-10 rounded-md border-border bg-background text-sm tabular-nums text-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="enroll-dni"
                                    className="text-xs font-medium tracking-normal text-foreground"
                                >
                                    Número de DNI (control en recepción)
                                </label>
                                <Input
                                    id="enroll-dni"
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={12}
                                    value={dni}
                                    onChange={(e) => setDni(e.target.value)}
                                    placeholder="Ej. 74829104"
                                    className="h-10 rounded-md border-border bg-background text-sm tabular-nums text-foreground placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="enroll-fullname"
                                    className="text-xs font-medium tracking-normal text-foreground"
                                >
                                    Nombre y apellido completo
                                </label>
                                <Input
                                    id="enroll-fullname"
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="Ej. Carlos Mendoza"
                                    className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="enroll-whatsapp"
                                    className="text-xs font-medium tracking-normal text-foreground"
                                >
                                    Número de WhatsApp (+51)
                                </label>
                                <Input
                                    id="enroll-whatsapp"
                                    type="tel"
                                    inputMode="tel"
                                    value={whatsapp}
                                    onChange={(e) => setWhatsapp(e.target.value)}
                                    placeholder="+51 987 654 321"
                                    className="h-10 rounded-md border-border bg-background text-sm tabular-nums text-foreground placeholder:text-muted-foreground"
                                />
                            </div>
                        </div>

                        {/* Checkbox Obligatorio de Reglamento */}
                        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-background p-3">
                            <input
                                type="checkbox"
                                checked={acceptedRules}
                                onChange={(e) => setAcceptedRules(e.target.checked)}
                                className="mt-0.5 h-4 w-4 rounded-sm border-border bg-card accent-primary"
                            />
                            <span className="text-xs font-medium tracking-normal text-muted-foreground">
                Declaro haber leído y aceptado las Normas e Indicaciones de Fit Now (uso obligatorio
                de toalla personal en recepción y sala, 1 ingreso por día, planes mensuales sin
                congelamientos, traspasos ni devoluciones).
              </span>
                        </label>

                        {/* Botón Principal de Confirmación */}
                        <Button
                            type="submit"
                            className="h-10 w-full rounded-md bg-primary px-5 text-sm font-semibold tracking-normal text-primary-foreground hover:bg-primary-hover"
                        >
                            {confirmed
                                ? `Matrícula reservada · ${activePlan.name} (${activeBranch.name})`
                                : 'Confirmar matrícula y reservar inicio'}
                        </Button>
                    </div>

                    {/* Columna Derecha: Resumen en Vivo (5 cols) */}
                    <div className="flex flex-col justify-between gap-6 bg-background p-6 lg:col-span-5">
                        <div className="flex flex-col gap-4">
                            <h3 className="font-heading text-lg font-semibold tracking-normal text-foreground">
                                Resumen de tu membresía
                            </h3>

                            <div className="flex flex-col divide-y divide-border border-y border-border">
                                <div className="flex items-center justify-between gap-2 py-3">
                  <span className="text-sm tracking-normal text-muted-foreground">
                    Plan seleccionado
                  </span>
                                    <span className="text-sm font-semibold tracking-normal text-foreground">
                    {activePlan.name} (Mensual)
                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-2 py-3">
                                    <span className="text-sm tracking-normal text-muted-foreground">Cobertura</span>
                                    <span className="text-right text-sm tracking-normal text-foreground">
                    {activePlan.singleBranchOnly
                        ? `${activeBranch.name} (1 sede)`
                        : 'Multisede (Canevaro, Av. y Pasaje)'}
                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-2 py-3">
                  <span className="text-sm tracking-normal text-muted-foreground">
                    Sede de registro
                  </span>
                                    <span className="text-sm tracking-normal text-foreground">
                    {activeBranch.name}
                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-2 py-3">
                  <span className="text-sm tracking-normal text-muted-foreground">
                    Fecha de inicio
                  </span>
                                    <span className="text-sm tabular-nums tracking-normal text-foreground">
                    {startDate || 'Por definir'}
                  </span>
                                </div>
                                <div className="flex items-center justify-between gap-2 py-3">
                  <span className="text-sm tracking-normal text-muted-foreground">
                    Frecuencia de ingreso
                  </span>
                                    <span className="text-right text-sm tabular-nums tracking-normal text-foreground">
                    1 vez por día (según disponibilidad)
                  </span>
                                </div>
                            </div>

                            {/* Desglose de Pago */}
                            <div className="flex flex-col gap-2 pt-2">
                                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm tracking-normal text-muted-foreground">
                    Mensualidad {activePlan.name}
                  </span>
                                    <span className="text-sm tabular-nums tracking-normal text-foreground">
                    S/ {activePlan.price}.00
                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3">
                  <span className="text-sm font-semibold tracking-normal text-foreground">
                    Total a pagar
                  </span>
                                    <span className="font-heading text-2xl font-bold tabular-nums tracking-normal text-foreground">
                    S/ {activePlan.price}.00
                  </span>
                                </div>
                            </div>
                        </div>

                        {/* Recordatorio de Ingreso */}
                        <div className="flex flex-col gap-1.5 rounded-md border border-border bg-card p-4">
              <span className="text-xs font-medium tracking-normal text-primary">
                Recordatorio de ingreso
              </span>
                            <p className="text-sm tracking-normal text-muted-foreground">
                                Recuerda llevar tu toalla personal y brindar tu DNI en recepción desde tu primer día
                                de entrenamiento. Métodos de pago: Yape, Plin, tarjeta o efectivo.
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}