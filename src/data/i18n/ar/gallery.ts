import type { GalleryTranslations } from "../../gallery";

/**
 * Arabic gallery translations: text fields only, keyed by `id` (see src/i18n/README.md).
 * Images, links and category values come from src/data/gallery.ts.
 * Event names that are proper nouns (Medlab Middle East, certificate show names) stay as written.
 */

export const productGallery: GalleryTranslations["productGallery"] = [
  {
    id: "v1",
    title: "أنظمة معالجة النفايات الطبية الحيوية السائلة",
    subtitle: "نظام عند نقطة المصدر",
    filterLabel: "المعالجة الطبية الحيوية",
    description:
      "لمصادر النفايات الطبية الحيوية السائلة الأصغر حجمًا أو اللامركزية. مفاعل كهروكيميائي مدمج في الموقع يقرّب المعالجة من مكان توليد النفايات.",
    designedFor: "المختبرات • مناطق الإجراءات الطبية • المنشآت الصحية الصغيرة",
    views: [
      {
        id: "v1-1",
        title: "نظام المعالجة الطبية الحيوية الجديد",
        viewTag: "منظر أمامي",
        description: "منظور عرض أمامي لنظام المفاعل الكهروكيميائي المدمج في الموقع.",
      },
      {
        id: "v1-2",
        title: "نظام BML الجديد",
        viewTag: "منظر بزاوية",
        description: "منظر بزاوية لنظام BML الجديد يُظهر لوحة التحكم التي تعمل باللمس ومنافذ الإدخال.",
      },
      {
        id: "v1-3",
        title: "نظام معالجة مياه الصرف الطبية الحيوية",
        viewTag: "منظور مائل",
        description: "حاوية موفّرة للمساحة مصمّمة لتلائم غرف الإجراءات الطبية ومناطق التجميع في المختبرات.",
      },
      {
        id: "v1-4",
        title: "نظام معالجة مياه الصرف الطبية الحيوية",
        viewTag: "تخطيط الخزانة",
        description: "توصيلات السباكة الخارجية ومنافذ الدخول/الخروج وواجهة العزل في حالات الطوارئ.",
      },
      {
        id: "v1-5",
        title: "نظام معالجة مياه الصرف الطبية الحيوية",
        viewTag: "منظر جانبي للحاوية",
        description: "فتحات تهوية جانبية ونقاط وصول مريحة الاستخدام لصيانة سهلة دون عناء.",
      },
    ],
  },
  {
    id: "v2",
    title: "أنظمة معالجة مياه الصرف في المستشفيات",
    subtitle: "معالجة لامركزية داخل المنشأة",
    filterLabel: "مياه الصرف في المستشفيات",
    description:
      "لأحجام أكبر وأكثر استمرارية من مياه الصرف. بنية كهروكيميائية معيارية مصمّمة للتكامل مباشرةً مع شبكة صرف المياه في المنشآت الصحية.",
    designedFor: "المستشفيات • مراكز التشخيص • المجمّعات الصحية",
    views: [
      {
        id: "v2-1",
        title: "نظام معالجة مياه الصرف في المستشفيات (من الأمام)",
        viewTag: "منظر أمامي",
        description: "المنظر الأمامي الرئيسي، ويُظهر وحدات حجرة التفاعل الكهروكيميائي ثنائية المرحلة.",
      },
      {
        id: "v2-2",
        title: "نظام معالجة مياه الصرف في المستشفيات (الجانب الأيمن)",
        viewTag: "منظر الجانب الأيمن",
        description: "المقطع الجانبي الأيمن، ويُبرز أنابيب المشعب الهيدروليكي وحاوية أقطاب المفاعل الثانوي.",
      },
      {
        id: "v2-3",
        title: "نظام معالجة مياه الصرف في المستشفيات (الجانب الأيسر)",
        viewTag: "منظر الجانب الأيسر",
        description: "منظر المقطع الجانبي الأيسر، ويُظهر حجرة تجنّب التغذية الكيميائية ووحدات توصيل الطاقة.",
      },
      {
        id: "v2-4",
        title: "نظام معالجة مياه الصرف في المستشفيات — لوحة التحكم",
        viewTag: "شاشة HMI تعمل باللمس",
        description: "شاشة HMI تعمل باللمس لمراقبة عملية المعالجة والتحكم بها.",
      },
      {
        id: "v2-5",
        title: "نظام معالجة مياه الصرف في المستشفيات",
        viewTag: "منظر عام متساوي القياس",
        description: "تجميع صناعي معياري متكامل مثبّت على قاعدة منزلقة، مصمّم هندسيًا لأحمال الرعاية الصحية المستمرة.",
      },
    ],
  },
  {
    id: "v3",
    title: "نظام تطهير النفايات الطبية الحيوية السائلة",
    subtitle: "نظام عند نقطة المصدر",
    filterLabel: "نظام التطهير",
    description:
      "تطهير كهروكيميائي كخطوة معالجة مستقلة أو كجزء من عملية أشمل لمعالجة مياه الصرف، يُحيّد مسببات الأمراض دون التعامل مع مواد كيميائية خطرة.",
    designedFor: "المستشفيات • المختبرات • المنشآت الصحية",
    views: [
      {
        id: "v3-1",
        title: "وحدة مخصّصة للتطهير الكهروكيميائي",
        viewTag: "نظرة عامة على النظام",
        description: "وحدة مخصّصة للتطهير الكهروكيميائي تقضي على مسببات الأمراض البكتيرية دون تخزين مواد خطرة.",
      },
      {
        id: "v3-2",
        title: "وحدة التطهير المخصصة",
        viewTag: "منظر أمامي",
        description: "منظر أمامي لوحدة التطهير يُظهر لوحة اللمس ومنافذ الإدخال والحوض المدمج.",
      },
    ],
  },
];

export const galleryEvents: GalleryTranslations["galleryEvents"] = [
  {
    id: "medical-expo-new-delhi-2026",
    title: "Medical Expo 2026 — نيودلهي",
    filterLabel: "نيودلهي 2026",
    location: "براغاتي ميدان، نيودلهي، الهند",
    eyebrow: "الفعاليات والمعارض · MEDICAL EXPO نيودلهي · أكتوبر 2026",
  },
  {
    id: "medicall-chennai-2026",
    title: "Medicall Chennai 2026",
    filterLabel: "تشيناي 2026",
    location: "تشيناي، الهند",
    eyebrow: "الفعاليات والمعارض · MEDICALL CHENNAI 2026",
  },
  {
    id: "medicall-hyderabad-2025",
    title: "معرض Medicall 2025 — حيدر أباد",
    filterLabel: "حيدر أباد 2025",
    location: "مركز HITEX للمعارض، حيدر أباد",
    eyebrow: "الفعاليات والمعارض · MEDICALL حيدر أباد 2025",
  },
  {
    id: "nepal-medical-show-2025",
    title: "Nepal Medical Show 2025",
    filterLabel: "نيبال 2025",
    location: "كاتماندو، نيبال",
    eyebrow: "الفعاليات والمعارض · NEPAL MEDICAL SHOW 2025",
  },
  {
    id: "nepal-medical-show-2024",
    title: "Nepal Medical Show 2024",
    filterLabel: "نيبال 2024",
    location: "بهريكوتي ماندب، كاتماندو، نيبال",
    eyebrow: "الفعاليات والمعارض · NEPAL MEDICAL SHOW 2024",
  },
  {
    id: "bangkok-medical-expo-2023",
    title: "Bangkok Medical Expo 2023",
    filterLabel: "بانكوك 2023",
    location: "بانكوك، تايلاند",
    eyebrow: "الفعاليات والمعارض · BANGKOK MEDICAL EXPO · سبتمبر 2023",
  },
  {
    id: "vietnam-medi-pharm-2023",
    title: "Vietnam Medi-Pharm Expo 2023",
    filterLabel: "فيتنام 2023",
    location: "فيتنام",
    eyebrow: "الفعاليات والمعارض · VIETNAM MEDI-PHARM EXPO 2023",
  },
  {
    id: "ishwmcon-2023",
    title: "ISHWMCON 2023",
    filterLabel: "ISHWMCON 2023",
    location: "الهند",
    eyebrow: "الفعاليات والمعارض · ISHWMCON 2023",
  },
  {
    id: "east-africa-pharma-lab-expo-2023",
    title: "East Africa Pharma & Lab Expo 2023",
    filterLabel: "كينيا 2023",
    location: "مركز كينياتا الدولي للمؤتمرات، نيروبي، كينيا",
    eyebrow: "الفعاليات والمعارض · EAST AFRICA PHARMA & LAB EXPO · أكتوبر 2023",
  },
  {
    id: "medlab-dubai-2023",
    title: "Medlab Middle East 2023 — دبي",
    filterLabel: "دبي 2023",
    location: "مركز دبي التجاري العالمي، الإمارات",
    eyebrow: "الفعاليات والمعارض · MEDLAB MIDDLE EAST 2023",
  },
];

export const galleryPhotos: GalleryTranslations["galleryPhotos"] = [
  { id: "medical-expo-new-delhi-2026-01", title: "جناح ECOKlien", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-02", title: "زوّار في الجناح", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-03", title: "عرض توضيحي للمنتج", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-04", title: "نقاش مع الزوّار", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-05", title: "نقاش مع الزوّار", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-06", title: "نقاش مع الزوّار", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-07", title: "نقاش مع الزوّار", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-08", title: "زوّار في الجناح", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-09", title: "جناح ECOKlien", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-10", title: "زوّار في الجناح", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-11", title: "زوّار في الجناح", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-12", title: "نقاش مع الزوّار", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-13", title: "اجتماع مع أحد الزوّار", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-14", title: "نقاش مع الزوّار", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medical-expo-new-delhi-2026-15", title: "جناح ECOKlien", eyebrow: "MEDICAL EXPO / نيودلهي 2026" },
  { id: "medicall-chennai-2026-01", title: "زوّار في الجناح", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-02", title: "عرض توضيحي للمنتج", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-03", title: "جناح ECOKlien", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-04", title: "نقاش مع الزوّار", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-05", title: "عرض توضيحي للمنتج", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-06", title: "زوّار في الجناح", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-07", title: "نقاش مع الزوّار", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-08", title: "زوّار في الجناح", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-09", title: "جناح ECOKlien", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-10", title: "نقاش مع الزوّار", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-11", title: "النظام المعروض", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-12", title: "نقاش مع الزوّار", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-13", title: "نقاش مع الزوّار", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-14", title: "فريق ECOKlien", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-chennai-2026-15", title: "فريق ECOKlien", eyebrow: "MEDICALL / تشيناي 2026" },
  { id: "medicall-hyderabad-2025-01", title: "نقاش مع الزوّار", eyebrow: "MEDICALL / حيدر أباد 2025" },
  { id: "medicall-hyderabad-2025-02", title: "عرض توضيحي للمنتج", eyebrow: "MEDICALL / حيدر أباد 2025" },
  { id: "medicall-hyderabad-2025-03", title: "اجتماع مع أحد الزوّار", eyebrow: "MEDICALL / حيدر أباد 2025" },
  { id: "nepal-medical-show-2025-01", title: "فريق ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2025-02", title: "عرض توضيحي للمنتج", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2024-01", title: "مكان المعرض", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-02", title: "زوّار في الجناح", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-03", title: "زوّار في الجناح", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-04", title: "جناح ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-05", title: "عرض توضيحي للمنتج", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-06", title: "نقاش مع الزوّار", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-07", title: "جناح ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-08", title: "زوّار في الجناح", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-09", title: "النظام المعروض", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-10", title: "عرض توضيحي للمنتج", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-11", title: "عرض توضيحي للمنتج", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "bangkok-medical-expo-2023-01", title: "اجتماع مع أحد الزوّار", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-02", title: "زوّار في الجناح", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-03", title: "زوّار في الجناح", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-04", title: "نقاش مع الزوّار", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-05", title: "زوّار في الجناح", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "vietnam-medi-pharm-2023-01", title: "الجناح الهندي", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-02", title: "اجتماع مع أحد الزوّار", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-03", title: "جناح ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-04", title: "جناح ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-05", title: "عرض توضيحي للمنتج", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-06", title: "الجناح الهندي", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-07", title: "نقاش مع الزوّار", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "ishwmcon-2023-01", title: "مكان المعرض", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-02", title: "فريق ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-03", title: "جناح ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-04", title: "عرض توضيحي للمنتج", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-05", title: "النظام المعروض", eyebrow: "ISHWMCON / 2023" },
];

export const galleryVideos: GalleryTranslations["galleryVideos"] = [
  { id: "medicall-chennai-2026-video", title: "Medicall تشيناي 2026 — ECOKlien في الدورة السابعة والأربعين", eyebrow: "الفعاليات / MEDICALL تشيناي 2026", description: "أبرز اللقطات من جناح ECOKlien في معرض Medicall السابع والأربعين في تشيناي: معالجة النفايات الطبية الحيوية السائلة للمستشفيات والمختبرات في عرض حي." },
  { id: "medical-expo-new-delhi-2026-video", title: "ECOKlien في Medical Expo 2026، نيودلهي", eyebrow: "الفعاليات / نيودلهي 2026", description: "جولة في جناح ECOKlien في براغاتي ميدان، نيودلهي، تعرض معالجة النفايات الطبية الحيوية السائلة في الموقع." },
  { id: "medlab-dubai-2023-video", title: "ECOKlien في Medlab Middle East 2023، دبي", eyebrow: "MEDLAB MIDDLE EAST 2023", description: "ECOKlien تعرض التطهير الكهروكيميائي والمعالجة عند نقطة المصدر في مركز دبي التجاري العالمي." },
];

export const galleryCertificates: GalleryTranslations["galleryCertificates"] = [
  { id: "nepal-medical-show-2025-certificate", title: "EEPC India — Nepal Medical Show 2025", eyebrow: "شهادة مشاركة / 2025" },
  { id: "nepal-medical-show-2024-certificate", title: "EEPC India — Nepal Medical Show 2024", eyebrow: "شهادة مشاركة / 2024" },
  { id: "east-africa-pharma-lab-expo-2023-certificate", title: "شهادة المشاركة", eyebrow: "شهادة مشاركة / 2023" },
];
