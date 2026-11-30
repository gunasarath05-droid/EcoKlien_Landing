import type { GalleryTranslations } from "../../gallery";

/**
 * Vietnamese gallery translations: text fields only, keyed by `id` (see src/i18n/README.md).
 * Images, links and category values come from src/data/gallery.ts.
 * Event names that are proper nouns (Medlab Middle East, certificate show names) stay as written.
 */

export const productGallery: GalleryTranslations["productGallery"] = [
  {
    id: "v1",
    title: "Hệ thống xử lý chất thải lỏng y tế",
    subtitle: "Hệ thống tại nguồn",
    filterLabel: "Xử lý chất thải y tế",
    description:
      "Dành cho các nguồn chất thải lỏng y tế nhỏ hoặc phân tán. Lò phản ứng điện hóa nhỏ gọn đặt tại chỗ, đưa việc xử lý đến gần nơi phát sinh chất thải hơn.",
    designedFor: "Phòng xét nghiệm • Khu thủ thuật • Cơ sở y tế nhỏ",
    views: [
      {
        id: "v1-1",
        title: "Hệ thống xử lý chất thải y tế thế hệ mới",
        viewTag: "Mặt trước",
        description: "Góc nhìn trưng bày mặt trước của hệ thống lò phản ứng điện hóa tại chỗ nhỏ gọn.",
      },
      {
        id: "v1-2",
        title: "Hệ thống BML thế hệ mới",
        viewTag: "Góc nghiêng",
        description: "Góc nhìn nghiêng của hệ thống BML mới, với bảng điều khiển cảm ứng và các cổng đầu vào.",
      },
      {
        id: "v1-3",
        title: "Hệ thống xử lý nước thải y tế",
        viewTag: "Phối cảnh góc nghiêng",
        description: "Vỏ tủ tiết kiệm không gian, được thiết kế vừa với phòng thủ thuật và khu thu gom của phòng xét nghiệm.",
      },
      {
        id: "v1-4",
        title: "Hệ thống xử lý nước thải y tế",
        viewTag: "Bố trí tủ",
        description: "Các kết nối đường ống bên ngoài, cổng vào/ra và giao diện ngắt khẩn cấp.",
      },
      {
        id: "v1-5",
        title: "Hệ thống xử lý nước thải y tế",
        viewTag: "Mặt bên tủ",
        description: "Lá thông gió bên hông và các điểm tiếp cận thuận tiện giúp bảo trì dễ dàng.",
      },
    ],
  },
  {
    id: "v2",
    title: "Hệ thống xử lý nước thải bệnh viện",
    subtitle: "Xử lý phân tán tại cơ sở",
    filterLabel: "Nước thải bệnh viện",
    description:
      "Dành cho lưu lượng nước thải lớn và liên tục hơn. Kiến trúc điện hóa dạng module được thiết kế để tích hợp trực tiếp vào hệ thống đường ống nước thải của cơ sở y tế.",
    designedFor: "Bệnh viện • Trung tâm chẩn đoán • Khu phức hợp y tế",
    views: [
      {
        id: "v2-1",
        title: "Hệ thống xử lý nước thải bệnh viện (mặt trước)",
        viewTag: "Mặt trước",
        description: "Góc nhìn chính diện thể hiện các module buồng phản ứng điện hóa hai giai đoạn.",
      },
      {
        id: "v2-2",
        title: "Hệ thống xử lý nước thải bệnh viện (bên phải)",
        viewTag: "Mặt bên phải",
        description: "Mặt bên phải với hệ thống ống góp thủy lực và vỏ điện cực của Lò phản ứng thứ cấp.",
      },
      {
        id: "v2-3",
        title: "Hệ thống xử lý nước thải bệnh viện (bên trái)",
        viewTag: "Mặt bên trái",
        description: "Mặt bên trái thể hiện buồng xử lý không cần châm hóa chất và các module cấp nguồn.",
      },
      {
        id: "v2-4",
        title: "Hệ thống xử lý nước thải bệnh viện — Bảng điều khiển",
        viewTag: "Màn hình cảm ứng HMI",
        description: "Màn hình cảm ứng HMI để giám sát và điều khiển quá trình xử lý.",
      },
      {
        id: "v2-5",
        title: "Hệ thống xử lý nước thải bệnh viện",
        viewTag: "Tổng quan góc isometric",
        description: "Cụm module công nghiệp hoàn chỉnh lắp trên khung đế, được thiết kế cho tải lượng liên tục của cơ sở y tế.",
      },
    ],
  },
  {
    id: "v3",
    title: "Hệ thống khử trùng chất thải lỏng y tế",
    subtitle: "Hệ thống tại nguồn",
    filterLabel: "Hệ thống khử trùng",
    description:
      "Khử trùng điện hóa như một công đoạn xử lý chuyên biệt hoặc là một phần của quy trình xử lý nước thải tổng thể, trung hòa mầm bệnh mà không cần thao tác với hóa chất nguy hại.",
    designedFor: "Bệnh viện • Phòng xét nghiệm • Cơ sở y tế",
    views: [
      {
        id: "v3-1",
        title: "Thiết bị khử trùng điện hóa chuyên dụng",
        viewTag: "Tổng quan hệ thống",
        description: "Thiết bị khử trùng điện hóa chuyên dụng tiêu diệt vi khuẩn gây bệnh mà không cần lưu trữ hóa chất nguy hại.",
      },
      {
        id: "v3-2",
        title: "Thiết bị khử trùng chuyên dụng",
        viewTag: "Mặt trước",
        description: "Mặt trước của thiết bị khử trùng với bảng điều khiển cảm ứng, các cổng đầu vào và bồn rửa tích hợp.",
      },
    ],
  },
];

export const galleryEvents: GalleryTranslations["galleryEvents"] = [
  {
    id: "medical-expo-new-delhi-2026",
    title: "Medical Expo 2026 — New Delhi",
    filterLabel: "New Delhi 2026",
    location: "Pragati Maidan, New Delhi, Ấn Độ",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · MEDICAL EXPO NEW DELHI · THÁNG 10/2026",
  },
  {
    id: "medicall-chennai-2026",
    title: "Medicall Chennai 2026",
    filterLabel: "Chennai 2026",
    location: "Chennai, Ấn Độ",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · MEDICALL CHENNAI 2026",
  },
  {
    id: "medicall-hyderabad-2025",
    title: "Triển lãm Medicall 2025 — Hyderabad",
    filterLabel: "Hyderabad 2025",
    location: "Trung tâm Triển lãm HITEX, Hyderabad",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · MEDICALL HYDERABAD 2025",
  },
  {
    id: "nepal-medical-show-2025",
    title: "Nepal Medical Show 2025",
    filterLabel: "Nepal 2025",
    location: "Kathmandu, Nepal",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · NEPAL MEDICAL SHOW 2025",
  },
  {
    id: "nepal-medical-show-2024",
    title: "Nepal Medical Show 2024",
    filterLabel: "Nepal 2024",
    location: "Bhrikuti Mandap, Kathmandu, Nepal",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · NEPAL MEDICAL SHOW 2024",
  },
  {
    id: "bangkok-medical-expo-2023",
    title: "Bangkok Medical Expo 2023",
    filterLabel: "Bangkok 2023",
    location: "Bangkok, Thái Lan",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · BANGKOK MEDICAL EXPO · THÁNG 9/2023",
  },
  {
    id: "vietnam-medi-pharm-2023",
    title: "Vietnam Medi-Pharm Expo 2023",
    filterLabel: "Việt Nam 2023",
    location: "Việt Nam",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · VIETNAM MEDI-PHARM EXPO 2023",
  },
  {
    id: "ishwmcon-2023",
    title: "ISHWMCON 2023",
    filterLabel: "ISHWMCON 2023",
    location: "Ấn Độ",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · ISHWMCON 2023",
  },
  {
    id: "east-africa-pharma-lab-expo-2023",
    title: "East Africa Pharma & Lab Expo 2023",
    filterLabel: "Kenya 2023",
    location: "Kenyatta International Convention Centre, Nairobi, Kenya",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · EAST AFRICA PHARMA & LAB EXPO · THÁNG 10/2023",
  },
  {
    id: "medlab-dubai-2023",
    title: "Medlab Middle East 2023 — Dubai",
    filterLabel: "Dubai 2023",
    location: "Dubai World Trade Centre, UAE",
    eyebrow: "SỰ KIỆN & TRIỂN LÃM · MEDLAB MIDDLE EAST 2023",
  },
];

export const galleryPhotos: GalleryTranslations["galleryPhotos"] = [
  { id: "medical-expo-new-delhi-2026-01", title: "Gian hàng ECOKlien", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-02", title: "Khách tham quan tại gian hàng", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-03", title: "Trình diễn sản phẩm", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-04", title: "Trao đổi với khách tham quan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-05", title: "Trao đổi với khách tham quan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-06", title: "Trao đổi với khách tham quan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-07", title: "Trao đổi với khách tham quan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-08", title: "Khách tham quan tại gian hàng", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-09", title: "Gian hàng ECOKlien", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-10", title: "Khách tham quan tại gian hàng", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-11", title: "Khách tham quan tại gian hàng", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-12", title: "Trao đổi với khách tham quan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-13", title: "Gặp gỡ khách tham quan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-14", title: "Trao đổi với khách tham quan", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medical-expo-new-delhi-2026-15", title: "Gian hàng ECOKlien", eyebrow: "MEDICAL EXPO / NEW DELHI 2026" },
  { id: "medicall-chennai-2026-01", title: "Khách tham quan tại gian hàng", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-02", title: "Trình diễn sản phẩm", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-03", title: "Gian hàng ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-04", title: "Trao đổi với khách tham quan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-05", title: "Trình diễn sản phẩm", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-06", title: "Khách tham quan tại gian hàng", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-07", title: "Trao đổi với khách tham quan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-08", title: "Khách tham quan tại gian hàng", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-09", title: "Gian hàng ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-10", title: "Trao đổi với khách tham quan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-11", title: "Hệ thống được trưng bày", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-12", title: "Trao đổi với khách tham quan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-13", title: "Trao đổi với khách tham quan", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-14", title: "Đội ngũ ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-chennai-2026-15", title: "Đội ngũ ECOKlien", eyebrow: "MEDICALL / CHENNAI 2026" },
  { id: "medicall-hyderabad-2025-01", title: "Trao đổi với khách tham quan", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "medicall-hyderabad-2025-02", title: "Trình diễn sản phẩm", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "medicall-hyderabad-2025-03", title: "Gặp gỡ khách tham quan", eyebrow: "MEDICALL / HYDERABAD 2025" },
  { id: "nepal-medical-show-2025-01", title: "Đội ngũ ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2025-02", title: "Trình diễn sản phẩm", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2024-01", title: "Khu vực triển lãm", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-02", title: "Khách tham quan tại gian hàng", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-03", title: "Khách tham quan tại gian hàng", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-04", title: "Gian hàng ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-05", title: "Trình diễn sản phẩm", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-06", title: "Trao đổi với khách tham quan", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-07", title: "Gian hàng ECOKlien", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-08", title: "Khách tham quan tại gian hàng", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-09", title: "Hệ thống được trưng bày", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-10", title: "Trình diễn sản phẩm", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-11", title: "Trình diễn sản phẩm", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "bangkok-medical-expo-2023-01", title: "Gặp gỡ khách tham quan", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-02", title: "Khách tham quan tại gian hàng", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-03", title: "Khách tham quan tại gian hàng", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-04", title: "Trao đổi với khách tham quan", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-05", title: "Khách tham quan tại gian hàng", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "vietnam-medi-pharm-2023-01", title: "Khu gian hàng Ấn Độ", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-02", title: "Gặp gỡ khách tham quan", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-03", title: "Gian hàng ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-04", title: "Gian hàng ECOKlien", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-05", title: "Trình diễn sản phẩm", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-06", title: "Khu gian hàng Ấn Độ", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-07", title: "Trao đổi với khách tham quan", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "ishwmcon-2023-01", title: "Khu vực triển lãm", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-02", title: "Đội ngũ ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-03", title: "Gian hàng ECOKlien", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-04", title: "Trình diễn sản phẩm", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-05", title: "Hệ thống được trưng bày", eyebrow: "ISHWMCON / 2023" },
];

export const galleryVideos: GalleryTranslations["galleryVideos"] = [
  { id: "medicall-chennai-2026-video", title: "Medicall Chennai 2026 — ECOKlien tại kỳ thứ 47", eyebrow: "SỰ KIỆN / MEDICALL CHENNAI 2026", description: "Những điểm nổi bật từ gian hàng ECOKlien tại triển lãm Medicall lần thứ 47 ở Chennai: trình diễn trực tiếp giải pháp xử lý chất thải lỏng y tế cho bệnh viện và phòng xét nghiệm." },
  { id: "medical-expo-new-delhi-2026-video", title: "ECOKlien tại Medical Expo 2026, New Delhi", eyebrow: "SỰ KIỆN / NEW DELHI 2026", description: "Tham quan gian hàng ECOKlien tại Pragati Maidan, New Delhi, giới thiệu giải pháp xử lý chất thải lỏng y tế tại chỗ." },
  { id: "medlab-dubai-2023-video", title: "ECOKlien tại Medlab Middle East 2023, Dubai", eyebrow: "MEDLAB MIDDLE EAST 2023", description: "ECOKlien trình diễn khử trùng điện hóa và xử lý tại nguồn tại Dubai World Trade Centre." },
];

export const galleryCertificates: GalleryTranslations["galleryCertificates"] = [
  { id: "nepal-medical-show-2025-certificate", title: "EEPC India — Nepal Medical Show 2025", eyebrow: "GIẤY CHỨNG NHẬN THAM GIA / 2025" },
  { id: "nepal-medical-show-2024-certificate", title: "EEPC India — Nepal Medical Show 2024", eyebrow: "GIẤY CHỨNG NHẬN THAM GIA / 2024" },
  { id: "east-africa-pharma-lab-expo-2023-certificate", title: "Giấy chứng nhận tham gia", eyebrow: "GIẤY CHỨNG NHẬN THAM GIA / 2023" },
];
