import type { Locale } from "@/i18n/config";
import { localizeList, type TranslatedLocale } from "@/i18n/localize";
import * as galleryEs from "./i18n/es/gallery";
import * as galleryAr from "./i18n/ar/gallery";
import * as galleryTh from "./i18n/th/gallery";
import * as galleryHi from "./i18n/hi/gallery";
import * as galleryVi from "./i18n/vi/gallery";
import * as galleryId from "./i18n/id/gallery";

// English is the source of truth. Spanish/Arabic text lives in src/data/i18n/{es,ar}/gallery.ts
// (text fields only, keyed by `id`); use getProductGalleryItems(locale) / getGalleryEvents(locale).
// `category` values are logic values and stay in English.

export interface ProductViewItem {
  id: string;
  title: string;
  viewTag: string; // e.g. "Front View", "Right Side", "Left Side", "Rear View", "Control Screen", "Overview"
  image: string;
  description?: string;
}

export interface ProductGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  designedFor: string;
  /** Card photo on the All products overview (square studio shot). */
  image: string;
  link: string;
  category: "Point of source" | "Hospital effluent" | "Disinfection";
  filterLabel: string;
  views: ProductViewItem[];
}

export interface PhotoGalleryItem {
  id: string;
  title: string;
  eyebrow: string;
  image: string;
  category?: string;
  link?: string;
}

export interface EventVideoItem {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  thumbnail: string;
  youtubeId: string;
  videoUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  eyebrow: string;
  image: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  filterLabel: string;
  location: string;
  year: string;
  eyebrow: string;
  photos: PhotoGalleryItem[];
  video?: EventVideoItem; // Optional: videos illatha event-kum support
  certificates?: CertificateItem[]; // Optional: certificates illatha event-kum support
}

export const productGalleryItems: ProductGalleryItem[] = [
  {
    id: "v1",
    title: "Biomedical Liquid Waste Treatment Systems",
    subtitle: "Point of Source System",
    filterLabel: "Biomedical Treatment",
    description:
      "For smaller or decentralised biomedical liquid waste sources. Compact, on-site electrochemical reactor bringing treatment closer to where the waste is generated.",
    designedFor: "Laboratories • Procedure areas • Small healthcare facilities",
    image: "/assests/images/product-gallery/cards/bml.webp",
    link: "/products/biomedical-liquid-waste-treatment-system",
    category: "Point of source",
    views: [
      {
        id: "v1-1",
        title: "The New Biomedical Treatment System",
        viewTag: "Front View",
        image: "/assests/images/product-gallery/bml-front.webp",
        description: "Front showcase perspective of the compact on-site electrochemical reactor system.",
      },
      {
        id: "v1-2",
        title: "The New BML System",
        viewTag: "Angled View",
        image: "/assests/images/product-gallery/bml-angled.webp",
        description: "Angled view of the new BML system, showing its touchscreen control panel and inlet ports.",
      },
      {
        id: "v1-3",
        title: "Biomedical Wastewater Treatment System",
        viewTag: "Angled Perspective",
        image: "/assests/images/product-gallery/bml-laboratory-model.webp",
        description: "Space-conscious enclosure designed to fit procedure rooms and laboratory collection areas.",
      },
      {
        id: "v1-4",
        title: "Biomedical Wastewater Treatment System",
        viewTag: "Cabinet Layout",
        image: "/assests/images/product-gallery/bml-compact-sink-unit.webp",
        description: "External plumbing connections, inlet/outlet ports and emergency isolation interface.",
      },
      {
        id: "v1-5",
        title: "Biomedical Wastewater Treatment System",
        viewTag: "Side Enclosure View",
        image: "/assests/images/product-gallery/bml-stainless-model.webp",
        description: "Side ventilation louvers and ergonomic access points for hassle-free maintenance.",
      },
    ],
  },
  {
    id: "v2",
    title: "Hospital Effluent Treatment Systems",
    subtitle: "Decentralised Facility Treatment",
    filterLabel: "Hospital Effluent",
    description:
      "For larger and more continuous wastewater volumes. Modular electrochemical architecture designed to integrate directly into healthcare facility wastewater plumbing.",
    designedFor: "Hospitals • Diagnostic centres • Healthcare campuses",
    image: "/assests/images/product-gallery/cards/hospital-effluent.webp",
    link: "/products/hospital-effluent-treatment-systems",
    category: "Hospital effluent",
    views: [
      {
        id: "v2-1",
        title: "Hospital Effluent Treatment System (front)",
        viewTag: "Front View",
        image: "/assests/images/product-gallery/hospital-effluent-front.webp",
        description: "Primary frontal view showing dual-stage electrochemical reaction chamber modules.",
      },
      {
        id: "v2-2",
        title: "Hospital Effluent Treatment System (right side)",
        viewTag: "Right Side View",
        image: "/assests/images/product-gallery/hospital-effluent-right.webp",
        description: "Right profile featuring hydraulic manifold piping and Secondary Reactor electrode housing.",
      },
      {
        id: "v2-3",
        title: "Hospital Effluent Treatment System (left side)",
        viewTag: "Left Side View",
        image: "/assests/images/product-gallery/hospital-effluent-left.webp",
        description: "Left profile view showing chemical feed avoidance chamber and power delivery modules.",
      },
      {
        id: "v2-4",
        title: "Hospital Effluent Treatment System — Control Panel",
        viewTag: "HMI Touchscreen",
        image: "/assests/images/product-gallery/hospital-effluent-hmi.webp",
        description: "HMI touchscreen for monitoring and controlling the treatment process.",
      },
      {
        id: "v2-5",
        title: "Hospital Effluent Treatment System",
        viewTag: "Isometric Overview",
        image: "/assests/images/product-gallery/hospital-effluent-cabinet.webp",
        description: "Complete industrial modular skidded assembly engineered for continuous healthcare loads.",
      },
    ],
  },
  {
    id: "v3",
    title: "Biomedical Liquid Waste Disinfection System",
    subtitle: "Point of Source System",
    filterLabel: "Disinfection System",
    description:
      "Electrochemical disinfection as a dedicated treatment step or as part of a broader wastewater treatment process, neutralizing pathogens without hazardous chemical handling.",
    designedFor: "Hospitals • Laboratories • Healthcare facilities",
    image: "/assests/images/product-gallery/cards/disinfection.webp",
    link: "/products/biomedical-liquid-waste-disinfection-system",
    category: "Disinfection",
    views: [
      {
        id: "v3-1",
        title: "Dedicated Electrochemical Disinfection Unit",
        viewTag: "System Overview",
        image: "/assests/images/product-gallery/disinfection-overview.webp",
        description: "Dedicated electrochemical disinfection unit eliminating bacterial pathogens without hazardous storage.",
      },
      {
        id: "v3-2",
        title: "Dedicated Disinfection Unit",
        viewTag: "Front View",
        image: "/assests/images/product-gallery/disinfection-front.webp",
        description: "Front view of the disinfection unit with its touchscreen panel, inlet ports and integrated sink.",
      },
    ],
  },
];

// Photo Gallery events, newest first: up to 15 photos each, chosen from the event folders the team
// supplied (duplicates removed), plus each event's participation certificate.
// Files live in /assests/images/events/<event-slug>/.
export const galleryEvents: EventItem[] = [
  {
    id: "medical-expo-new-delhi-2026",
    slug: "medical-expo-new-delhi-2026",
    title: "Medical Expo 2026 — New Delhi",
    filterLabel: "New Delhi 2026",
    location: "Pragati Maidan, New Delhi, India",
    year: "2026",
    eyebrow: "EVENTS & EXHIBITIONS · MEDICAL EXPO NEW DELHI · OCTOBER 2026",
    photos: [
      { id: "medical-expo-new-delhi-2026-01", title: "The ECOKlien booth", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-01.jpg" },
      { id: "medical-expo-new-delhi-2026-02", title: "Visitors at the booth", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-02.jpg" },
      { id: "medical-expo-new-delhi-2026-03", title: "Product demonstration", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-03.jpg" },
      { id: "medical-expo-new-delhi-2026-04", title: "Discussion with visitors", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-04.jpg" },
      { id: "medical-expo-new-delhi-2026-05", title: "Discussion with visitors", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-05.jpg" },
      { id: "medical-expo-new-delhi-2026-06", title: "Discussion with visitors", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-06.jpg" },
      { id: "medical-expo-new-delhi-2026-07", title: "Discussion with visitors", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-07.jpg" },
      { id: "medical-expo-new-delhi-2026-08", title: "Visitors at the booth", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-08.jpg" },
      { id: "medical-expo-new-delhi-2026-09", title: "The ECOKlien booth", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-09.jpg" },
      { id: "medical-expo-new-delhi-2026-10", title: "Visitors at the booth", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-10.jpg" },
      { id: "medical-expo-new-delhi-2026-11", title: "Visitors at the booth", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-11.jpg" },
      { id: "medical-expo-new-delhi-2026-12", title: "Discussion with visitors", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-12.jpg" },
      { id: "medical-expo-new-delhi-2026-13", title: "Meeting with a visitor", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-13.jpg" },
      { id: "medical-expo-new-delhi-2026-14", title: "Discussion with visitors", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-14.jpg" },
      { id: "medical-expo-new-delhi-2026-15", title: "The ECOKlien booth", eyebrow: "MEDICAL EXPO / NEW DELHI 2026", image: "/assests/images/events/medical-expo-new-delhi-2026/medical-expo-new-delhi-2026-15.jpg" },
    ],
    video: {
      id: "medical-expo-new-delhi-2026-video",
      title: "ECOKlien at Medical Expo 2026, New Delhi",
      eyebrow: "EVENTS / NEW DELHI 2026",
      description: "A walk through the ECOKlien stand at Pragati Maidan, New Delhi, showcasing on-site treatment of biomedical liquid waste.",
      thumbnail: "/assests/images/videos/video_14.jpg",
      youtubeId: "JOwGu4h3hB4",
      videoUrl: "https://youtube.com/shorts/JOwGu4h3hB4",
    },
  },
  {
    id: "medicall-chennai-2026",
    slug: "medicall-chennai-2026",
    title: "Medicall Chennai 2026",
    filterLabel: "Chennai 2026",
    location: "Chennai, India",
    year: "2026",
    eyebrow: "EVENTS & EXHIBITIONS · MEDICALL CHENNAI 2026",
    photos: [
      { id: "medicall-chennai-2026-01", title: "Visitors at the booth", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-01.jpg" },
      { id: "medicall-chennai-2026-02", title: "Product demonstration", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-02.jpg" },
      { id: "medicall-chennai-2026-03", title: "The ECOKlien booth", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-03.jpg" },
      { id: "medicall-chennai-2026-04", title: "Discussion with visitors", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-04.jpg" },
      { id: "medicall-chennai-2026-05", title: "Product demonstration", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-05.jpg" },
      { id: "medicall-chennai-2026-06", title: "Visitors at the booth", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-06.jpg" },
      { id: "medicall-chennai-2026-07", title: "Discussion with visitors", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-07.jpg" },
      { id: "medicall-chennai-2026-08", title: "Visitors at the booth", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-08.jpg" },
      { id: "medicall-chennai-2026-09", title: "The ECOKlien booth", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-09.jpg" },
      { id: "medicall-chennai-2026-10", title: "Discussion with visitors", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-10.jpg" },
      { id: "medicall-chennai-2026-11", title: "System on display", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-11.jpg" },
      { id: "medicall-chennai-2026-12", title: "Discussion with visitors", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-12.jpg" },
      { id: "medicall-chennai-2026-13", title: "Discussion with visitors", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-13.jpg" },
      { id: "medicall-chennai-2026-14", title: "The ECOKlien team", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-14.jpg" },
      { id: "medicall-chennai-2026-15", title: "The ECOKlien team", eyebrow: "MEDICALL / CHENNAI 2026", image: "/assests/images/events/medicall-chennai-2026/medicall-chennai-2026-15.jpg" },
    ],
    video: {
      id: "medicall-chennai-2026-video",
      title: "Medicall Chennai 2026 — ECOKlien at the 47th edition",
      eyebrow: "EVENTS / MEDICALL CHENNAI 2026",
      description: "Highlights from the ECOKlien booth at the 47th Medicall exhibition in Chennai: biomedical liquid waste treatment for hospitals and laboratories, shown live.",
      thumbnail: "/assests/images/videos/video_13.jpg",
      youtubeId: "32bPRQc1oPQ",
      videoUrl: "https://youtube.com/shorts/32bPRQc1oPQ",
    },
  },
  {
    id: "medicall-hyderabad-2025",
    slug: "medicall-hyderabad-2025",
    title: "Medicall Exhibition 2025 — Hyderabad",
    filterLabel: "Hyderabad 2025",
    location: "HITEX Exhibition Centre, Hyderabad",
    year: "2025",
    eyebrow: "EVENTS & EXHIBITIONS · MEDICALL HYDERABAD 2025",
    photos: [
      { id: "medicall-hyderabad-2025-01", title: "Discussion with visitors", eyebrow: "MEDICALL / HYDERABAD 2025", image: "/assests/images/events/medicall-hyderabad-2025/medicall-hyderabad-2025-01.jpg" },
      { id: "medicall-hyderabad-2025-02", title: "Product demonstration", eyebrow: "MEDICALL / HYDERABAD 2025", image: "/assests/images/events/medicall-hyderabad-2025/medicall-hyderabad-2025-02.jpg" },
      { id: "medicall-hyderabad-2025-03", title: "Meeting with a visitor", eyebrow: "MEDICALL / HYDERABAD 2025", image: "/assests/images/events/medicall-hyderabad-2025/medicall-hyderabad-2025-03.jpg" },
    ],
  },
  {
    id: "nepal-medical-show-2025",
    slug: "nepal-medical-show-2025",
    title: "Nepal Medical Show 2025",
    filterLabel: "Nepal 2025",
    location: "Kathmandu, Nepal",
    year: "2025",
    eyebrow: "EVENTS & EXHIBITIONS · NEPAL MEDICAL SHOW 2025",
    photos: [
      { id: "nepal-medical-show-2025-01", title: "The ECOKlien team", eyebrow: "NEPAL MEDICAL SHOW / 2025", image: "/assests/images/events/nepal-medical-show-2025/nepal-medical-show-2025-01.jpg" },
      { id: "nepal-medical-show-2025-02", title: "Product demonstration", eyebrow: "NEPAL MEDICAL SHOW / 2025", image: "/assests/images/events/nepal-medical-show-2025/nepal-medical-show-2025-02.jpg" },
    ],
    certificates: [
      { id: "nepal-medical-show-2025-certificate", title: "EEPC India — Nepal Medical Show 2025", eyebrow: "PARTICIPATION CERTIFICATE / 2025", image: "/assests/images/events/nepal-medical-show-2025/nepal-medical-show-2025-certificate.jpg" },
    ],
  },
  {
    id: "nepal-medical-show-2024",
    slug: "nepal-medical-show-2024",
    title: "Nepal Medical Show 2024",
    filterLabel: "Nepal 2024",
    location: "Bhrikuti Mandap, Kathmandu, Nepal",
    year: "2024",
    eyebrow: "EVENTS & EXHIBITIONS · NEPAL MEDICAL SHOW 2024",
    photos: [
      { id: "nepal-medical-show-2024-01", title: "Exhibition venue", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-01.jpg" },
      { id: "nepal-medical-show-2024-02", title: "Visitors at the booth", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-02.jpg" },
      { id: "nepal-medical-show-2024-03", title: "Visitors at the booth", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-03.jpg" },
      { id: "nepal-medical-show-2024-04", title: "The ECOKlien booth", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-04.jpg" },
      { id: "nepal-medical-show-2024-05", title: "Product demonstration", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-05.jpg" },
      { id: "nepal-medical-show-2024-06", title: "Discussion with visitors", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-06.jpg" },
      { id: "nepal-medical-show-2024-07", title: "The ECOKlien booth", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-07.jpg" },
      { id: "nepal-medical-show-2024-08", title: "Visitors at the booth", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-08.jpg" },
      { id: "nepal-medical-show-2024-09", title: "System on display", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-09.jpg" },
      { id: "nepal-medical-show-2024-10", title: "Product demonstration", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-10.jpg" },
      { id: "nepal-medical-show-2024-11", title: "Product demonstration", eyebrow: "NEPAL MEDICAL SHOW / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-11.jpg" },
    ],
    certificates: [
      { id: "nepal-medical-show-2024-certificate", title: "EEPC India — Nepal Medical Show 2024", eyebrow: "PARTICIPATION CERTIFICATE / 2024", image: "/assests/images/events/nepal-medical-show-2024/nepal-medical-show-2024-certificate.jpg" },
    ],
  },
  {
    id: "bangkok-medical-expo-2023",
    slug: "bangkok-medical-expo-2023",
    title: "Bangkok Medical Expo 2023",
    filterLabel: "Bangkok 2023",
    location: "Bangkok, Thailand",
    year: "2023",
    eyebrow: "EVENTS & EXHIBITIONS · BANGKOK MEDICAL EXPO · SEPTEMBER 2023",
    photos: [
      { id: "bangkok-medical-expo-2023-01", title: "Meeting with a visitor", eyebrow: "BANGKOK MEDICAL EXPO / 2023", image: "/assests/images/events/bangkok-medical-expo-2023/bangkok-medical-expo-2023-01.jpg" },
      { id: "bangkok-medical-expo-2023-02", title: "Visitors at the booth", eyebrow: "BANGKOK MEDICAL EXPO / 2023", image: "/assests/images/events/bangkok-medical-expo-2023/bangkok-medical-expo-2023-02.jpg" },
      { id: "bangkok-medical-expo-2023-03", title: "Visitors at the booth", eyebrow: "BANGKOK MEDICAL EXPO / 2023", image: "/assests/images/events/bangkok-medical-expo-2023/bangkok-medical-expo-2023-03.jpg" },
      { id: "bangkok-medical-expo-2023-04", title: "Discussion with visitors", eyebrow: "BANGKOK MEDICAL EXPO / 2023", image: "/assests/images/events/bangkok-medical-expo-2023/bangkok-medical-expo-2023-04.jpg" },
      { id: "bangkok-medical-expo-2023-05", title: "Visitors at the booth", eyebrow: "BANGKOK MEDICAL EXPO / 2023", image: "/assests/images/events/bangkok-medical-expo-2023/bangkok-medical-expo-2023-05.jpg" },
    ],
  },
  {
    id: "vietnam-medi-pharm-2023",
    slug: "vietnam-medi-pharm-2023",
    title: "Vietnam Medi-Pharm Expo 2023",
    filterLabel: "Vietnam 2023",
    location: "Vietnam",
    year: "2023",
    eyebrow: "EVENTS & EXHIBITIONS · VIETNAM MEDI-PHARM EXPO 2023",
    photos: [
      { id: "vietnam-medi-pharm-2023-01", title: "India Pavilion", eyebrow: "VIETNAM MEDI-PHARM / 2023", image: "/assests/images/events/vietnam-medi-pharm-2023/vietnam-medi-pharm-2023-01.jpg" },
      { id: "vietnam-medi-pharm-2023-02", title: "Meeting with a visitor", eyebrow: "VIETNAM MEDI-PHARM / 2023", image: "/assests/images/events/vietnam-medi-pharm-2023/vietnam-medi-pharm-2023-02.jpg" },
      { id: "vietnam-medi-pharm-2023-03", title: "The ECOKlien booth", eyebrow: "VIETNAM MEDI-PHARM / 2023", image: "/assests/images/events/vietnam-medi-pharm-2023/vietnam-medi-pharm-2023-03.jpg" },
      { id: "vietnam-medi-pharm-2023-04", title: "The ECOKlien booth", eyebrow: "VIETNAM MEDI-PHARM / 2023", image: "/assests/images/events/vietnam-medi-pharm-2023/vietnam-medi-pharm-2023-04.jpg" },
      { id: "vietnam-medi-pharm-2023-05", title: "Product demonstration", eyebrow: "VIETNAM MEDI-PHARM / 2023", image: "/assests/images/events/vietnam-medi-pharm-2023/vietnam-medi-pharm-2023-05.jpg" },
      { id: "vietnam-medi-pharm-2023-06", title: "India Pavilion", eyebrow: "VIETNAM MEDI-PHARM / 2023", image: "/assests/images/events/vietnam-medi-pharm-2023/vietnam-medi-pharm-2023-06.jpg" },
      { id: "vietnam-medi-pharm-2023-07", title: "Discussion with visitors", eyebrow: "VIETNAM MEDI-PHARM / 2023", image: "/assests/images/events/vietnam-medi-pharm-2023/vietnam-medi-pharm-2023-07.jpg" },
    ],
  },
  {
    id: "ishwmcon-2023",
    slug: "ishwmcon-2023",
    title: "ISHWMCON 2023",
    filterLabel: "ISHWMCON 2023",
    location: "India",
    year: "2023",
    eyebrow: "EVENTS & EXHIBITIONS · ISHWMCON 2023",
    photos: [
      { id: "ishwmcon-2023-01", title: "Exhibition venue", eyebrow: "ISHWMCON / 2023", image: "/assests/images/events/ishwmcon-2023/ishwmcon-2023-01.jpg" },
      { id: "ishwmcon-2023-02", title: "The ECOKlien team", eyebrow: "ISHWMCON / 2023", image: "/assests/images/events/ishwmcon-2023/ishwmcon-2023-02.jpg" },
      { id: "ishwmcon-2023-03", title: "The ECOKlien booth", eyebrow: "ISHWMCON / 2023", image: "/assests/images/events/ishwmcon-2023/ishwmcon-2023-03.jpg" },
      { id: "ishwmcon-2023-04", title: "Product demonstration", eyebrow: "ISHWMCON / 2023", image: "/assests/images/events/ishwmcon-2023/ishwmcon-2023-04.jpg" },
      { id: "ishwmcon-2023-05", title: "System on display", eyebrow: "ISHWMCON / 2023", image: "/assests/images/events/ishwmcon-2023/ishwmcon-2023-05.jpg" },
    ],
  },
  {
    id: "east-africa-pharma-lab-expo-2023",
    slug: "east-africa-pharma-lab-expo-2023",
    title: "East Africa Pharma & Lab Expo 2023",
    filterLabel: "Kenya 2023",
    location: "Kenyatta International Convention Centre, Nairobi, Kenya",
    year: "2023",
    eyebrow: "EVENTS & EXHIBITIONS · EAST AFRICA PHARMA & LAB EXPO · OCTOBER 2023",
    photos: [

    ],
    certificates: [
      { id: "east-africa-pharma-lab-expo-2023-certificate", title: "Certificate of Participation", eyebrow: "PARTICIPATION CERTIFICATE / 2023", image: "/assests/images/events/east-africa-pharma-lab-expo-2023/east-africa-pharma-lab-expo-2023-certificate.jpg" },
    ],
  },
  {
    id: "medlab-dubai-2023",
    slug: "medlab-dubai-2023",
    title: "Medlab Middle East 2023 — Dubai",
    filterLabel: "Dubai 2023",
    location: "Dubai World Trade Centre, UAE",
    year: "2023",
    eyebrow: "EVENTS & EXHIBITIONS · MEDLAB MIDDLE EAST 2023",
    photos: [],
    video: {
      id: "medlab-dubai-2023-video",
      title: "ECOKlien at Medlab Middle East 2023, Dubai",
      eyebrow: "MEDLAB MIDDLE EAST 2023",
      description: "ECOKlien demonstrating electrochemical disinfection and point-of-source treatment at the Dubai World Trade Centre.",
      thumbnail: "/assests/images/videos/video_8.jpg",
      youtubeId: "ce_dhnb_mPE",
      videoUrl: "https://youtube.com/shorts/ce_dhnb_mPE",
    },
  },
];

// ---------------------------------------------------------------------------
// Translations (see src/i18n/README.md)
// ---------------------------------------------------------------------------

type TextOf<T, K extends keyof T> = Partial<T> & Pick<T, K>;

/** A translated product: text fields only, plus translated views keyed by `id`. */
export type ProductGalleryTranslation = Partial<
  Pick<ProductGalleryItem, "title" | "subtitle" | "filterLabel" | "description" | "designedFor">
> &
  Pick<ProductGalleryItem, "id"> & {
    views?: TextOf<Pick<ProductViewItem, "id" | "title" | "viewTag" | "description">, "id">[];
  };

/** A translated event: top-level text fields only; photos, video and certificates are translated by `id`. */
export type EventTranslation = Partial<Pick<EventItem, "title" | "filterLabel" | "location" | "year" | "eyebrow">> &
  Pick<EventItem, "id">;

export interface GalleryTranslations {
  productGallery: ProductGalleryTranslation[];
  galleryEvents: EventTranslation[];
  galleryPhotos: TextOf<Pick<PhotoGalleryItem, "id" | "title" | "eyebrow" | "category">, "id">[];
  galleryVideos: TextOf<Pick<EventVideoItem, "id" | "title" | "eyebrow" | "description">, "id">[];
  galleryCertificates: TextOf<Pick<CertificateItem, "id" | "title" | "eyebrow">, "id">[];
}

const galleryTranslations: Partial<Record<TranslatedLocale, GalleryTranslations>> = {
  es: galleryEs,
  ar: galleryAr,
  th: galleryTh,
  hi: galleryHi,
  vi: galleryVi,
  id: galleryId,
};

/** Product gallery items in the given language (untranslated items fall back to English). */
export function getProductGalleryItems(locale: Locale): ProductGalleryItem[] {
  const tr = locale === "en" ? undefined : galleryTranslations[locale]?.productGallery;
  if (!tr) return productGalleryItems;
  const topLevel = tr.map(({ views: _views, ...rest }) => rest); // eslint-disable-line @typescript-eslint/no-unused-vars
  return localizeList(locale, productGalleryItems, { [locale]: topLevel }, "id").map((item) => ({
    ...item,
    views: localizeList(locale, item.views, { [locale]: tr.find((t) => t.id === item.id)?.views ?? [] }, "id"),
  }));
}

/** Photo gallery events (with photos, video and certificates) in the given language. */
export function getGalleryEvents(locale: Locale): EventItem[] {
  const tr = locale === "en" ? undefined : galleryTranslations[locale];
  if (!tr) return galleryEvents;
  return localizeList(locale, galleryEvents, { [locale]: tr.galleryEvents }, "id").map((event) => ({
    ...event,
    photos: localizeList(locale, event.photos, { [locale]: tr.galleryPhotos }, "id"),
    video: event.video
      ? localizeList(locale, [event.video], { [locale]: tr.galleryVideos }, "id")[0]
      : undefined,
    certificates: event.certificates
      ? localizeList(locale, event.certificates, { [locale]: tr.galleryCertificates }, "id")
      : undefined,
  }));
}
