import type { Locale } from "./locale";

type CollectionKey = "patagonia" | "andes" | "atacama" | "antarctica";

type HomeContent = {
  preview: string;
  skip: string;
  navLabel: string;
  navCollections: string;
  navVision: string;
  navContactPreview: string;
  languageLabel: string;
  heroAlt: string;
  heroCaption: string;
  introEyebrow: string;
  introHeading: [string, string];
  introText: string;
  explore: string;
  collectionsEyebrow: string;
  collectionsHeading: string;
  collectionsText: string;
  collections: Record<CollectionKey, { title: string; alt: string }>;
  visionEyebrow: string;
  visionHeading: [string, string];
  visionText: string;
  footer: string;
  description: string;
};

export const homeContent = {
  en: {
    preview: "Development preview · Photographs and text are not final.",
    skip: "Skip to content",
    navLabel: "Main navigation",
    navCollections: "Collections",
    navVision: "The vision",
    navContactPreview: "Contact · coming soon",
    languageLabel: "Cambiar a español",
    heroAlt: "Snow-covered Patagonian peaks beneath low clouds",
    heroCaption: "Sample photograph · not a final selection",
    introEyebrow: "Landscape photography · Chile & beyond",
    introHeading: ["A sense of place.", "A feeling of the vast."],
    introText:
      "Explore a photographic vision of mountains, deserts and southern ice.",
    explore: "Explore the collections",
    collectionsEyebrow: "Four landscapes · One vision",
    collectionsHeading: "Explore by collection",
    collectionsText: "Distinct territories, brought together through photography.",
    collections: {
      patagonia: { title: "Patagonia", alt: "Patagonian peaks above a lake" },
      andes: { title: "The Andes", alt: "Warm light on an Andean mountain at dusk" },
      atacama: { title: "Atacama", alt: "Rock formations in Atacama, in black and white" },
      antarctica: { title: "Antarctica", alt: "Antarctic mountains and ice in black and white" },
    },
    visionEyebrow: "The vision",
    visionHeading: ["Landscapes worth", "looking at slowly."],
    visionText:
      "A space for the light, scale and detail of the natural world. This text is a placeholder for the photographer's story and the gallery's final presentation.",
    footer: "Development preview · English",
    description:
      "A development preview of Chile Landscape Gallery, a fine art landscape photography gallery.",
  },
  es: {
    preview: "Vista de desarrollo · Fotografías y textos no definitivos.",
    skip: "Saltar al contenido",
    navLabel: "Navegación principal",
    navCollections: "Colecciones",
    navVision: "La visión",
    navContactPreview: "Contacto · próximamente",
    languageLabel: "Switch to English",
    heroAlt: "Cumbres nevadas de la Patagonia bajo nubes bajas",
    heroCaption: "Fotografía de prueba · selección no definitiva",
    introEyebrow: "Fotografía de paisaje · Chile y más allá",
    introHeading: ["Un sentido de lugar.", "Una sensación de inmensidad."],
    introText:
      "Explora una mirada fotográfica a las montañas, los desiertos y el hielo austral.",
    explore: "Explorar las colecciones",
    collectionsEyebrow: "Cuatro paisajes · Una mirada",
    collectionsHeading: "Explorar las colecciones",
    collectionsText: "Territorios distintos reunidos a través de la fotografía.",
    collections: {
      patagonia: { title: "Patagonia", alt: "Cumbres de la Patagonia sobre un lago" },
      andes: { title: "Los Andes", alt: "Luz cálida sobre una montaña de los Andes al atardecer" },
      atacama: { title: "Atacama", alt: "Formaciones rocosas de Atacama en blanco y negro" },
      antarctica: { title: "Antártica", alt: "Montañas y hielo de la Antártica en blanco y negro" },
    },
    visionEyebrow: "La visión",
    visionHeading: ["Paisajes que merecen", "ser mirados sin prisa."],
    visionText:
      "Un espacio para la luz, la escala y los detalles del mundo natural. Este texto es provisional y dará paso a la historia del fotógrafo y la presentación final de la galería.",
    footer: "Vista de desarrollo · Español",
    description:
      "Una vista de desarrollo de Chile Landscape Gallery, galería de fotografía Fine Art de paisaje.",
  },
} satisfies Record<Locale, HomeContent>;
