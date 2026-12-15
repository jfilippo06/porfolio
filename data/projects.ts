export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  badge: string;
  domain: string;
  year: string;
  techStack: string[];
  liveUrl: string;
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "academia-inoqua",
    index: "01",
    title: "Academia INOQUA",
    subtitle: "Plataforma de capacitación online · B2B y B2C",
    badge: "Next.js · SaaS",
    domain: "academiainoqua.com",
    year: "2026",
    description:
      "Plataforma completa de formación en inocuidad alimentaria usada por empresas y alumnos individuales. Diseñada para reemplazar procesos manuales de seguimiento y certificación.",
    highlights: [
      "Cursos interactivos y auto-evaluaciones por módulo",
      "Emisión automática de certificados descargables",
      "Panel de avance para empresas y reportes para auditorías",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sentry"],
    liveUrl: "https://www.academiainoqua.com/",
    featured: true,
  },
  {
    id: "inocuidad-sin-fronteras",
    index: "02",
    title: "Inocuidad Sin Fronteras",
    subtitle: "Sitio oficial de seminario internacional",
    badge: "Next.js · Evento",
    domain: "inocuidadsinfronteras.com",
    year: "2026",
    description:
      "Web oficial del evento internacional en Santa Cruz, Bolivia. Enfocada en presentar con claridad ponentes, agenda y convertir visitantes en inscritos.",
    highlights: [
      "Directorio de ponentes internacionales (FSSC Foundation)",
      "Agenda detallada por bloques y horarios",
      "Formulario directo de inscripción y SEO técnico",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "SEO"],
    liveUrl: "https://inocuidadsinfronteras.com/",
    featured: false,
  },
  {
    id: "clasificados-180",
    index: "03",
    title: "Clasificados 180",
    subtitle: "App móvil de anuncios breves",
    badge: "Flutter · Android",
    domain: "Google Play Store",
    year: "Publicada",
    description:
      "Aplicación móvil publicada en Google Play con un formato ágil de anuncios de hasta 180 caracteres para compraventa, alquileres y servicios locales.",
    highlights: [
      "Publicación y exploración rápida de micro-anuncios",
      "Interfaz nativa con Material 3 y navegación fluida",
      "Consumo de APIs REST y despliegue oficial en tienda",
    ],
    techStack: ["Flutter", "Dart", "REST APIs", "Material 3"],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.clasificados180.anuncios&hl=es_VE&pli=1",
    featured: false,
  },
];
