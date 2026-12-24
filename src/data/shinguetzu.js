export const RAIL_ITEMS = [
  { id: 'section-profile', num: '01', label: 'Perfil' },
  { id: 'section-dimensions', num: '02', label: 'Dimensiones' },
  { id: 'section-cycles', num: '03', label: 'Rutinas' },
  { id: 'section-medical', num: '04', label: 'Salud' },
  { id: 'section-commands', num: '05', label: 'Comandos' },
  { id: 'section-location', num: '06', label: 'Contacto' },
];

export const PROFILE_SPECS = [
  { label: 'Edad', value: '7 Meses', mono: true },
  { label: 'Fecha de Nacimiento', value: '17 MAY 2026', mono: true },
  { label: 'Sexo y Raza', value: 'Hembra · Malinois × Calupoh', mono: false },
  { label: 'Peso (Último Registro)', value: '15 KG', mono: true },
];

export const DIMENSIONS_TABLE = [
  {
    label: 'Altura a la Cruz (suelo a hombros)',
    value: '48 – 53 cm aprox.',
    highlight: false,
  },
  {
    label: 'Altura Total (a punta de orejas)',
    value: '65 – 70 cm aprox.',
    highlight: false,
  },
  {
    label: 'Altura Parada en 2 Patas',
    value: '100 – 115 cm (1.0 – 1.15 m)',
    highlight: true,
  },
  {
    label: 'Largo del Cuerpo',
    value: '55 – 63 cm aprox.',
    highlight: false,
  },
  {
    label: 'Largo Total (nariz a cola)',
    value: '75 – 85 cm aprox.',
    highlight: false,
  },
];

export const ROUTINE_TIMELINE = [
  {
    title: '1.ª Comida del Día',
    time: '05:00 – 07:00 AM',
    accent: true,
    dotClass: 'bg-light-primary',
    description:
      'Después de despertar y salir a su primer paseo. Concentrado (2 tazas por tiempo de comida).',
  },
  {
    title: '2.ª Comida del Día',
    time: '12:00 – 02:00 PM',
    accent: false,
    dotClass: 'bg-light-on-surface',
    description:
      'Al mediodía, después de su segundo paseo (2 tazas de concentrado). Si se le da hueso con carne crudo, el almuerzo se ajusta al 85% de la porción normal.',
  },
  {
    title: 'Paseos y Comportamiento',
    time: '20 MIN – VARIAS HORAS',
    accent: true,
    dotClass: 'bg-light-primary',
    description:
      'Desde ~20 min (necesidades) hasta varias horas. Usar correa corta donde hay carros y correa larga en espacios amplios. Lleva su propio ritmo, es social con perros grandes, persigue gatos y sale corriendo al conocer personas o lugares nuevos. En rectas conocidas corre hasta ~10 km/h.',
  },
  {
    title: 'Descanso Nocturno',
    time: '07:00–09:00 PM → 05:00–06:00 AM',
    accent: false,
    dotClass: 'bg-light-outline',
    description:
      'No tiene cama fija y siempre busca compañía para dormir.',
  },
];

export const MEDICAL_TIMELINE = [
  {
    title: 'Pipeta Antipulgas',
    status: 'APLICADA',
    dotClass: 'bg-light-primary',
    statusClass: 'text-light-primary',
    description: '18 dic 2026 · Control externo vigente.',
  },
  {
    title: 'Carnet de Vacunas',
    status: 'PENDIENTE',
    dotClass: 'bg-light-outline',
    statusClass: 'text-light-on-surface-variant',
    description: 'Pendiente de cargar desde carnet físico.',
  },
  {
    title: 'Alergias / Medicación',
    status: 'NINGUNA',
    dotClass: 'bg-light-tertiary',
    statusClass: 'text-light-tertiary',
    description: 'Sin condiciones ni medicamentos activos.',
  },
];

export const MEDICAL_CARDS = [
  {
    title: 'Esquema de Vacunas',
    badge: 'GUARDADA',
    badgeClass: 'uppercase text-light-primary',
    cardClass: 'bg-light-surface-container-lowest border-light-outline-variant',
    titleClass: 'text-light-on-surface',
    bodyClass: 'text-light-on-surface-variant',
    description: 'Pendiente de cargar desde carnet de vacunación físico.',
  },
  {
    title: 'Alergias y Medicación',
    badge: 'Sin novedades',
    badgeClass: 'uppercase text-light-tertiary',
    cardClass: 'bg-light-surface-container-lowest border-light-outline-variant',
    titleClass: 'text-light-on-surface',
    bodyClass: 'text-light-on-surface-variant',
    description:
      'Alergias/condiciones: Ninguna registrada por el momento. Medicamentos actuales: Ninguno.',
  },
  {
    title: 'Veterinario de Cabecera',
    badge: '3095-0271',
    badgeClass: 'tabular-nums text-light-primary',
    cardClass: 'bg-light-surface-container-lowest border-light-outline-variant',
    titleClass: 'text-light-on-surface',
    bodyClass: 'text-light-on-surface-variant',
    description:
      'Adrian Obregón · Atención y seguimiento clínico.',
  },
  {
    title: 'Esterilización y Registro',
    badge: 'Alerta',
    badgeClass: 'uppercase text-light-on-error-container',
    cardClass: 'bg-light-error-container border-light-error',
    titleClass: 'text-light-on-error-container',
    bodyClass: 'text-light-on-error-container',
    description:
      'NO ESTERILIZADA. No tiene microchip ni pedigrí.',
  },
];

export const VOICE_COMMANDS = [
  {
    title: 'Sentarse',
    summary: 'sit / sentada',
    cues: ['sit', 'sentada'],
    featured: false,
  },
  {
    title: 'Calma y Respiración',
    summary: 'easy / breath / tranquila',
    cues: ['easy', 'breath', 'tranquila'],
    featured: true,
  },
  {
    title: 'Permanecer',
    summary: 'stay / quieta / espera',
    cues: ['stay', 'quieta', 'espera'],
    featured: false,
  },
  {
    title: 'Llamado',
    summary: 'here / come on / ven',
    cues: ['here', 'come on', 'ven'],
    featured: false,
  },
  {
    title: 'Liberación / Avanzar',
    summary: 'go / free / adelante',
    cues: ['go', 'free', 'adelante'],
    featured: false,
  },
];

export const MAP_CENTER = [14.589306668651128, -90.59050295412767];
