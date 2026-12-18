export interface HeroSlide {
    id: string;
    imageSrc: string;
    imageAlt: string;
    title: string;
    subtitle: string;
    counter: string;
}

export interface GymBranch {
    id: string;
    name: string;
    district: string;
    weekdaysHours: string;
    sundayLabel: string;
    sundayHours: string;
}

export const HERO_SLIDES: HeroSlide[] = [
    {
        id: "slide-purpose",
        imageSrc: "/images/hero-action-ropes.jpg",
        imageAlt: "Entrenamiento de fuerza en FITNOW GYM",
        title: "Entrena con propósito, en el lugar que te exige más.",
        subtitle:
            "Sala de musculación completa, entrenadores en piso y 4 sedes en Lima Sur.",
        counter: "01 / 04",
    },
    {
        id: "slide-chorrillos",
        imageSrc: "/images/hero-weight-room.jpg",
        imageAlt: "Sala de musculación Sede Chorrillos Av. Huaylas",
        title: "Ahora también en Chorrillos, Av. Huaylas.",
        subtitle:
            "Mismo nivel de equipamiento y horario amplio desde las 5:30 a. m.",
        counter: "02 / 04",
    },
    {
        id: "slide-app",
        imageSrc: "/images/zone-funcional.jpg",
        imageAlt: "Seguimiento de entrenamiento desde la app móvil",
        title: "Más que pesas: seguimiento real desde tu celular.",
        subtitle:
            "Registra cada serie, arma tus rutinas y mide tu progreso con nuestra app.",
        counter: "03 / 04",
    },
    {
        id: "slide-plans",
        imageSrc: "/images/zone-musculacion.jpg",
        imageAlt: "Planes mensuales en FITNOW GYM",
        title: "Membresías claras y flexibles desde S/ 69 al mes.",
        subtitle: "Sin letras pequeñas. Entrena hoy mismo.",
        counter: "04 / 04",
    },
];

export const GYM_BRANCHES: GymBranch[] = [
    {
        id: "canevaro",
        name: "Sede Canevaro",
        district: "San Juan de Miraflores",
        weekdaysHours: "5:30 a. m. – 10:30 p. m.",
        sundayLabel: "Domingos",
        sundayHours: "10:00 a. m. – 2:00 p. m.",
    },
    {
        id: "av",
        name: "Sede Av.",
        district: "San Juan de Miraflores",
        weekdaysHours: "5:30 a. m. – 10:30 p. m.",
        sundayLabel: "Domingos",
        sundayHours: "10:00 a. m. – 2:00 p. m.",
    },
    {
        id: "pasaje",
        name: "Sede Pasaje",
        district: "San Juan de Miraflores",
        weekdaysHours: "5:30 a. m. – 10:30 p. m.",
        sundayLabel: "Domingos (Turno tarde)",
        sundayHours: "1:00 p. m. – 5:00 p. m.",
    },
    {
        id: "chorrillos",
        name: "Sede Chorrillos",
        district: "Av. Huaylas",
        weekdaysHours: "5:30 a. m. – 10:30 p. m.",
        sundayLabel: "Domingos",
        sundayHours: "10:00 a. m. – 2:00 p. m.",
    },
];

export const NAV_LINKS = [
    { label: "Sedes", href: "#sedes" },
    { label: "Instalaciones", href: "#instalaciones" },
    { label: "App Móvil", href: "#app-movil" },
    { label: "Planes", href: "#planes" },
    { label: "Reglamento", href: "#reglamento" },
    { label: "Contacto", href: "#contacto" },
];