/**
 * Central content and contact helpers for the Hard Metal one-page site.
 * Every contact point goes through here so Google Ads conversion tracking
 * stays consistent across the page.
 */

export const COMPANY = {
  name: "Hard Metal Serralheria",
  phonePrimaryDisplay: "(51) 99806-7006",
  phonePrimaryE164: "+5551998067006",
  phonePrimaryDigits: "5551998067006",
  phoneFixedDisplay: "(51) 3377-0494",
  phoneFixedE164: "+555133770494",
  street: "Rua Prof. Carvalho de Freitas, 519",
  district: "Teresópolis",
  city: "Porto Alegre",
  state: "RS",
  cep: "91720-090",
  facebook: "https://www.facebook.com/hardmetal.serralheria",
};

export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    `${COMPANY.street}, ${COMPANY.district}, ${COMPANY.city} - ${COMPANY.state}`
  ) +
  "&output=embed";

export const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    `${COMPANY.street}, ${COMPANY.district}, ${COMPANY.city} - ${COMPANY.state}`
  );

/* ------------------------------------------------------------------ */
/* Google Ads conversion tracking                                      */
/* ------------------------------------------------------------------ */

/**
 * Paste the Google Ads conversion ID (AW-XXXXXXXXX) and label below after
 * creating the "Clique no WhatsApp" / "Clique para Ligar" conversions in
 * Google Ads. Until then, events are still pushed to dataLayer so they can
 * be used by Google Tag Manager or GA4.
 */
export const GOOGLE_ADS_CONVERSION_ID = "";
export const GOOGLE_ADS_CONVERSION_LABEL = "";

type LeadSource = "whatsapp" | "phone";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackLead(source: LeadSource, detail?: string) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: source === "whatsapp" ? "whatsapp_click" : "phone_click",
    lead_source: source,
    lead_detail: detail ?? "geral",
  });
  if (source === "whatsapp") {
    window.dataLayer.push({ event: "generate_lead", lead_source: "whatsapp" });
  }
  if (GOOGLE_ADS_CONVERSION_ID && GOOGLE_ADS_CONVERSION_LABEL) {
    const sendTo = `${GOOGLE_ADS_CONVERSION_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`;
    window.dataLayer.push({
      event: "conversion",
      send_to: sendTo,
      value: 1.0,
      currency: "BRL",
    });
  }
}

/* ------------------------------------------------------------------ */
/* Contact links                                                       */
/* ------------------------------------------------------------------ */

export function whatsappLink(message?: string) {
  const text =
    message ??
    "Olá, vim pelo site e gostaria de solicitar um orçamento de serralheria.";
  return `https://api.whatsapp.com/send?phone=${COMPANY.phonePrimaryDigits}&text=${encodeURIComponent(
    text
  )}`;
}

export function openWhatsApp(message?: string, detail?: string) {
  trackLead("whatsapp", detail);
  window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
}

export function trackPhoneCall(detail?: string) {
  trackLead("phone", detail);
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  id: string;
  title: string;
  short: string;
  items: string[];
  image: string;
  alt: string;
  featured?: boolean;
};

export const SERVICES: Service[] = [
  {
    id: "portoes",
    title: "Portões",
    short:
      "Portões de ferro e aço com acabamento impecável, feitos sob medida para sua fachada.",
    items: [
      "Portão social",
      "Portão deslizante",
      "Portão basculante",
      "Portão de contra peso",
      "Portão cortina",
      "Portão pantográfico",
    ],
    image: "/images/portao-deslizante-960.webp",
    alt: "Portão social e deslizante de ferro em residência em Porto Alegre",
    featured: true,
  },
  {
    id: "grades-janelas",
    title: "Grades e Janelas",
    short: "Proteção discreta ou artística, com linhas limpas e durabilidade.",
    items: [
      "Grade de segurança",
      "Grade de fechamento",
      "Grade de área de serviço",
      "Grade artística",
      "Janela de correr",
      "Janela maxi ar",
    ],
    image: "/images/grade-janela-960.webp",
    alt: "Grade de segurança em janela residencial",
  },
  {
    id: "escadas",
    title: "Escadas e Corrimãos",
    short: "Escadas residenciais e comerciais projetadas para segurança e beleza.",
    items: [
      "Escada caracol",
      "Escada marinheiro",
      "Escada com corrimão",
      "Escada sob medida",
    ],
    image: "/images/escada-escritorio-960.webp",
    alt: "Escada de escritório com corrimão metálico",
  },
  {
    id: "sacadas",
    title: "Sacadas e Guarda-corpos",
    short: "Guarda-corpos metálicos e com vidro para sacadas, varandas e escadas.",
    items: [
      "Guarda-corpo metálico",
      "Guarda-corpo com vidro",
      "Sacadas",
      "Grade artística",
    ],
    image: "/images/sacada-vidro-960.webp",
    alt: "Sacada com guarda-corpo metálico e vidro",
  },
  {
    id: "estruturas",
    title: "Estruturas Metálicas e Mezaninos",
    short: "Estruturas para casas, galpões, empresas, condomínios e construtoras.",
    items: [
      "Mezaninos",
      "Estruturas metálicas",
      "Coberturas",
      "Estruturas comerciais",
    ],
    image: "/images/estrutura-cobertura-960.webp",
    alt: "Estrutura metálica de cobertura",
    featured: true,
  },
  {
    id: "portas",
    title: "Portas de Aço",
    short: "Portas de aço resistentes para residências, empresas e condomínios.",
    items: ["Porta de aço", "Porta corta-fogo", "Portas sob medida"],
    image: "/images/porta-aco-960.webp",
    alt: "Porta corta-fogo de aço com acabamento metálico",
  },
];

export function serviceQuoteMessage(serviceTitle?: string) {
  if (!serviceTitle) {
    return "Olá, vim pelo site e gostaria de solicitar um orçamento de serralheria.";
  }
  return `Olá, vim pelo site e gostaria de um orçamento para: ${serviceTitle}.`;
}

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export type GalleryCategory =
  | "Portões"
  | "Grades"
  | "Escadas"
  | "Sacadas"
  | "Estruturas"
  | "Portas";

export type GalleryItem = {
  src: string;
  alt: string;
  category: GalleryCategory;
  caption: string;
};

const img = (name: string) => `/images/${name}.webp`;

export const GALLERY: GalleryItem[] = [
  {
    src: img("portao-deslizante-1600"),
    alt: "Portão social e deslizante de ferro",
    category: "Portões",
    caption: "Portão social com portão deslizante",
  },
  {
    src: img("grade-janela-960"),
    alt: "Grade de segurança branca em janela",
    category: "Grades",
    caption: "Grade de segurança para janela",
  },
  {
    src: img("sacada-corrimao-1600"),
    alt: "Sacada com guarda-corpo metálico",
    category: "Sacadas",
    caption: "Sacada com guarda-corpo metálico",
  },
  {
    src: img("escada-corrimao-1600"),
    alt: "Escada residencial com guarda-corpo de vidro",
    category: "Escadas",
    caption: "Escada com guarda-corpo e vidro",
  },
  {
    src: img("escada-escritorio-1600"),
    alt: "Escada de escritório com corrimão",
    category: "Escadas",
    caption: "Escada de escritório com corrimão",
  },
  {
    src: img("sacada-vidro-1480"),
    alt: "Sacada com guarda-corpo de vidro temperado",
    category: "Sacadas",
    caption: "Guarda-corpo com vidro temperado",
  },
  {
    src: img("guarda-corpo-artistico-1600"),
    alt: "Guarda-corpo em ferro trabalhado",
    category: "Sacadas",
    caption: "Ferro trabalhado artístico",
  },
  {
    src: img("porta-aco-960"),
    alt: "Porta corta-fogo de aço com acabamento metálico",
    category: "Portas",
    caption: "Porta de aço corta-fogo",
  },
  {
    src: img("estrutura-metalica-1600"),
    alt: "Estrutura metálica azul de cobertura",
    category: "Estruturas",
    caption: "Estrutura metálica de cobertura",
  },
  {
    src: img("mezanino-1600"),
    alt: "Mezanino com estrutura metálica",
    category: "Estruturas",
    caption: "Mezanino interno",
  },
  {
    src: img("estrutura-cobertura-1024"),
    alt: "Cobertura em estrutura metálica para área externa",
    category: "Estruturas",
    caption: "Cobertura para área externa",
  },
  {
    src: img("projeto-mezanino-1274"),
    alt: "Projeto técnico de mezanino metálico",
    category: "Estruturas",
    caption: "Projeto de mezanino sob medida",
  },
];

export const GALLERY_CATEGORIES: ("Todos" | GalleryCategory)[] = [
  "Todos",
  "Portões",
  "Grades",
  "Escadas",
  "Sacadas",
  "Estruturas",
  "Portas",
];

export const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#galeria", label: "Obras" },
  { href: "#sobre", label: "Sobre" },
  { href: "#processo", label: "Como funciona" },
  { href: "#localizacao", label: "Localização" },
  { href: "#orcamento", label: "Orçamento" },
];
