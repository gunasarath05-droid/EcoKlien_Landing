import type { GalleryTranslations } from "../../gallery";

/**
 * Thai gallery translations: text fields only, keyed by `id` (see src/i18n/README.md).
 * Images, links and category values come from src/data/gallery.ts.
 * Event names that are proper nouns (Medlab Middle East, certificate show names) stay as written.
 */

export const productGallery: GalleryTranslations["productGallery"] = [
  {
    id: "v1",
    title: "ระบบบำบัดของเสียเหลวชีวการแพทย์",
    subtitle: "ระบบ ณ จุดกำเนิด",
    filterLabel: "การบำบัดชีวการแพทย์",
    description:
      "สำหรับแหล่งกำเนิดของเสียเหลวชีวการแพทย์ขนาดเล็กหรือแบบกระจายศูนย์ เครื่องปฏิกรณ์ไฟฟ้าเคมีขนาดกะทัดรัดภายในสถานที่ ที่นำการบำบัดเข้าใกล้จุดที่เกิดของเสีย",
    designedFor: "ห้องปฏิบัติการ • พื้นที่ทำหัตถการ • สถานพยาบาลขนาดเล็ก",
    views: [
      {
        id: "v1-1",
        title: "ระบบบำบัดชีวการแพทย์รุ่นใหม่",
        viewTag: "มุมมองด้านหน้า",
        description: "มุมมองด้านหน้าของระบบเครื่องปฏิกรณ์ไฟฟ้าเคมีขนาดกะทัดรัดสำหรับติดตั้งภายในสถานที่",
      },
      {
        id: "v1-2",
        title: "ระบบ BML รุ่นใหม่",
        viewTag: "มุมมองเฉียง",
        description: "มุมมองเฉียงของระบบ BML รุ่นใหม่ แสดงแผงควบคุมแบบหน้าจอสัมผัสและช่องน้ำเข้า",
      },
      {
        id: "v1-3",
        title: "ระบบบำบัดน้ำเสียชีวการแพทย์",
        viewTag: "มุมมองเฉียง",
        description:
          "ตู้ประหยัดพื้นที่ ออกแบบให้วางได้ในห้องทำหัตถการและพื้นที่รวบรวมของเสียในห้องปฏิบัติการ",
      },
      {
        id: "v1-4",
        title: "ระบบบำบัดน้ำเสียชีวการแพทย์",
        viewTag: "การจัดวางภายในตู้",
        description:
          "จุดต่อท่อภายนอก ช่องน้ำเข้า/น้ำออก และอุปกรณ์ตัดแยกระบบกรณีฉุกเฉิน",
      },
      {
        id: "v1-5",
        title: "ระบบบำบัดน้ำเสียชีวการแพทย์",
        viewTag: "มุมมองด้านข้างของตู้",
        description:
          "ช่องระบายอากาศด้านข้างและจุดเข้าถึงที่ออกแบบตามหลักการยศาสตร์ เพื่อการบำรุงรักษาที่สะดวก",
      },
    ],
  },
  {
    id: "v2",
    title: "ระบบบำบัดน้ำทิ้งโรงพยาบาล",
    subtitle: "การบำบัดแบบกระจายศูนย์ภายในสถานที่",
    filterLabel: "น้ำทิ้งโรงพยาบาล",
    description:
      "สำหรับน้ำเสียปริมาณมากและต่อเนื่อง สถาปัตยกรรมไฟฟ้าเคมีแบบโมดูลาร์ที่ออกแบบให้เชื่อมต่อเข้ากับระบบท่อน้ำเสียของสถานพยาบาลได้โดยตรง",
    designedFor: "โรงพยาบาล • ศูนย์ตรวจวินิจฉัย • ศูนย์การแพทย์",
    views: [
      {
        id: "v2-1",
        title: "ระบบบำบัดน้ำทิ้งโรงพยาบาล (ด้านหน้า)",
        viewTag: "มุมมองด้านหน้า",
        description:
          "มุมมองด้านหน้าหลัก แสดงโมดูลห้องปฏิกิริยาไฟฟ้าเคมีแบบสองขั้นตอน",
      },
      {
        id: "v2-2",
        title: "ระบบบำบัดน้ำทิ้งโรงพยาบาล (ด้านขวา)",
        viewTag: "มุมมองด้านขวา",
        description:
          "ด้านขวาแสดงท่อร่วมไฮดรอลิกและตัวเรือนขั้วไฟฟ้าของเครื่องปฏิกรณ์รอง",
      },
      {
        id: "v2-3",
        title: "ระบบบำบัดน้ำทิ้งโรงพยาบาล (ด้านซ้าย)",
        viewTag: "มุมมองด้านซ้าย",
        description:
          "มุมมองด้านซ้าย แสดงห้องบำบัดที่ไม่ต้องเติมสารเคมีและโมดูลจ่ายพลังงาน",
      },
      {
        id: "v2-4",
        title: "ระบบบำบัดน้ำทิ้งโรงพยาบาล — แผงควบคุม",
        viewTag: "หน้าจอสัมผัส HMI",
        description: "หน้าจอสัมผัส HMI สำหรับติดตามและควบคุมกระบวนการบำบัด",
      },
      {
        id: "v2-5",
        title: "ระบบบำบัดน้ำทิ้งโรงพยาบาล",
        viewTag: "มุมมองไอโซเมตริกโดยรวม",
        description:
          "ชุดระบบโมดูลาร์ระดับอุตสาหกรรมแบบติดตั้งบนแท่นสำเร็จรูป ออกแบบทางวิศวกรรมเพื่อรองรับภาระงานต่อเนื่องของสถานพยาบาล",
      },
    ],
  },
  {
    id: "v3",
    title: "ระบบฆ่าเชื้อของเสียเหลวชีวการแพทย์",
    subtitle: "ระบบ ณ จุดกำเนิด",
    filterLabel: "ระบบฆ่าเชื้อ",
    description:
      "การฆ่าเชื้อด้วยไฟฟ้าเคมีเป็นขั้นตอนการบำบัดเฉพาะ หรือเป็นส่วนหนึ่งของกระบวนการบำบัดน้ำเสียที่กว้างขึ้น ทำให้เชื้อก่อโรคหมดฤทธิ์โดยไม่ต้องจัดการสารเคมีอันตราย",
    designedFor: "โรงพยาบาล • ห้องปฏิบัติการ • สถานพยาบาล",
    views: [
      {
        id: "v3-1",
        title: "หน่วยฆ่าเชื้อด้วยไฟฟ้าเคมีโดยเฉพาะ",
        viewTag: "ภาพรวมระบบ",
        description:
          "หน่วยฆ่าเชื้อด้วยไฟฟ้าเคมีโดยเฉพาะ ที่กำจัดเชื้อแบคทีเรียก่อโรคโดยไม่ต้องจัดเก็บสารอันตราย",
      },
      {
        id: "v3-2",
        title: "หน่วยฆ่าเชื้อเฉพาะ",
        viewTag: "มุมมองด้านหน้า",
        description: "มุมมองด้านหน้าของหน่วยฆ่าเชื้อ พร้อมแผงหน้าจอสัมผัส ช่องน้ำเข้า และอ่างล้างในตัว",
      },
    ],
  },
];

export const galleryEvents: GalleryTranslations["galleryEvents"] = [
  {
    id: "medical-expo-new-delhi-2026",
    title: "Medical Expo 2026 — นิวเดลี",
    filterLabel: "นิวเดลี 2026",
    location: "Pragati Maidan นิวเดลี ประเทศอินเดีย",
    eyebrow: "กิจกรรมและนิทรรศการ · MEDICAL EXPO นิวเดลี · ตุลาคม 2026",
  },
  {
    id: "medicall-chennai-2026",
    title: "Medicall Chennai 2026",
    filterLabel: "เจนไน 2026",
    location: "เจนไน ประเทศอินเดีย",
    eyebrow: "กิจกรรมและนิทรรศการ · MEDICALL CHENNAI 2026",
  },
  {
    id: "medicall-hyderabad-2025",
    title: "นิทรรศการ Medicall 2025 — ไฮเดอราบาด",
    filterLabel: "ไฮเดอราบาด 2025",
    location: "ศูนย์นิทรรศการ HITEX ไฮเดอราบาด",
    eyebrow: "กิจกรรมและนิทรรศการ · MEDICALL HYDERABAD 2025",
  },
  {
    id: "nepal-medical-show-2025",
    title: "Nepal Medical Show 2025",
    filterLabel: "เนปาล 2025",
    location: "กาฐมาณฑุ ประเทศเนปาล",
    eyebrow: "กิจกรรมและนิทรรศการ · NEPAL MEDICAL SHOW 2025",
  },
  {
    id: "nepal-medical-show-2024",
    title: "Nepal Medical Show 2024",
    filterLabel: "เนปาล 2024",
    location: "Bhrikuti Mandap กาฐมาณฑุ ประเทศเนปาล",
    eyebrow: "กิจกรรมและนิทรรศการ · NEPAL MEDICAL SHOW 2024",
  },
  {
    id: "bangkok-medical-expo-2023",
    title: "Bangkok Medical Expo 2023",
    filterLabel: "กรุงเทพฯ 2023",
    location: "กรุงเทพฯ ประเทศไทย",
    eyebrow: "กิจกรรมและนิทรรศการ · BANGKOK MEDICAL EXPO · กันยายน 2023",
  },
  {
    id: "vietnam-medi-pharm-2023",
    title: "Vietnam Medi-Pharm Expo 2023",
    filterLabel: "เวียดนาม 2023",
    location: "ประเทศเวียดนาม",
    eyebrow: "กิจกรรมและนิทรรศการ · VIETNAM MEDI-PHARM EXPO 2023",
  },
  {
    id: "ishwmcon-2023",
    title: "ISHWMCON 2023",
    filterLabel: "ISHWMCON 2023",
    location: "ประเทศอินเดีย",
    eyebrow: "กิจกรรมและนิทรรศการ · ISHWMCON 2023",
  },
  {
    id: "east-africa-pharma-lab-expo-2023",
    title: "East Africa Pharma & Lab Expo 2023",
    filterLabel: "เคนยา 2023",
    location: "Kenyatta International Convention Centre ไนโรบี ประเทศเคนยา",
    eyebrow: "กิจกรรมและนิทรรศการ · EAST AFRICA PHARMA & LAB EXPO · ตุลาคม 2023",
  },
  {
    id: "medlab-dubai-2023",
    title: "Medlab Middle East 2023 — ดูไบ",
    filterLabel: "ดูไบ 2023",
    location: "Dubai World Trade Centre สหรัฐอาหรับเอมิเรตส์",
    eyebrow: "งานแสดงสินค้าและนิทรรศการ · MEDLAB MIDDLE EAST 2023",
  },
];

export const galleryPhotos: GalleryTranslations["galleryPhotos"] = [
  { id: "medical-expo-new-delhi-2026-01", title: "บูธ ECOKlien", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-02", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-03", title: "การสาธิตผลิตภัณฑ์", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-04", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-05", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-06", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-07", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-08", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-09", title: "บูธ ECOKlien", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-10", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-11", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-12", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-13", title: "พบปะผู้เยี่ยมชม", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-14", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medical-expo-new-delhi-2026-15", title: "บูธ ECOKlien", eyebrow: "MEDICAL EXPO / นิวเดลี 2026" },
  { id: "medicall-chennai-2026-01", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-02", title: "การสาธิตผลิตภัณฑ์", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-03", title: "บูธ ECOKlien", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-04", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-05", title: "การสาธิตผลิตภัณฑ์", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-06", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-07", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-08", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-09", title: "บูธ ECOKlien", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-10", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-11", title: "ระบบที่จัดแสดง", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-12", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-13", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-14", title: "ทีมงาน ECOKlien", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-chennai-2026-15", title: "ทีมงาน ECOKlien", eyebrow: "MEDICALL / เจนไน 2026" },
  { id: "medicall-hyderabad-2025-01", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "MEDICALL / ไฮเดอราบาด 2025" },
  { id: "medicall-hyderabad-2025-02", title: "การสาธิตผลิตภัณฑ์", eyebrow: "MEDICALL / ไฮเดอราบาด 2025" },
  { id: "medicall-hyderabad-2025-03", title: "พบปะผู้เยี่ยมชม", eyebrow: "MEDICALL / ไฮเดอราบาด 2025" },
  { id: "nepal-medical-show-2025-01", title: "ทีมงาน ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2025-02", title: "การสาธิตผลิตภัณฑ์", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2024-01", title: "สถานที่จัดนิทรรศการ", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-02", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-03", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-04", title: "บูธ ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-05", title: "การสาธิตผลิตภัณฑ์", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-06", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-07", title: "บูธ ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-08", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-09", title: "ระบบที่จัดแสดง", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-10", title: "การสาธิตผลิตภัณฑ์", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-11", title: "การสาธิตผลิตภัณฑ์", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "bangkok-medical-expo-2023-01", title: "พบปะผู้เยี่ยมชม", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-02", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-03", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-04", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-05", title: "ผู้เยี่ยมชมที่บูธ", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "vietnam-medi-pharm-2023-01", title: "พาวิลเลียนอินเดีย", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-02", title: "พบปะผู้เยี่ยมชม", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-03", title: "บูธ ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-04", title: "บูธ ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-05", title: "การสาธิตผลิตภัณฑ์", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-06", title: "พาวิลเลียนอินเดีย", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-07", title: "พูดคุยกับผู้เยี่ยมชม", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "ishwmcon-2023-01", title: "สถานที่จัดนิทรรศการ", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-02", title: "ทีมงาน ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-03", title: "บูธ ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-04", title: "การสาธิตผลิตภัณฑ์", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-05", title: "ระบบที่จัดแสดง", eyebrow: "ISHWMCON / 2023" },
];

export const galleryVideos: GalleryTranslations["galleryVideos"] = [
  { id: "medicall-chennai-2026-video", title: "Medicall เจนไน 2026 — ECOKlien ในงานครั้งที่ 47", eyebrow: "งานแสดงสินค้า / MEDICALL เจนไน 2026", description: "ไฮไลต์จากบูธ ECOKlien ในงาน Medicall ครั้งที่ 47 ที่เจนไน: สาธิตการบำบัดของเสียเหลวชีวการแพทย์สำหรับโรงพยาบาลและห้องปฏิบัติการแบบสด" },
  { id: "medical-expo-new-delhi-2026-video", title: "ECOKlien ในงาน Medical Expo 2026 นิวเดลี", eyebrow: "งานแสดงสินค้า / นิวเดลี 2026", description: "พาชมบูธ ECOKlien ที่ Pragati Maidan นิวเดลี พร้อมการบำบัดของเสียเหลวชีวการแพทย์ภายในสถานที่" },
  { id: "medlab-dubai-2023-video", title: "ECOKlien ในงาน Medlab Middle East 2023 ดูไบ", eyebrow: "MEDLAB MIDDLE EAST 2023", description: "ECOKlien สาธิตการฆ่าเชื้อด้วยไฟฟ้าเคมีและการบำบัด ณ แหล่งกำเนิดที่ Dubai World Trade Centre" },
];

export const galleryCertificates: GalleryTranslations["galleryCertificates"] = [
  { id: "nepal-medical-show-2025-certificate", title: "EEPC India — Nepal Medical Show 2025", eyebrow: "ใบรับรองการเข้าร่วม / 2025" },
  { id: "nepal-medical-show-2024-certificate", title: "EEPC India — Nepal Medical Show 2024", eyebrow: "ใบรับรองการเข้าร่วม / 2024" },
  { id: "east-africa-pharma-lab-expo-2023-certificate", title: "ใบรับรองการเข้าร่วม", eyebrow: "ใบรับรองการเข้าร่วม / 2023" },
];
