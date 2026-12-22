import type { NavItem } from "@/types";

/**
 * Configuración global del sitio: metadata, navegación y destinos de CTA.
 */
export const siteConfig = {
  name: "Zentral",
  legalName: "Zentral Solutions",

  url: "https://zentral.com.co",

  // La ciudad va en el título de la home: es la señal local más fuerte que
  // controla el sitio para las búsquedas con «Barranquilla».
  title: "Zentral | Software a la medida e IA en Barranquilla",
  description:
    "Desarrollo de software a la medida, agentes de IA y automatización de procesos para empresas en Barranquilla y Colombia, con la ingeniería de nuestros productos.",
  tagline: "Software a la medida, construido como producto.",

  locale: "es_CO",
  lang: "es",

  keywords: [
    "desarrollo de software a la medida Colombia",
    "empresa de desarrollo de software Barranquilla",
    "agentes de IA Barranquilla",
    "automatización de procesos Barranquilla",
    "software para empresas Colombia",
    "revisar RIPS JSON",
    "tarjetas de lealtad digitales",
  ],

  contact: {
    email: "contacto@zentral.com.co",
    phone: "+573337628306",
    location: "Barranquilla, Colombia",
  },

  // TODO(zentral): github, cuando exista. Los vacíos no se renderizan.
  // LinkedIn existe pero no se enlaza desde el sitio (decisión del usuario, 2026-09-28).
  social: {
    instagram: "https://www.instagram.com/zentral_solutions/",
    github: "",
  },
} as const;

const WHATSAPP_NUMBER = "573337628306";

/** Enlace a WhatsApp con el mensaje ya escrito. */
export function whatsappHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Destinos de los llamados a la acción.
 */
export const ctaConfig = {
  primary: {
    label: "Agenda una conversación",
    href: whatsappHref("Hola, quiero agendar una conversación"),
    isExternal: true,
  },
  secondary: {
    label: "Ver cómo trabajamos",
    href: "/#a-la-medida",
    isExternal: false,
  },
} as const;

/** La página del servicio principal. */
export const customDevHref = "/desarrollo-a-la-medida";

/**
 * Las tres líneas de Zentral, cada una con su página: lo principal es el
 * desarrollo a la medida y los productos propios van después.
 */
export const navItems: NavItem[] = [
  { label: "Software a la medida", href: customDevHref, line: "custom" },
  { label: "Zentral RIPS", href: "/productos/rips", line: "rips" },
  { label: "Zentral Loyalty", href: "/productos/loyalty", line: "loyalty" },
];
