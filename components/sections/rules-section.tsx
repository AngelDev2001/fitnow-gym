import {Container} from "@/components/container";

const RULE_COLUMNS = [
  {
    title: "Ingreso y vestimenta",
    items: [
      "DNI y toalla personal obligatorios en recepción.",
      "Ropa deportiva y zapatillas (prohibido sandalias o entrenar descalzo).",
      "Uso obligatorio de desodorante.",
      "No menores de 14 años, mascotas ni acompañantes no inscritos.",
    ],
  },
  {
    title: "Uso de sala y equipos",
    items: [
      "Compartir máquinas en horas punta.",
      "Prohibido azotar discos, mancuernas o poleas.",
      "Ordenar implementos al terminar cada serie.",
      "Prohibido alimentos en sala o conectar dispositivos a parlantes.",
    ],
  },
  {
    title: "Lockers y normas generales",
    items: [
      "Prohibido ingresar mochilas o maletines a sala.",
      "Lockers de uso exclusivo durante el entrenamiento con candado personal (se abren al cierre).",
      "Prohibido entrenadores externos.",
      "Aceptación total del reglamento al matricularse.",
    ],
  },
];

export function RulesSection() {
  return (
      <section
          id="reglamento"
          className="w-full bg-[#0A0A0B] text-[#FAFAFA] py-16 lg:py-24"
      >
        <Container className="flex flex-col gap-10">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#FAFAFA]">
            Reglas simples para entrenar cómodos
          </h2>

          {/* Aviso obligatorio sin ícono */}
          <div className="p-6 rounded-md border border-[#27272A] flex flex-col gap-1.5">
            <h3 className="font-heading text-lg font-semibold text-[#FAFAFA]">
              Uso obligatorio de toalla personal y DNI en recepción y sala.
            </h3>
            <p className="text-sm text-[#A1A1AA]">
              Antes de ingresar deberás mostrar tu toalla personal y dar tu número
              de DNI en recepción. Sin toalla no es posible acceder.
            </p>
          </div>

          {/* 3 columnas abiertas */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {RULE_COLUMNS.map((column, index) => (
                <div
                    key={column.title}
                    className={`py-7 lg:py-0 flex flex-col gap-3 ${
                        index === 0
                            ? "lg:pr-8"
                            : index === RULE_COLUMNS.length - 1
                                ? "lg:pl-8"
                                : "lg:px-8"
                    }`}
                >
                  <h3 className="font-heading text-lg font-semibold text-[#FAFAFA]">
                    {column.title}
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {column.items.map((item) => (
                        <li key={item} className="text-sm text-[#A1A1AA] tabular-nums">
                          {item}
                        </li>
                    ))}
                  </ul>
                </div>
            ))}
          </div>
        </Container>
      </section>
  );
}