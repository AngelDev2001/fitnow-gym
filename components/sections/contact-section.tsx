'use client';

import {useState} from 'react';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {Container} from '@/components/container';
import {Input} from '@/components/ui/input';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from '@/components/ui/select';
import {Textarea} from '@/components/ui/textarea';

export function ContactSection() {
    const [fullName, setFullName] = useState('');
    const [contactInfo, setContactInfo] = useState('');
    const [reason, setReason] = useState('convenio');
    const [message, setMessage] = useState('');

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!fullName.trim() || !contactInfo.trim() || !message.trim()) {
            toast.error('Completa tu nombre, medio de contacto y mensaje.');
            return;
        }

        toast.success('Consulta enviada al equipo administrativo de FITNOW GYM.');
        setFullName('');
        setContactInfo('');
        setReason('convenio');
        setMessage('');
    }

    return (
        <section id="contacto" className="scroll-mt-24 py-12 lg:py-16">
            <Container className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <div className="flex flex-col gap-4 lg:col-span-5">
                    <h2 className="font-heading text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                        Consultas administrativas y convenios
                    </h2>
                    <p className="text-base tracking-normal text-muted-foreground">
                        Información para convenios corporativos en San Juan de Miraflores, postulaciones de
                        entrenadores y consultas sobre sedes.
                    </p>
                </div>

                <div className="lg:col-span-7">
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4 rounded-md border border-border bg-card p-6"
                    >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="contact-name"
                                    className="text-sm font-semibold tracking-normal text-foreground"
                                >
                                    Nombre completo
                                </label>
                                <Input
                                    id="contact-name"
                                    type="text"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    placeholder="Ej. Diego Paredes"
                                    className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label
                                    htmlFor="contact-channel"
                                    className="text-sm font-semibold tracking-normal text-foreground"
                                >
                                    WhatsApp o correo
                                </label>
                                <Input
                                    id="contact-channel"
                                    type="text"
                                    value={contactInfo}
                                    onChange={(e) => setContactInfo(e.target.value)}
                                    placeholder="987 654 321 / correo"
                                    className="h-10 rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="contact-reason"
                                className="text-sm font-semibold tracking-normal text-foreground"
                            >
                                Motivo
                            </label>
                            <Select value={reason} onValueChange={setReason}>
                                <SelectTrigger
                                    id="contact-reason"
                                    className="h-10 w-full rounded-md border-border bg-background text-sm text-foreground"
                                >
                                    <SelectValue placeholder="Selecciona un motivo" />
                                </SelectTrigger>
                                <SelectContent className="border-border bg-card text-foreground">
                                    <SelectItem value="convenio">Convenio empresa</SelectItem>
                                    <SelectItem value="entrenador">Postular como entrenador</SelectItem>
                                    <SelectItem value="sedes">Consulta de sedes</SelectItem>
                                    <SelectItem value="reclamaciones">Libro de reclamaciones / Sugerencia</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="contact-message"
                                className="text-sm font-semibold tracking-normal text-foreground"
                            >
                                Mensaje
                            </label>
                            <Textarea
                                id="contact-message"
                                rows={3}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Cuéntanos brevemente tu consulta..."
                                className="rounded-md border-border bg-background text-sm text-foreground placeholder:text-muted-foreground"
                            />
                        </div>

                        <Button
                            type="submit"
                            variant="secondary"
                            className="h-10 self-start rounded-md border border-border bg-secondary px-5 text-sm font-semibold tracking-normal text-foreground hover:bg-border"
                        >
                            Enviar consulta
                        </Button>
                    </form>
                </div>
            </Container>
        </section>
    );
}