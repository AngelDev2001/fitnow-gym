export type BranchId = 'canevaro' | 'av' | 'pasaje';
export type PlanId = 'black' | 'fitnow' | 'vip';

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  counterLabel: string;
  shortTitle: string;
  title: string;
  subtitle: string;
}

export interface GymBranch {
  id: BranchId;
  name: string;
  zoneLabel: string;
  weekdaySchedule: string;
  sundaySchedule: string;
  sundayBadge?: string;
}

export interface FacilityItem {
  number: string;
  title: string;
  description: string;
  image: string;
  colSpanClass: string;
}

export interface GymPlan {
  id: PlanId;
  name: string;
  price: number;
  periodLabel: string;
  shortSummary: string;
  featured?: boolean;
  badge?: string;
  singleBranchOnly: boolean;
  ctaLabel: string;
  features: {
    text: string;
    included: boolean;
  }[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCcktf1LrBug5XaczciFOjSfEh2Ag5btHmSvz2VyI7LC_ldZ-ye__LgV7rkk-Dpe40tWFAZcMfbc_S78y82EIQn_hNiPpfKCnfRXHUlRTmq7zQN-aOP4PJBoJXVc_tPyiCeIggu_wGgc5myqo4lBuL6r5Ui5CBbhEHmoKuN75Uk-_OlAi_on0iDeCRGXIHJI6aixglzJreVIqTQDOtf3qG7v1tXevqf73o0V_Rq-Ike1kDW2rst-RHFIw',
    alt: 'Zona de musculación FITNOW GYM con racks olímpicos y discos calibrados',
    counterLabel: '01 / 03 · Musculación y Peso Libre',
    shortTitle: 'Equipamiento',
    title: 'Fuerza real, disciplina diaria y tres sedes en SJM.',
    subtitle:
      'Sala de musculación completa, asesoría de entrenadores en sala y horarios desde las 5:30 a. m. Planes mensuales transparentes desde S/ 69.',
  },
  {
    id: 'slide-2',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCKAwIzRspHZfIIr9ZCN8x8v_7zpxHS7QJkLe6rGJriuh5-5dfPPC0CYGJJo8myDJI83LEYXH5q_1NQlQgPBHMV4yXS_Ypepw06YdPt_BDj_viaoddqkVA7qw3dIR4DDKISx3MX1ZxBITRrCVHPXw0RH1v0fhlbWueXMgopL-sHgmZW2fcRX9c6v1g18V4o6vaK9xjCpA5jmhj9MQl8A4zj4zaLyF-CYGrGUu34htvIAiesFZqtrChRWw',
    alt: 'Entrenamiento con peso libre en las tres sedes de San Juan de Miraflores',
    counterLabel: '02 / 03 · 3 Sedes en SJM',
    shortTitle: '3 Sedes en SJM',
    title: 'Entrena en Canevaro, Av. o Pasaje con una sola membresía.',
    subtitle:
      'Con nuestros planes Fitnow y VIP accedes a cualquiera de nuestras tres sedes en San Juan de Miraflores de lunes a domingo.',
  },
  {
    id: 'slide-3',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAbcuOIuW9jBLGkO4gf1VC90_q0_H5dHr9tn5IJ6B5Nts1TbsVr1svLKYxSnaHNjkrncuOMOMpebM2qZ3bD7ZXOl7iM5RzWenbKCWFy7o65JSP0IUx2H5JHRBZGsUXUiabV64WDcBm4Nb1GmMTJ_AiuW3mxxhxn3yHsqKRGBg1QlmjO_4d24fMn3OVOH_K1mllA6ItNMRn_c_W8z5Ws88-l7tvlUOxrAQdCg5IlkOwoXUqn1iy3oKFr',
    alt: 'Área funcional y zonas de acondicionamiento físico en FITNOW GYM',
    counterLabel: '03 / 03 · Planes desde S/ 69',
    shortTitle: 'Planes desde S/ 69',
    title: 'Membresías mensuales claras en Soles, sin letras pequeñas.',
    subtitle:
      'Elige entre Plan Black (S/ 69), Plan Fitnow (S/ 89) o Plan VIP (S/ 109) según tu nivel de entrenamiento y objetivos.',
  },
];

export const GYM_BRANCHES: GymBranch[] = [
  {
    id: 'canevaro',
    name: 'Sede Canevaro',
    zoneLabel: 'Zona Canevaro · San Juan de Miraflores, Lima',
    weekdaySchedule: '5:30 a. m. – 10:30 p. m.',
    sundaySchedule: '10:00 a. m. – 2:00 p. m.',
  },
  {
    id: 'av',
    name: 'Sede Av.',
    zoneLabel: 'Zona Avenida Principal · San Juan de Miraflores, Lima',
    weekdaySchedule: '5:30 a. m. – 10:30 p. m.',
    sundaySchedule: '10:00 a. m. – 2:00 p. m.',
  },
  {
    id: 'pasaje',
    name: 'Sede Pasaje',
    zoneLabel: 'Zona Pasaje · San Juan de Miraflores, Lima',
    weekdaySchedule: '5:30 a. m. – 10:30 p. m.',
    sundaySchedule: '1:00 p. m. – 5:00 p. m.',
    sundayBadge: 'Turno tarde dominical',
  },
];

export const GYM_FACILITIES: FacilityItem[] = [
  {
    number: '01',
    title: 'Musculación y Peso Libre',
    description:
      'Racks de sentadilla, bancas olímpicas, discos calibrados y mancuernas de alto tráfico.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCKAwIzRspHZfIIr9ZCN8x8v_7zpxHS7QJkLe6rGJriuh5-5dfPPC0CYGJJo8myDJI83LEYXH5q_1NQlQgPBHMV4yXS_Ypepw06YdPt_BDj_viaoddqkVA7qw3dIR4DDKISx3MX1ZxBITRrCVHPXw0RH1v0fhlbWueXMgopL-sHgmZW2fcRX9c6v1g18V4o6vaK9xjCpA5jmhj9MQl8A4zj4zaLyF-CYGrGUu34htvIAiesFZqtrChRWw',
    colSpanClass: 'lg:col-span-7',
  },
  {
    number: '02',
    title: 'Máquinas Biomecánicas y Poleas',
    description:
      'Estaciones guiadas para tren superior e inferior con ajuste rápido de carga.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBg6NaruJN7cOpMc6n71bXFnU2zIe1BTtBgF_3y7KxjNeunAyhFHKev8CKMWvxPr1bW6CUNsFdAHUu4CE_XN9qCyTb1t1rSdDrXXXfIYRzm-T7qwKrHMJuQvVQxaQcckxfEmfmD0ZzDtWgFblXghoI3-IuDXf3MfC_EUzlD9ni5hMRLY25ftbafxWTxRHLs_FCv6EfXEME8PHP_44YkjIzoxbx-z_w_iWGuOUR-T3KQ47WfRZz8dQ',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '03',
    title: 'Zona Cardio y Resistencia',
    description:
      'Trotadoras, elípticas, bicicletas estacionarias y remos para acondicionamiento diario.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDMqAbGZa2xFdTsSMSz_YXv79OYNiw8AGA2Io06vyu7NeGYYT8QAo-_6gt3UKgOxmQvG2QK3ljctMN_9dJLjRiNLFUktJeBXfHDiEnuRCZzOPle7ym2IPmBkkROC3TLTi_fuLbemTrUFSe2pSvYIaUuWpFoG911Gve2f9LBEsJn88MSYAZIuzLXqvlqHzaz8flMAZbC7nqn6biTQBForSDzM7Qor3FpLfdcgxWZKmqGLBcXJVM',
    colSpanClass: 'lg:col-span-5',
  },
  {
    number: '04',
    title: 'Área Funcional y Lockers',
    description:
      'Espacio abierto para abdominales, estiramiento y casilleros personales (uso con candado propio durante el entrenamiento).',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAbcuOIuW9jBLGkO4gf1VC90_q0_H5dHr9tn5IJ6B5Nts1TbsVr1svLKYxSnaHNjkrncuOMOMpebM2qZ3bD7ZXOl7iM5RzWenbKCWFy7o65JSP0IUx2H5JHRBZGsUXUiabV64WDcBm4Nb1GmMTJ_AiuW3mxxhxn3yHsqKRGBg1QlmjO_4d24fMn3OVOH_K1mllA6ItNMRn_c_W8z5Ws88-l7tvlUOxrAQdCg5IlkOwoXUqn1iy3oKFr',
    colSpanClass: 'lg:col-span-7',
  },
];

export const GYM_PLANS: GymPlan[] = [
  {
    id: 'black',
    name: 'Plan Black',
    price: 69,
    periodLabel: '/ mes',
    shortSummary: '1 sede a elección · Sin asesoría',
    singleBranchOnly: true,
    ctaLabel: 'Elegir Plan Black',
    features: [
      { text: 'Máquinas libre en todo momento', included: true },
      { text: 'Acceso a 1 sede (a elección)', included: true },
      { text: '1 ingreso por día en horario completo', included: true },
      { text: 'Sin asesoría de entrenadores en sala', included: false },
    ],
  },
  {
    id: 'fitnow',
    name: 'Plan Fitnow',
    price: 89,
    periodLabel: '/ mes',
    shortSummary: 'Asesoría en sala + Acceso a las 3 sedes',
    featured: true,
    badge: 'Más elegido',
    singleBranchOnly: false,
    ctaLabel: 'Inscribirme en Plan Fitnow',
    features: [
      { text: 'Máquinas en todo momento', included: true },
      {
        text: 'Asesoría de entrenadores en sala (uso de máquinas, técnica y ejecución)',
        included: true,
      },
      {
        text: 'Acceso a nuestras sedes (Canevaro, Av. y Pasaje)',
        included: true,
      },
      { text: '1 ingreso por día en horario completo', included: true },
    ],
  },
  {
    id: 'vip',
    name: 'Plan VIP',
    price: 109,
    periodLabel: '/ mes',
    shortSummary: 'Asesoría en sala + Nutrición + 5 invitados/mes + 3 sedes',
    singleBranchOnly: false,
    ctaLabel: 'Elegir Plan VIP',
    features: [
      { text: 'Todo lo incluido en el Plan Fitnow', included: true },
      { text: 'Asesoría nutricional incluida', included: true },
      {
        text: 'Ingreso adicional: 1 a 5 invitados (5 días al mes gratis)',
        included: true,
      },
      {
        text: 'Acceso a nuestras sedes (Canevaro, Av. y Pasaje)',
        included: true,
      },
    ],
  },
];

export const GYM_RULES_COLUMNS = [
  {
    title: 'Ingreso y Vestimenta',
    rules: [
      'DNI y toalla personal obligatorios en recepción.',
      'Ropa deportiva y zapatillas (prohibido sandalias o entrenar descalzo).',
      'Uso obligatorio de desodorante e higiene personal.',
      'No menores de 14 años, mascotas ni acompañantes no inscritos.',
    ],
  },
  {
    title: 'Uso de Sala y Equipamiento',
    rules: [
      'Compartir máquinas en horas punta respetando tiempos de descanso.',
      'Prohibido azotar discos, mancuernas o poleas.',
      'Ordenar y guardar cada implemento al terminar.',
      'Prohibido alimentos en sala o conectar dispositivos a parlantes.',
    ],
  },
  {
    title: 'Lockers y Normas Generales',
    rules: [
      'Prohibido ingresar mochilas o maletines a sala.',
      'Lockers de uso exclusivo durante el entrenamiento con candado personal (se abren al cierre del día).',
      'Prohibido entrenadores personalizados externos.',
      'Aceptación total del reglamento vigente al matricularse.',
    ],
  },
];
