import type { GalleryTranslations } from "../../gallery";

/**
 * Spanish gallery translations: text fields only, keyed by `id` (see src/i18n/README.md).
 * Images, links and category values come from src/data/gallery.ts.
 * Event names that are proper nouns (Medlab Middle East, certificate show names) stay as written.
 */

export const productGallery: GalleryTranslations["productGallery"] = [
  {
    id: "v1",
    title: "Sistemas de tratamiento de residuos líquidos biomédicos",
    subtitle: "Sistema en el punto de origen",
    filterLabel: "Tratamiento biomédico",
    description:
      "Para fuentes de residuos líquidos biomédicos más pequeñas o descentralizadas. Reactor electroquímico compacto in situ que acerca el tratamiento al lugar donde se generan los residuos.",
    designedFor: "Laboratorios • Áreas de procedimientos • Pequeños centros de salud",
    views: [
      {
        id: "v1-1",
        title: "El nuevo sistema de tratamiento biomédico",
        viewTag: "Vista frontal",
        description: "Perspectiva frontal de exhibición del sistema compacto de reactor electroquímico in situ.",
      },
      {
        id: "v1-2",
        title: "El nuevo sistema BML",
        viewTag: "Vista en ángulo",
        description: "Vista en ángulo del nuevo sistema BML, con su panel de control táctil y sus puertos de entrada.",
      },
      {
        id: "v1-3",
        title: "Sistema de tratamiento de aguas residuales biomédicas",
        viewTag: "Perspectiva en ángulo",
        description:
          "Gabinete que optimiza el espacio, diseñado para adaptarse a salas de procedimientos y áreas de recolección de laboratorios.",
      },
      {
        id: "v1-4",
        title: "Sistema de tratamiento de aguas residuales biomédicas",
        viewTag: "Disposición del gabinete",
        description:
          "Conexiones de tuberías externas, puertos de entrada/salida e interfaz de aislamiento de emergencia.",
      },
      {
        id: "v1-5",
        title: "Sistema de tratamiento de aguas residuales biomédicas",
        viewTag: "Vista lateral del gabinete",
        description:
          "Rejillas de ventilación laterales y puntos de acceso ergonómicos para un mantenimiento sin complicaciones.",
      },
    ],
  },
  {
    id: "v2",
    title: "Sistemas de tratamiento de efluentes hospitalarios",
    subtitle: "Tratamiento descentralizado en la instalación",
    filterLabel: "Efluentes hospitalarios",
    description:
      "Para volúmenes de aguas residuales mayores y más continuos. Arquitectura electroquímica modular diseñada para integrarse directamente en las tuberías de aguas residuales de los centros de salud.",
    designedFor: "Hospitales • Centros de diagnóstico • Complejos sanitarios",
    views: [
      {
        id: "v2-1",
        title: "Sistema de tratamiento de efluentes hospitalarios (frente)",
        viewTag: "Vista frontal",
        description:
          "Vista frontal principal que muestra los módulos de la cámara de reacción electroquímica de dos etapas.",
      },
      {
        id: "v2-2",
        title: "Sistema de tratamiento de efluentes hospitalarios (lado derecho)",
        viewTag: "Vista lateral derecha",
        description:
          "Perfil derecho con la tubería del colector hidráulico y el alojamiento de los electrodos del Reactor secundario.",
      },
      {
        id: "v2-3",
        title: "Sistema de tratamiento de efluentes hospitalarios (lado izquierdo)",
        viewTag: "Vista lateral izquierda",
        description:
          "Vista del perfil izquierdo que muestra la cámara que evita la dosificación química y los módulos de suministro de energía.",
      },
      {
        id: "v2-4",
        title: "Sistema de tratamiento de efluentes hospitalarios — Panel de control",
        viewTag: "Pantalla táctil HMI",
        description: "Pantalla táctil HMI para supervisar y controlar el proceso de tratamiento.",
      },
      {
        id: "v2-5",
        title: "Sistema de tratamiento de efluentes hospitalarios",
        viewTag: "Vista isométrica general",
        description:
          "Conjunto modular industrial completo montado sobre patín, diseñado para cargas continuas del ámbito sanitario.",
      },
    ],
  },
  {
    id: "v3",
    title: "Sistema de desinfección de residuos líquidos biomédicos",
    subtitle: "Sistema en el punto de origen",
    filterLabel: "Sistema de desinfección",
    description:
      "Desinfección electroquímica como etapa de tratamiento específica o como parte de un proceso más amplio de tratamiento de aguas residuales, que neutraliza los patógenos sin manipular productos químicos peligrosos.",
    designedFor: "Hospitales • Laboratorios • Centros de salud",
    views: [
      {
        id: "v3-1",
        title: "Unidad específica de desinfección electroquímica",
        viewTag: "Vista general del sistema",
        description:
          "Unidad específica de desinfección electroquímica que elimina patógenos bacterianos sin almacenamiento de sustancias peligrosas.",
      },
      {
        id: "v3-2",
        title: "Unidad de desinfección específica",
        viewTag: "Vista frontal",
        description: "Vista frontal de la unidad de desinfección con su panel táctil, puertos de entrada y lavabo integrado.",
      },
    ],
  },
];

export const galleryEvents: GalleryTranslations["galleryEvents"] = [
  {
    id: "medical-expo-new-delhi-2026",
    title: "Medical Expo 2026 — Nueva Delhi",
    filterLabel: "Nueva Delhi 2026",
    location: "Pragati Maidan, Nueva Delhi, India",
    eyebrow: "EVENTOS Y EXPOSICIONES · MEDICAL EXPO NUEVA DELHI · OCTUBRE DE 2026",
  },
  {
    id: "medicall-chennai-2026",
    title: "Medicall Chennai 2026",
    filterLabel: "Chennai 2026",
    location: "Chennai, India",
    eyebrow: "EVENTOS Y EXPOSICIONES · MEDICALL CHENNAI 2026",
  },
  {
    id: "medicall-hyderabad-2025",
    title: "Exposición Medicall 2025 — Hyderabad",
    filterLabel: "Hyderabad 2025",
    location: "Centro de Exposiciones HITEX, Hyderabad",
    eyebrow: "EVENTOS Y EXPOSICIONES · MEDICALL HYDERABAD 2025",
  },
  {
    id: "nepal-medical-show-2025",
    title: "Nepal Medical Show 2025",
    filterLabel: "Nepal 2025",
    location: "Katmandú, Nepal",
    eyebrow: "EVENTOS Y EXPOSICIONES · NEPAL MEDICAL SHOW 2025",
  },
  {
    id: "nepal-medical-show-2024",
    title: "Nepal Medical Show 2024",
    filterLabel: "Nepal 2024",
    location: "Bhrikuti Mandap, Katmandú, Nepal",
    eyebrow: "EVENTOS Y EXPOSICIONES · NEPAL MEDICAL SHOW 2024",
  },
  {
    id: "bangkok-medical-expo-2023",
    title: "Bangkok Medical Expo 2023",
    filterLabel: "Bangkok 2023",
    location: "Bangkok, Tailandia",
    eyebrow: "EVENTOS Y EXPOSICIONES · BANGKOK MEDICAL EXPO · SEPTIEMBRE DE 2023",
  },
  {
    id: "vietnam-medi-pharm-2023",
    title: "Vietnam Medi-Pharm Expo 2023",
    filterLabel: "Vietnam 2023",
    location: "Vietnam",
    eyebrow: "EVENTOS Y EXPOSICIONES · VIETNAM MEDI-PHARM EXPO 2023",
  },
  {
    id: "ishwmcon-2023",
    title: "ISHWMCON 2023",
    filterLabel: "ISHWMCON 2023",
    location: "India",
    eyebrow: "EVENTOS Y EXPOSICIONES · ISHWMCON 2023",
  },
  {
    id: "east-africa-pharma-lab-expo-2023",
    title: "East Africa Pharma & Lab Expo 2023",
    filterLabel: "Kenia 2023",
    location: "Kenyatta International Convention Centre, Nairobi, Kenia",
    eyebrow: "EVENTOS Y EXPOSICIONES · EAST AFRICA PHARMA & LAB EXPO · OCTUBRE DE 2023",
  },
  {
    id: "medlab-dubai-2023",
    title: "Medlab Middle East 2023 — Dubái",
    filterLabel: "Dubái 2023",
    location: "Dubai World Trade Centre, EAU",
    eyebrow: "EVENTOS Y EXPOSICIONES · MEDLAB MIDDLE EAST 2023",
  },
];

export const galleryPhotos: GalleryTranslations["galleryPhotos"] = [
  { id: "medical-expo-new-delhi-2026-01", title: "El stand de ECOKlien", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-02", title: "Visitantes en el stand", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-03", title: "Demostración del producto", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-04", title: "Conversación con visitantes", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-05", title: "Conversación con visitantes", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-06", title: "Conversación con visitantes", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-07", title: "Conversación con visitantes", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-08", title: "Visitantes en el stand", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-09", title: "El stand de ECOKlien", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-10", title: "Visitantes en el stand", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-11", title: "Visitantes en el stand", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-12", title: "Conversación con visitantes", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-13", title: "Reunión con un visitante", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-14", title: "Conversación con visitantes", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-15", title: "El stand de ECOKlien", eyebrow: "MEDICAL EXPO / NUEVA DELHI 2026" },
  { id: "medicall-chennai-2026-01", title: "Visitantes en el stand", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-02", title: "Demostración del producto", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-03", title: "El stand de ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-04", title: "Conversación con visitantes", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-05", title: "Demostración del producto", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-06", title: "Visitantes en el stand", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-07", title: "Conversación con visitantes", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-08", title: "Visitantes en el stand", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-09", title: "El stand de ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-10", title: "Conversación con visitantes", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-11", title: "Sistema en exhibición", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-12", title: "Conversación con visitantes", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-13", title: "Conversación con visitantes", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-14", title: "El equipo de ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-15", title: "El equipo de ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-hyderabad-2025-01", title: "Conversación con visitantes", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "medicall-hyderabad-2025-02", title: "Demostración del producto", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "medicall-hyderabad-2025-03", title: "Reunión con un visitante", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "nepal-medical-show-2025-01", title: "El equipo de ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2025-02", title: "Demostración del producto", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2024-01", title: "Recinto de la exposición", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-02", title: "Visitantes en el stand", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-03", title: "Visitantes en el stand", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-04", title: "El stand de ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-05", title: "Demostración del producto", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-06", title: "Conversación con visitantes", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-07", title: "El stand de ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-08", title: "Visitantes en el stand", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-09", title: "Sistema en exhibición", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-10", title: "Demostración del producto", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-11", title: "Demostración del producto", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "bangkok-medical-expo-2023-01", title: "Reunión con un visitante", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-02", title: "Visitantes en el stand", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-03", title: "Visitantes en el stand", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-04", title: "Conversación con visitantes", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-05", title: "Visitantes en el stand", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "vietnam-medi-pharm-2023-01", title: "Pabellón de la India", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-02", title: "Reunión con un visitante", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-03", title: "El stand de ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-04", title: "El stand de ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-05", title: "Demostración del producto", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-06", title: "Pabellón de la India", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-07", title: "Conversación con visitantes", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "ishwmcon-2023-01", title: "Recinto de la exposición", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-02", title: "El equipo de ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-03", title: "El stand de ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-04", title: "Demostración del producto", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-05", title: "Sistema en exhibición", eyebrow: "ISHWMCON / 2023" },
];

export const galleryVideos: GalleryTranslations["galleryVideos"] = [
  { id: "medicall-chennai-2026-video", title: "Medicall Chennai 2026: ECOKlien en la 47.ª edición", eyebrow: "EVENTOS / MEDICALL CHENNAI 2026", description: "Lo más destacado del stand de ECOKlien en la 47.ª exposición Medicall de Chennai: tratamiento de residuos líquidos biomédicos para hospitales y laboratorios, en directo." },
  { id: "medical-expo-new-delhi-2026-video", title: "ECOKlien en Medical Expo 2026, Nueva Delhi", eyebrow: "EVENTOS / NUEVA DELHI 2026", description: "Un recorrido por el stand de ECOKlien en Pragati Maidan, Nueva Delhi, con el tratamiento in situ de residuos líquidos biomédicos." },
  { id: "medlab-dubai-2023-video", title: "ECOKlien en Medlab Middle East 2023, Dubái", eyebrow: "MEDLAB MIDDLE EAST 2023", description: "ECOKlien en una demostración de desinfección electroquímica y tratamiento en el punto de origen en el Dubai World Trade Centre." },
];

export const galleryCertificates: GalleryTranslations["galleryCertificates"] = [
  { id: "nepal-medical-show-2025-certificate", title: "EEPC India — Nepal Medical Show 2025", eyebrow: "CERTIFICADO DE PARTICIPACIÓN / 2025" },
  { id: "nepal-medical-show-2024-certificate", title: "EEPC India — Nepal Medical Show 2024", eyebrow: "CERTIFICADO DE PARTICIPACIÓN / 2024" },
  { id: "east-africa-pharma-lab-expo-2023-certificate", title: "Certificado de participación", eyebrow: "CERTIFICADO DE PARTICIPACIÓN / 2023" },
];
