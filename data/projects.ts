export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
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
    title: "Academia INOQUA",
    subtitle: "Plataforma de capacitación online · B2B y B2C",
    badge: "Next.js · SaaS",
    domain: "academiainoqua.com",
    year: "2026",
    description:
      "Plataforma de formación en inocuidad alimentaria usada por empresas y alumnos individuales. Incluye cursos interactivos, evaluaciones, emisión automática de certificados, seguimiento de progreso por equipo y reportes exportables para auditorías.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sentry"],
    liveUrl: "https://www.academiainoqua.com/",
    featured: true,
  },
  {
    id: "inocuidad-sin-fronteras",
    title: "Inocuidad Sin Fronteras",
    subtitle: "Sitio oficial de seminario internacional",
    badge: "Next.js · Evento",
    domain: "inocuidadsinfronteras.com",
    year: "2026",
    description:
      "Web oficial del evento de inocuidad en Santa Cruz, Bolivia. Presenta ponentes internacionales (FSSC Foundation), agenda completa por bloques y formulario directo de inscripción.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "SEO"],
    liveUrl: "https://inocuidadsinfronteras.com/",
    featured: false,
  },
  {
    id: "clasificados-180",
    title: "Clasificados 180",
    subtitle: "App móvil de anuncios breves",
    badge: "Flutter · Android",
    domain: "play.google.com",
    year: "Google Play",
    description:
      "Aplicación publicada en Google Play con formato de anuncios cortos de hasta 180 caracteres para compraventa, alquileres y servicios. Desarrollada en Flutter con interfaz Material 3.",
    techStack: ["Flutter", "Dart", "REST APIs", "Material 3"],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.clasificados180.anuncios&hl=es_VE&pli=1",
    featured: false,
  },
];
