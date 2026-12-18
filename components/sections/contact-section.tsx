"use client";

import {useState} from "react";
import {Container} from "@/components/container";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select";

export function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [reason, setReason] = useState("convenio");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !contactInfo.trim()) return;
    setSubmitted(true);
    setFullName("");
    setContactInfo("");
    setMessage("");
  };

  return (
      <section
          id="contacto"
          className="w-full bg-[#FAFAFA] text-[#09090B] py-16 lg:py-24"
      >
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#09090B]">
                ¿Tienes dudas o buscas un convenio?
              </h2>
              <p className="text-base text-[#52525B]">
                Escríbenos para convenios corporativos, postulaciones de
                entrenadores o consultas sobre nuestras 4 sedes.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-[#09090B]">
                  Nombre completo
                </span>
                  <Input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="Ej. Diego Paredes"
                      className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] placeholder:text-[#71717A]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-[#09090B]">
                  WhatsApp o correo
                </span>
                  <Input
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => {
                        setContactInfo(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="987 654 321 / correo"
                      className="h-10 rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B] placeholder:text-[#71717A]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-[#09090B]">
                Motivo
              </span>
                <Select value={reason} onValueChange={setReason}>
                  <SelectTrigger className="h-10 w-full rounded-md bg-[#FFFFFF] border-[#D4D4D8] text-[#09090B]">
                    <SelectValue placeholder="Selecciona un motivo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="convenio">
                      Convenio para empresas
                    </SelectItem>
                    <SelectItem value="entrenador">
                      Postular como entrenador
                    </SelectItem>
                    <SelectItem value="sedes">Consulta sobre sedes</SelectItem>
                  </SelectContent>
                </Select>
              </label>

              <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-[#09090B]">
                Mensaje
              </span>
                <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos brevemente..."
                    className="w-full p-3 rounded-md bg-[#FFFFFF] border border-[#D4D4D8] text-sm text-[#09090B] placeholder:text-[#71717A] focus:border-[#09090B] focus:outline-none focus:ring-1 focus:ring-[#09090B]"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <Button
                    type="submit"
                    className="h-10 px-6 rounded-md bg-[#09090B] hover:bg-[#27272A] text-[#FAFAFA] font-semibold w-full sm:w-auto"
                >
                  Enviar mensaje
                </Button>
                {submitted && (
                    <span className="text-sm text-[#09090B] font-medium">
                  Mensaje recibido. Te responderemos pronto.
                </span>
                )}
              </div>
            </form>
          </div>

          {/* Collage editorial B&N */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 pt-2">
            <div className="overflow-hidden rounded-md">
              <img
                  src="/images/community-1.jpg"
                  alt="Comunidad FITNOW GYM entrenando"
                  className="w-full h-56 sm:h-72 lg:h-[360px] object-cover grayscale contrast-125"
              />
            </div>
            <div className="overflow-hidden rounded-md pt-6 lg:pt-8">
              <img
                  src="/images/community-2.jpg"
                  alt="Asesoría en sala FITNOW GYM"
                  className="w-full h-56 sm:h-72 lg:h-[360px] object-cover grayscale contrast-125 rounded-md"
              />
            </div>
          </div>
        </Container>
      </section>
  );
}