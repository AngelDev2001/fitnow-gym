'use client';

import {useState} from 'react';
import Link from 'next/link';
import {IconArrowLeft, IconCheck} from '@tabler/icons-react';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {Container} from '@/components/container';
import {Input} from '@/components/ui/input';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from '@/components/ui/select';
import {Textarea} from '@/components/ui/textarea';
import {GYM_BRANCHES, GYM_PLANS} from '@/lib/gym-data';
import {cn} from '@/lib/utils';

type ComplaintType = 'reclamo' | 'queja';

export function ComplaintsBookForm() {
    // 1. Gimnasio
    const [branchId, setBranchId] = useState<string>('');

    // 2. Identidad del consumidor reclamante
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [docType, setDocType] = useState('');
    const [docNumber, setDocNumber] = useState('');
    const [isMinor, setIsMinor] = useState(false);
    const [guardianName, setGuardianName] = useState('');
    const [department, setDepartment] = useState('lima');
    const [province, setProvince] = useState('lima');
    const [district, setDistrict] = useState('san-juan-de-miraflores');
    const [address, setAddress] = useState('');

    // 3. Bien contratado
    const [goodType, setGoodType] = useState('');
    const [contractedPlan, setContractedPlan] = useState('');
    const [incidentDate, setIncidentDate] = useState('2026-12-14');
    const [claimedAmount, setClaimedAmount] = useState('0.00');
    const [goodDescription, setGoodDescription] = useState('');

    // 4. Detalle de la reclamación y pedido
    const [complaintType, setComplaintType] = useState<ComplaintType>('reclamo');
    const [eventDescription, setEventDescription] = useState('');
    const [consumerRequest, setConsumerRequest] = useState('');

    // Estado visual de envío
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (
            !branchId ||
            !firstName.trim() ||
            !lastName.trim() ||
            !email.trim() ||
            !phone.trim() ||
            !docType ||
            !docNumber.trim() ||
            !address.trim() ||
            !goodType ||
            !contractedPlan ||
            !goodDescription.trim() ||
            !eventDescription.trim() ||
            !consumerRequest.trim()
        ) {
            toast.error('Por favor completa todos los campos obligatorios marcados con (*).');
            return;
        }

        if (isMinor && !guardianName.trim()) {
            toast.error('Ingresa el nombre del padre, madre o apoderado.');
            return;
        }

        setSubmitted(true);
        toast.success('Hoja de reclamación registrada correctamente (vista previa visual).');
    }

    return (
        <section className="py-10 lg:py-14">
            <Container className="flex flex-col gap-8">
                {/* Retorno + Encabezado Editorial Limpio (sin cajas anidadas ni íconos decorativos) */}
                <div className="flex flex-col gap-6 border-b border-border pb-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 self-start text-sm font-medium tracking-normal text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <IconArrowLeft size={16} stroke={1.5} />
                        Volver al inicio
                    </Link>

                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                        <div className="flex flex-col gap-2">
                            <h1 className="font-heading text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                                Libro de Reclamaciones
                            </h1>
                            <p className="text-sm leading-relaxed tracking-normal text-muted-foreground sm:text-base">
                                Conforme a lo establecido en el Código de Protección y Defensa del Consumidor (Ley
                                N° 29571) · FITNOW GYM · San Juan de Miraflores, Lima, Perú.
                            </p>
                        </div>

                        <div className="flex flex-col gap-1 text-xs tabular-nums tracking-normal text-muted-foreground lg:text-right">
                            <span className="font-semibold text-foreground">Hoja de Reclamación Virtual</span>
                            <span className="text-primary">Plazo de atención: máx. 15 días hábiles</span>
                        </div>
                    </div>
                </div>

                {/* Formulario Único */}
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-8 rounded-md border border-border bg-card p-6 sm:p-8"
                >
                    <p className="text-sm tracking-normal text-muted-foreground">
                        Déjanos tus datos para poder atender tu reclamo o queja. Los campos marcados con{' '}
                        <span className="text-destructive">*</span> son obligatorios.
                    </p>

                    {/* 1.- Gimnasio */}
                    <fieldset className="flex flex-col gap-4 border-t border-border pt-6">
                        <legend className="font-heading text-lg font-semibold tracking-normal text-foreground">
                            1.- Gimnasio
                        </legend>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-branch"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Sede donde ocurrió el evento <span className="text-destructive">*</span>
                                </label>
                                <Select value={branchId} onValueChange={setBranchId}>
                                    <SelectTrigger
                                        id="cb-branch"
                                        className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                    >
                                        <SelectValue placeholder="Seleccionar sede" />
                                    </SelectTrigger>
                                    <SelectContent className="border-border bg-card text-foreground">
                                        {GYM_BRANCHES.map((branch) => (
                                            <SelectItem key={branch.id} value={branch.id}>
                                                {branch.name} — San Juan de Miraflores
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </fieldset>

                    {/* 2.- Identidad del consumidor reclamante */}
                    <fieldset className="flex flex-col gap-4 border-t border-border pt-6">
                        <legend className="font-heading text-lg font-semibold tracking-normal text-foreground">
                            2.- Identidad del consumidor reclamante
                        </legend>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-firstname"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Nombres <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    id="cb-firstname"
                                    type="text"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    placeholder="Ingresa tus nombres"
                                    className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-lastname"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Apellidos <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    id="cb-lastname"
                                    type="text"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    placeholder="Ingresa tus apellidos"
                                    className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-email"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Email <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    id="cb-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="correo@ejemplo.com"
                                    className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-phone"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Teléfono / WhatsApp <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    id="cb-phone"
                                    type="tel"
                                    inputMode="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="+51 987 654 321"
                                    className="h-10 rounded-md border-border bg-background text-sm tabular-nums text-foreground placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-doctype"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Tipo de Documento <span className="text-destructive">*</span>
                                </label>
                                <Select value={docType} onValueChange={setDocType}>
                                    <SelectTrigger
                                        id="cb-doctype"
                                        className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                    >
                                        <SelectValue placeholder="Seleccionar" />
                                    </SelectTrigger>
                                    <SelectContent className="border-border bg-card text-foreground">
                                        <SelectItem value="dni">DNI</SelectItem>
                                        <SelectItem value="ce">Carné de Extranjería</SelectItem>
                                        <SelectItem value="pasaporte">Pasaporte</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-docnumber"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Número de Documento <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    id="cb-docnumber"
                                    type="text"
                                    inputMode="numeric"
                                    value={docNumber}
                                    onChange={(e) => setDocNumber(e.target.value)}
                                    placeholder="Ej. 74829104"
                                    className="h-10 rounded-md border-border bg-background text-sm tabular-nums text-foreground placeholder:text-muted-foreground"
                                />
                            </div>
                        </div>

                        {/* Menor de edad */}
                        <div className="flex flex-col gap-2 pt-1">
                            <label className="inline-flex cursor-pointer items-center gap-2.5 self-start">
                                <input
                                    type="checkbox"
                                    checked={isMinor}
                                    onChange={(e) => setIsMinor(e.target.checked)}
                                    className="h-4 w-4 rounded-sm border-border bg-background accent-primary"
                                />
                                <span className="text-sm font-medium tracking-normal text-foreground">
                  Nombre de padre o madre (en caso ser menor de edad)
                </span>
                            </label>

                            <Input
                                type="text"
                                disabled={!isMinor}
                                value={guardianName}
                                onChange={(e) => setGuardianName(e.target.value)}
                                placeholder={
                                    isMinor
                                        ? 'Ingresa nombres y apellidos del padre, madre o apoderado'
                                        : 'Habilitado solo si el reclamante es menor de edad'
                                }
                                className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>

                        {/* Ubicación del consumidor */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-department"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Departamento <span className="text-destructive">*</span>
                                </label>
                                <Select value={department} onValueChange={setDepartment}>
                                    <SelectTrigger
                                        id="cb-department"
                                        className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                    >
                                        <SelectValue placeholder="Seleccionar" />
                                    </SelectTrigger>
                                    <SelectContent className="border-border bg-card text-foreground">
                                        <SelectItem value="lima">Lima</SelectItem>
                                        <SelectItem value="callao">Callao</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-province"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Provincia <span className="text-destructive">*</span>
                                </label>
                                <Select value={province} onValueChange={setProvince}>
                                    <SelectTrigger
                                        id="cb-province"
                                        className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                    >
                                        <SelectValue placeholder="Seleccionar" />
                                    </SelectTrigger>
                                    <SelectContent className="border-border bg-card text-foreground">
                                        <SelectItem value="lima">Lima</SelectItem>
                                        <SelectItem value="callao">Callao</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-district"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Distrito <span className="text-destructive">*</span>
                                </label>
                                <Select value={district} onValueChange={setDistrict}>
                                    <SelectTrigger
                                        id="cb-district"
                                        className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                    >
                                        <SelectValue placeholder="Seleccionar" />
                                    </SelectTrigger>
                                    <SelectContent className="border-border bg-card text-foreground">
                                        <SelectItem value="san-juan-de-miraflores">San Juan de Miraflores</SelectItem>
                                        <SelectItem value="villa-maria-del-triunfo">Villa María del Triunfo</SelectItem>
                                        <SelectItem value="villa-el-salvador">Villa El Salvador</SelectItem>
                                        <SelectItem value="chorrillos">Chorrillos</SelectItem>
                                        <SelectItem value="santiago-de-surco">Santiago de Surco</SelectItem>
                                        <SelectItem value="otro">Otro distrito</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="cb-address"
                                className="text-sm font-medium tracking-normal text-foreground"
                            >
                                Dirección <span className="text-destructive">*</span>
                            </label>
                            <Input
                                id="cb-address"
                                type="text"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Av. / Jr. / Calle, número, urbanización"
                                className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                            />
                        </div>
                    </fieldset>

                    {/* 3.- Bien Contratado */}
                    <fieldset className="flex flex-col gap-4 border-t border-border pt-6">
                        <legend className="font-heading text-lg font-semibold tracking-normal text-foreground">
                            3.- Bien Contratado <span className="text-destructive">*</span>
                        </legend>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-goodtype"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Tipo <span className="text-destructive">*</span>
                                </label>
                                <Select value={goodType} onValueChange={setGoodType}>
                                    <SelectTrigger
                                        id="cb-goodtype"
                                        className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                    >
                                        <SelectValue placeholder="Seleccionar" />
                                    </SelectTrigger>
                                    <SelectContent className="border-border bg-card text-foreground">
                                        <SelectItem value="servicio">Servicio (Membresía / Entrenamiento)</SelectItem>
                                        <SelectItem value="producto">Producto</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-plan"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Plan contratado <span className="text-destructive">*</span>
                                </label>
                                <Select value={contractedPlan} onValueChange={setContractedPlan}>
                                    <SelectTrigger
                                        id="cb-plan"
                                        className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                    >
                                        <SelectValue placeholder="Seleccionar plan" />
                                    </SelectTrigger>
                                    <SelectContent className="border-border bg-card text-foreground">
                                        {GYM_PLANS.map((plan) => (
                                            <SelectItem key={plan.id} value={plan.id}>
                                                {plan.name} (S/ {plan.price} / mes)
                                            </SelectItem>
                                        ))}
                                        <SelectItem value="pase-diario">Pase diario / Otro</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-date"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Fecha <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    id="cb-date"
                                    type="date"
                                    value={incidentDate}
                                    onChange={(e) => setIncidentDate(e.target.value)}
                                    className="h-10 rounded-md border-border bg-background text-sm tabular-nums text-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="cb-amount"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Monto reclamado (S/) <span className="text-destructive">*</span>
                                </label>
                                <Input
                                    id="cb-amount"
                                    type="text"
                                    inputMode="decimal"
                                    value={claimedAmount}
                                    onChange={(e) => setClaimedAmount(e.target.value)}
                                    placeholder="0.00"
                                    className="h-10 rounded-md border-border bg-background text-sm tabular-nums text-foreground placeholder:text-muted-foreground"
                                />
                                <span className="text-xs tracking-normal text-muted-foreground">
                  Colocar solo si el reclamo es por un cobro no reconocido; de lo contrario colocar
                  0.
                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="cb-good-desc"
                                className="text-sm font-medium tracking-normal text-foreground"
                            >
                                Descripción del bien contratado <span className="text-destructive">*</span>
                            </label>
                            <Textarea
                                id="cb-good-desc"
                                rows={2}
                                value={goodDescription}
                                onChange={(e) => setGoodDescription(e.target.value)}
                                placeholder="Detalla la membresía o servicio contratado..."
                                className="rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                            />
                        </div>
                    </fieldset>

                    {/* 4.- Detalle de la reclamación y pedido del consumidor */}
                    <fieldset className="flex flex-col gap-4 border-t border-border pt-6">
                        <legend className="font-heading text-lg font-semibold tracking-normal text-foreground">
                            4.- Detalle de la reclamación y pedido del consumidor{' '}
                            <span className="text-destructive">*</span>
                        </legend>

                        {/* Radio Cards Reclamo vs Queja */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup">
                            <button
                                type="button"
                                role="radio"
                                aria-checked={complaintType === 'reclamo'}
                                onClick={() => setComplaintType('reclamo')}
                                className={cn(
                                    'flex items-start gap-3 rounded-md border p-4 text-left transition-colors',
                                    complaintType === 'reclamo'
                                        ? 'border-primary bg-secondary'
                                        : 'border-border bg-background hover:border-muted-foreground'
                                )}
                            >
                <span
                    className={cn(
                        'mt-0.5 h-4 w-4 shrink-0 rounded-full bg-background',
                        complaintType === 'reclamo'
                            ? 'border-4 border-primary'
                            : 'border border-border'
                    )}
                />
                                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold tracking-normal text-foreground">
                    Reclamo
                  </span>
                                    <span className="text-xs leading-relaxed tracking-normal text-muted-foreground">
                    Disconformidad relacionada a los productos o servicios.
                  </span>
                                </div>
                            </button>

                            <button
                                type="button"
                                role="radio"
                                aria-checked={complaintType === 'queja'}
                                onClick={() => setComplaintType('queja')}
                                className={cn(
                                    'flex items-start gap-3 rounded-md border p-4 text-left transition-colors',
                                    complaintType === 'queja'
                                        ? 'border-primary bg-secondary'
                                        : 'border-border bg-background hover:border-muted-foreground'
                                )}
                            >
                <span
                    className={cn(
                        'mt-0.5 h-4 w-4 shrink-0 rounded-full bg-background',
                        complaintType === 'queja'
                            ? 'border-4 border-primary'
                            : 'border border-border'
                    )}
                />
                                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold tracking-normal text-foreground">
                    Queja
                  </span>
                                    <span className="text-xs leading-relaxed tracking-normal text-muted-foreground">
                    Disconformidad no relacionada a los productos o servicios o malestar o
                    descontento respecto a la atención al público.
                  </span>
                                </div>
                            </button>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between gap-2">
                                <label
                                    htmlFor="cb-event-desc"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Descripción del evento <span className="text-destructive">*</span>
                                </label>
                                <span className="text-xs tabular-nums tracking-normal text-muted-foreground">
                  {eventDescription.length} / 1300 caracteres
                </span>
                            </div>
                            <Textarea
                                id="cb-event-desc"
                                rows={4}
                                maxLength={1300}
                                value={eventDescription}
                                onChange={(e) => setEventDescription(e.target.value)}
                                placeholder="Describe detalladamente los hechos ocurridos..."
                                className="rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between gap-2">
                                <label
                                    htmlFor="cb-request"
                                    className="text-sm font-medium tracking-normal text-foreground"
                                >
                                    Pedido del Reclamante <span className="text-destructive">*</span>
                                </label>
                                <span className="text-xs tabular-nums tracking-normal text-muted-foreground">
                  {consumerRequest.length} / 1000 caracteres
                </span>
                            </div>
                            <Textarea
                                id="cb-request"
                                rows={3}
                                maxLength={1000}
                                value={consumerRequest}
                                onChange={(e) => setConsumerRequest(e.target.value)}
                                placeholder="Indica la solución o respuesta que solicitas..."
                                className="rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                            />
                        </div>
                    </fieldset>

                    {/* Nota Legal Ley N° 29733 y Plazo INDECOPI (sin caja anidada extra) */}
                    <div className="flex flex-col gap-2 border-t border-border pt-6 text-xs leading-relaxed tracking-normal text-muted-foreground">
                        <p>
                            La formulación del reclamo no impide acudir a otras vías de solución de controversias
                            ni es requisito previo para interponer una denuncia ante INDECOPI.
                        </p>
                        <p>
                            Conforme a la Ley N° 29733 (Ley de Protección de Datos Personales), los datos
                            proporcionados serán tratados únicamente para gestionar y responder tu solicitud en un
                            plazo no mayor a quince (15) días hábiles improrrogables.
                        </p>
                    </div>

                    {/* Botón de Envío */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                        {submitted ? (
                            <span className="inline-flex items-center gap-2 text-sm font-medium tracking-normal text-primary">
                <IconCheck size={18} stroke={1.5} />
                Hoja de reclamación lista para registrar en base de datos.
              </span>
                        ) : (
                            <span className="text-xs tracking-normal text-muted-foreground">
                Recibirás una copia de tu hoja de reclamación al correo indicado.
              </span>
                        )}

                        <Button
                            type="submit"
                            className="h-10 rounded-md bg-primary px-8 text-sm font-semibold tracking-normal text-primary-foreground hover:bg-primary-hover"
                        >
                            Enviar hoja de reclamación
                        </Button>
                    </div>
                </form>
            </Container>
        </section>
    );
}