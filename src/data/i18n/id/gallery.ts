import type { GalleryTranslations } from "../../gallery";

/**
 * Indonesian gallery translations: text fields only, keyed by `id` (see src/i18n/README.md).
 * Images, links and category values come from src/data/gallery.ts.
 * Event names that are proper nouns (Medlab Middle East, certificate show names) stay as written.
 */

export const productGallery: GalleryTranslations["productGallery"] = [
  {
    id: "v1",
    title: "Sistem Pengolahan Limbah Cair Biomedis",
    subtitle: "Sistem di Titik Sumber",
    filterLabel: "Pengolahan Biomedis",
    description:
      "Untuk sumber limbah cair biomedis yang lebih kecil atau terdesentralisasi. Reaktor elektrokimia ringkas di lokasi yang mendekatkan pengolahan ke tempat limbah dihasilkan.",
    designedFor: "Laboratorium • Area tindakan • Fasilitas layanan kesehatan kecil",
    views: [
      {
        id: "v1-1",
        title: "Sistem Pengolahan Biomedis Terbaru",
        viewTag: "Tampak Depan",
        description: "Tampilan depan sistem reaktor elektrokimia ringkas untuk pengolahan di lokasi.",
      },
      {
        id: "v1-2",
        title: "Sistem BML Terbaru",
        viewTag: "Tampak Menyudut",
        description: "Tampak menyudut sistem BML terbaru, memperlihatkan panel kontrol layar sentuh dan port saluran masuknya.",
      },
      {
        id: "v1-3",
        title: "Sistem Pengolahan Air Limbah Biomedis",
        viewTag: "Perspektif Menyudut",
        description:
          "Kabinet hemat ruang yang dirancang agar muat di ruang tindakan dan area penampungan laboratorium.",
      },
      {
        id: "v1-4",
        title: "Sistem Pengolahan Air Limbah Biomedis",
        viewTag: "Tata Letak Kabinet",
        description:
          "Sambungan perpipaan eksternal, port saluran masuk/keluar, dan antarmuka isolasi darurat.",
      },
      {
        id: "v1-5",
        title: "Sistem Pengolahan Air Limbah Biomedis",
        viewTag: "Tampak Samping Kabinet",
        description:
          "Kisi-kisi ventilasi samping dan titik akses ergonomis untuk perawatan yang mudah.",
      },
    ],
  },
  {
    id: "v2",
    title: "Sistem Pengolahan Efluen Rumah Sakit",
    subtitle: "Pengolahan Terdesentralisasi di Fasilitas",
    filterLabel: "Efluen Rumah Sakit",
    description:
      "Untuk volume air limbah yang lebih besar dan lebih kontinu. Arsitektur elektrokimia modular yang dirancang untuk terintegrasi langsung dengan perpipaan air limbah fasilitas layanan kesehatan.",
    designedFor: "Rumah sakit • Pusat diagnostik • Kompleks layanan kesehatan",
    views: [
      {
        id: "v2-1",
        title: "Sistem Pengolahan Efluen Rumah Sakit (depan)",
        viewTag: "Tampak Depan",
        description:
          "Tampak depan utama yang memperlihatkan modul ruang reaksi elektrokimia dua tahap.",
      },
      {
        id: "v2-2",
        title: "Sistem Pengolahan Efluen Rumah Sakit (sisi kanan)",
        viewTag: "Tampak Sisi Kanan",
        description:
          "Profil kanan dengan perpipaan manifold hidraulik dan rumah elektroda Reaktor Sekunder.",
      },
      {
        id: "v2-3",
        title: "Sistem Pengolahan Efluen Rumah Sakit (sisi kiri)",
        viewTag: "Tampak Sisi Kiri",
        description:
          "Tampak profil kiri yang memperlihatkan ruang tanpa pengumpanan bahan kimia dan modul catu daya.",
      },
      {
        id: "v2-4",
        title: "Sistem Pengolahan Efluen Rumah Sakit — Panel Kontrol",
        viewTag: "Layar Sentuh HMI",
        description: "Layar sentuh HMI untuk memantau dan mengendalikan proses pengolahan.",
      },
      {
        id: "v2-5",
        title: "Sistem Pengolahan Efluen Rumah Sakit",
        viewTag: "Tampak Isometrik",
        description:
          "Rakitan modular industri lengkap di atas skid, direkayasa untuk beban layanan kesehatan yang kontinu.",
      },
    ],
  },
  {
    id: "v3",
    title: "Sistem Disinfeksi Limbah Cair Biomedis",
    subtitle: "Sistem di Titik Sumber",
    filterLabel: "Sistem Disinfeksi",
    description:
      "Disinfeksi elektrokimia sebagai tahap pengolahan tersendiri atau sebagai bagian dari proses pengolahan air limbah yang lebih luas, yang menetralkan patogen tanpa penanganan bahan kimia berbahaya.",
    designedFor: "Rumah sakit • Laboratorium • Fasilitas layanan kesehatan",
    views: [
      {
        id: "v3-1",
        title: "Unit Disinfeksi Elektrokimia Khusus",
        viewTag: "Gambaran Sistem",
        description:
          "Unit disinfeksi elektrokimia khusus yang membasmi patogen bakteri tanpa penyimpanan bahan berbahaya.",
      },
      {
        id: "v3-2",
        title: "Unit Disinfeksi Khusus",
        viewTag: "Tampak Depan",
        description: "Tampak depan unit disinfeksi dengan panel layar sentuh, port saluran masuk, dan wastafel terintegrasi.",
      },
    ],
  },
];

export const galleryEvents: GalleryTranslations["galleryEvents"] = [
  {
    id: "medical-expo-new-delhi-2026",
    title: "Medical Expo 2026 — New Delhi",
    filterLabel: "New Delhi 2026",
    location: "Pragati Maidan, New Delhi, India",
    eyebrow: "ACARA & PAMERAN · MEDICAL EXPO NEW DELHI · OKTOBER 2026",
  },
  {
    id: "medicall-chennai-2026",
    title: "Medicall Chennai 2026",
    filterLabel: "Chennai 2026",
    location: "Chennai, India",
    eyebrow: "ACARA & PAMERAN · MEDICALL CHENNAI 2026",
  },
  {
    id: "medicall-hyderabad-2025",
    title: "Pameran Medicall 2025 — Hyderabad",
    filterLabel: "Hyderabad 2025",
    location: "HITEX Exhibition Centre, Hyderabad",
    eyebrow: "ACARA & PAMERAN · MEDICALL HYDERABAD 2025",
  },
  {
    id: "nepal-medical-show-2025",
    title: "Nepal Medical Show 2025",
    filterLabel: "Nepal 2025",
    location: "Kathmandu, Nepal",
    eyebrow: "ACARA & PAMERAN · NEPAL MEDICAL SHOW 2025",
  },
  {
    id: "nepal-medical-show-2024",
    title: "Nepal Medical Show 2024",
    filterLabel: "Nepal 2024",
    location: "Bhrikuti Mandap, Kathmandu, Nepal",
    eyebrow: "ACARA & PAMERAN · NEPAL MEDICAL SHOW 2024",
  },
  {
    id: "bangkok-medical-expo-2023",
    title: "Bangkok Medical Expo 2023",
    filterLabel: "Bangkok 2023",
    location: "Bangkok, Thailand",
    eyebrow: "ACARA & PAMERAN · BANGKOK MEDICAL EXPO · SEPTEMBER 2023",
  },
  {
    id: "vietnam-medi-pharm-2023",
    title: "Vietnam Medi-Pharm Expo 2023",
    filterLabel: "Vietnam 2023",
    location: "Vietnam",
    eyebrow: "ACARA & PAMERAN · VIETNAM MEDI-PHARM EXPO 2023",
  },
  {
    id: "ishwmcon-2023",
    title: "ISHWMCON 2023",
    filterLabel: "ISHWMCON 2023",
    location: "India",
    eyebrow: "ACARA & PAMERAN · ISHWMCON 2023",
  },
  {
    id: "east-africa-pharma-lab-expo-2023",
    title: "East Africa Pharma & Lab Expo 2023",
    filterLabel: "Kenya 2023",
    location: "Kenyatta International Convention Centre, Nairobi, Kenya",
    eyebrow: "ACARA & PAMERAN · EAST AFRICA PHARMA & LAB EXPO · OKTOBER 2023",
  },
  {
    id: "medlab-dubai-2023",
    title: "Medlab Middle East 2023 — Dubai",
    filterLabel: "Dubai 2023",
    location: "Dubai World Trade Centre, UEA",
    eyebrow: "ACARA & PAMERAN · MEDLAB MIDDLE EAST 2023",
  },
];

export const galleryPhotos: GalleryTranslations["galleryPhotos"] = [
  { id: "medical-expo-new-delhi-2026-01", title: "Stan ECOKlien", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-02", title: "Pengunjung di stan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-03", title: "Demonstrasi produk", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-04", title: "Diskusi dengan pengunjung", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-05", title: "Diskusi dengan pengunjung", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-06", title: "Diskusi dengan pengunjung", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-07", title: "Diskusi dengan pengunjung", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-08", title: "Pengunjung di stan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-09", title: "Stan ECOKlien", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-10", title: "Pengunjung di stan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-11", title: "Pengunjung di stan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-12", title: "Diskusi dengan pengunjung", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-13", title: "Pertemuan dengan pengunjung", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-14", title: "Diskusi dengan pengunjung", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-15", title: "Stan ECOKlien", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medicall-chennai-2026-01", title: "Pengunjung di stan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-02", title: "Demonstrasi produk", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-03", title: "Stan ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-04", title: "Diskusi dengan pengunjung", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-05", title: "Demonstrasi produk", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-06", title: "Pengunjung di stan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-07", title: "Diskusi dengan pengunjung", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-08", title: "Pengunjung di stan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-09", title: "Stan ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-10", title: "Diskusi dengan pengunjung", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-11", title: "Sistem yang dipamerkan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-12", title: "Diskusi dengan pengunjung", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-13", title: "Diskusi dengan pengunjung", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-14", title: "Tim ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-15", title: "Tim ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-hyderabad-2025-01", title: "Diskusi dengan pengunjung", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "medicall-hyderabad-2025-02", title: "Demonstrasi produk", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "medicall-hyderabad-2025-03", title: "Pertemuan dengan pengunjung", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "nepal-medical-show-2025-01", title: "Tim ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2025-02", title: "Demonstrasi produk", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2024-01", title: "Lokasi pameran", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-02", title: "Pengunjung di stan", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-03", title: "Pengunjung di stan", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-04", title: "Stan ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-05", title: "Demonstrasi produk", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-06", title: "Diskusi dengan pengunjung", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-07", title: "Stan ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-08", title: "Pengunjung di stan", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-09", title: "Sistem yang dipamerkan", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-10", title: "Demonstrasi produk", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-11", title: "Demonstrasi produk", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "bangkok-medical-expo-2023-01", title: "Pertemuan dengan pengunjung", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-02", title: "Pengunjung di stan", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-03", title: "Pengunjung di stan", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-04", title: "Diskusi dengan pengunjung", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-05", title: "Pengunjung di stan", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "vietnam-medi-pharm-2023-01", title: "Paviliun India", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-02", title: "Pertemuan dengan pengunjung", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-03", title: "Stan ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-04", title: "Stan ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-05", title: "Demonstrasi produk", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-06", title: "Paviliun India", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-07", title: "Diskusi dengan pengunjung", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "ishwmcon-2023-01", title: "Lokasi pameran", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-02", title: "Tim ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-03", title: "Stan ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-04", title: "Demonstrasi produk", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-05", title: "Sistem yang dipamerkan", eyebrow: "ISHWMCON / 2023" },
];

export const galleryVideos: GalleryTranslations["galleryVideos"] = [
  { id: "medicall-chennai-2026-video", title: "Medicall Chennai 2026 — ECOKlien di edisi ke-47", eyebrow: "ACARA / MEDICALL CHENNAI 2026", description: "Sorotan dari stan ECOKlien di pameran Medicall ke-47 di Chennai: demonstrasi langsung pengolahan limbah cair biomedis untuk rumah sakit dan laboratorium." },
  { id: "medical-expo-new-delhi-2026-video", title: "ECOKlien di Medical Expo 2026, New Delhi", eyebrow: "ACARA / NEW DELHI 2026", description: "Menjelajahi stan ECOKlien di Pragati Maidan, New Delhi, yang menampilkan pengolahan limbah cair biomedis di lokasi." },
  { id: "medlab-dubai-2023-video", title: "ECOKlien di Medlab Middle East 2023, Dubai", eyebrow: "MEDLAB MIDDLE EAST 2023", description: "ECOKlien memperagakan disinfeksi elektrokimia dan pengolahan di titik sumber di Dubai World Trade Centre." },
];

export const galleryCertificates: GalleryTranslations["galleryCertificates"] = [
  { id: "nepal-medical-show-2025-certificate", title: "EEPC India — Nepal Medical Show 2025", eyebrow: "SERTIFIKAT PARTISIPASI / 2025" },
  { id: "nepal-medical-show-2024-certificate", title: "EEPC India — Nepal Medical Show 2024", eyebrow: "SERTIFIKAT PARTISIPASI / 2024" },
  { id: "east-africa-pharma-lab-expo-2023-certificate", title: "Sertifikat Partisipasi", eyebrow: "SERTIFIKAT PARTISIPASI / 2023" },
];
