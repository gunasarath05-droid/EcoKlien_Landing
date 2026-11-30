import { defineMessages } from "../messages";

/** Visible UI text on the Videos page (/videos). Video titles/descriptions live in src/data/videos.ts (+ src/data/i18n). */
export const videosMessages = defineMessages(
  {
    meta: {
      title: "Videos & Explainers - EcoKlien | See the Approach. Understand the System.",
      description:
        "Explore visual explainers on ECOKlien's treatment technology, system configurations and on-site applications.",
    },
    hero: {
      breadcrumbHome: "HOME",
      breadcrumbMedia: "MEDIA",
      breadcrumbCurrent: "VIDEO",
      eyebrow: "VIDEO",
      titleLines: ["See the approach.", "Understand the system."],
      description:
        "Explore visual explainers on ECOKlien's treatment technology, system configurations and on-site applications.",
    },
    featured: {
      playAria: "Play video",
      startHere: "START HERE",
      watchVideo: "Watch video",
      openOnYouTube: "Open on YouTube",
    },
    grid: {
      filters: {
        all: "All videos",
        Technology: "Technology",
        Systems: "Systems",
        Applications: "Applications",
      },
      count: (n: string) => `${n} VIDEOS`,
      showingAll: (n: string) => `SHOWING ALL ${n} VIDEOS`,
      watchVideo: "Watch video",
      youtube: "YouTube",
      openOnYouTube: "Open on YouTube",
    },
    modal: {
      defaultTitle: "ECOKlien Video",
      playerTitle: "YouTube video player",
      youtube: "YouTube",
      close: "Close video",
    },
    cta: {
      title: "Go from an overview to your application.",
    },
  },
  {
    meta: {
      title: "Videos y explicaciones - EcoKlien | Vea el enfoque. Comprenda el sistema.",
      description:
        "Explore explicaciones visuales sobre la tecnología de tratamiento, las configuraciones del sistema y las aplicaciones in situ de ECOKlien.",
    },
    hero: {
      breadcrumbHome: "INICIO",
      breadcrumbMedia: "MEDIOS",
      breadcrumbCurrent: "VIDEO",
      eyebrow: "VIDEO",
      titleLines: ["Vea el enfoque.", "Comprenda el sistema."],
      description:
        "Explore explicaciones visuales sobre la tecnología de tratamiento, las configuraciones del sistema y las aplicaciones in situ de ECOKlien.",
    },
    featured: {
      playAria: "Reproducir video",
      startHere: "EMPIECE AQUÍ",
      watchVideo: "Ver video",
      openOnYouTube: "Abrir en YouTube",
    },
    grid: {
      filters: {
        all: "Todos los videos",
        Technology: "Tecnología",
        Systems: "Sistemas",
        Applications: "Aplicaciones",
      },
      count: (n: string) => `${n} VIDEOS`,
      showingAll: (n: string) => `MOSTRANDO LOS ${n} VIDEOS`,
      watchVideo: "Ver video",
      youtube: "YouTube",
      openOnYouTube: "Abrir en YouTube",
    },
    modal: {
      defaultTitle: "Video de ECOKlien",
      playerTitle: "Reproductor de video de YouTube",
      youtube: "YouTube",
      close: "Cerrar video",
    },
    cta: {
      title: "Pase de una visión general a su aplicación.",
    },
  },
  {
    meta: {
      title: "مقاطع الفيديو والشروحات - EcoKlien | شاهدوا النهج. افهموا النظام.",
      description:
        "استكشفوا شروحات مرئية حول تقنية المعالجة لدى ECOKlien وتهيئات النظام والتطبيقات في الموقع.",
    },
    hero: {
      breadcrumbHome: "الرئيسية",
      breadcrumbMedia: "الوسائط",
      breadcrumbCurrent: "الفيديو",
      eyebrow: "الفيديو",
      titleLines: ["شاهدوا النهج.", "افهموا النظام."],
      description:
        "استكشفوا شروحات مرئية حول تقنية المعالجة لدى ECOKlien وتهيئات النظام والتطبيقات في الموقع.",
    },
    featured: {
      playAria: "تشغيل الفيديو",
      startHere: "ابدأ من هنا",
      watchVideo: "مشاهدة الفيديو",
      openOnYouTube: "فتح على YouTube",
    },
    grid: {
      filters: {
        all: "جميع مقاطع الفيديو",
        Technology: "التقنية",
        Systems: "الأنظمة",
        Applications: "التطبيقات",
      },
      count: (n: string) => `مقاطع الفيديو: ${n}`,
      showingAll: (n: string) => `عرض جميع مقاطع الفيديو: ${n}`,
      watchVideo: "مشاهدة الفيديو",
      youtube: "YouTube",
      openOnYouTube: "فتح على YouTube",
    },
    modal: {
      defaultTitle: "فيديو ECOKlien",
      playerTitle: "مشغّل فيديو YouTube",
      youtube: "YouTube",
      close: "إغلاق الفيديو",
    },
    cta: {
      title: "انتقلوا من النظرة العامة إلى تطبيقكم.",
    },
  },
  // th
  {
    meta: {
      title: "วิดีโอและคลิปอธิบาย - EcoKlien | ดูแนวทาง เข้าใจระบบ",
      description:
        "สำรวจวิดีโออธิบายเทคโนโลยีการบำบัด รูปแบบระบบ และการใช้งานภายในสถานที่ของ ECOKlien",
    },
    hero: {
      breadcrumbHome: "หน้าแรก",
      breadcrumbMedia: "สื่อ",
      breadcrumbCurrent: "วิดีโอ",
      eyebrow: "วิดีโอ",
      titleLines: ["ดูแนวทาง", "เข้าใจระบบ"],
      description:
        "สำรวจวิดีโออธิบายเทคโนโลยีการบำบัด รูปแบบระบบ และการใช้งานภายในสถานที่ของ ECOKlien",
    },
    featured: {
      playAria: "เล่นวิดีโอ",
      startHere: "เริ่มที่นี่",
      watchVideo: "ดูวิดีโอ",
      openOnYouTube: "เปิดใน YouTube",
    },
    grid: {
      filters: {
        all: "วิดีโอทั้งหมด",
        Technology: "เทคโนโลยี",
        Systems: "ระบบ",
        Applications: "การใช้งาน",
      },
      count: (n: string) => `${n} วิดีโอ`,
      showingAll: (n: string) => `แสดงวิดีโอทั้งหมด ${n} รายการ`,
      watchVideo: "ดูวิดีโอ",
      youtube: "YouTube",
      openOnYouTube: "เปิดใน YouTube",
    },
    modal: {
      defaultTitle: "วิดีโอ ECOKlien",
      playerTitle: "เครื่องเล่นวิดีโอ YouTube",
      youtube: "YouTube",
      close: "ปิดวิดีโอ",
    },
    cta: {
      title: "จากภาพรวม สู่การใช้งานของคุณ",
    },
  },
  // hi
  {
    meta: {
      title: "वीडियो और व्याख्याएँ - EcoKlien | तरीका देखें। सिस्टम समझें।",
      description:
        "ECOKlien की उपचार प्रौद्योगिकी, सिस्टम कॉन्फ़िगरेशन और ऑन-साइट अनुप्रयोगों पर दृश्य व्याख्याएँ देखें।",
    },
    hero: {
      breadcrumbHome: "होम",
      breadcrumbMedia: "मीडिया",
      breadcrumbCurrent: "वीडियो",
      eyebrow: "वीडियो",
      titleLines: ["तरीका देखें।", "सिस्टम समझें।"],
      description:
        "ECOKlien की उपचार प्रौद्योगिकी, सिस्टम कॉन्फ़िगरेशन और ऑन-साइट अनुप्रयोगों पर दृश्य व्याख्याएँ देखें।",
    },
    featured: {
      playAria: "वीडियो चलाएँ",
      startHere: "यहाँ से शुरू करें",
      watchVideo: "वीडियो देखें",
      openOnYouTube: "YouTube पर खोलें",
    },
    grid: {
      filters: {
        all: "सभी वीडियो",
        Technology: "प्रौद्योगिकी",
        Systems: "सिस्टम",
        Applications: "अनुप्रयोग",
      },
      count: (n: string) => `${n} वीडियो`,
      showingAll: (n: string) => `सभी ${n} वीडियो दिखाए जा रहे हैं`,
      watchVideo: "वीडियो देखें",
      youtube: "YouTube",
      openOnYouTube: "YouTube पर खोलें",
    },
    modal: {
      defaultTitle: "ECOKlien वीडियो",
      playerTitle: "YouTube वीडियो प्लेयर",
      youtube: "YouTube",
      close: "वीडियो बंद करें",
    },
    cta: {
      title: "सामान्य जानकारी से अपने अनुप्रयोग तक पहुँचें।",
    },
  },
  // vi
  {
    meta: {
      title: "Video & Giải thích - EcoKlien | Hiểu phương pháp. Hiểu hệ thống.",
      description:
        "Khám phá các video giải thích về công nghệ xử lý, cấu hình hệ thống và ứng dụng tại chỗ của ECOKlien.",
    },
    hero: {
      breadcrumbHome: "TRANG CHỦ",
      breadcrumbMedia: "TRUYỀN THÔNG",
      breadcrumbCurrent: "VIDEO",
      eyebrow: "VIDEO",
      titleLines: ["Xem phương pháp.", "Hiểu hệ thống."],
      description:
        "Khám phá các video giải thích về công nghệ xử lý, cấu hình hệ thống và ứng dụng tại chỗ của ECOKlien.",
    },
    featured: {
      playAria: "Phát video",
      startHere: "BẮT ĐẦU TẠI ĐÂY",
      watchVideo: "Xem video",
      openOnYouTube: "Mở trên YouTube",
    },
    grid: {
      filters: {
        all: "Tất cả video",
        Technology: "Công nghệ",
        Systems: "Hệ thống",
        Applications: "Ứng dụng",
      },
      count: (n: string) => `${n} VIDEO`,
      showingAll: (n: string) => `ĐANG HIỂN THỊ TẤT CẢ ${n} VIDEO`,
      watchVideo: "Xem video",
      youtube: "YouTube",
      openOnYouTube: "Mở trên YouTube",
    },
    modal: {
      defaultTitle: "Video ECOKlien",
      playerTitle: "Trình phát video YouTube",
      youtube: "YouTube",
      close: "Đóng video",
    },
    cta: {
      title: "Từ tổng quan đến ứng dụng cho cơ sở của bạn.",
    },
  },
  // id
  {
    meta: {
      title: "Video & Penjelasan - EcoKlien | Lihat Pendekatannya. Pahami Sistemnya.",
      description:
        "Jelajahi video penjelasan tentang teknologi pengolahan, konfigurasi sistem, dan aplikasi di lokasi dari ECOKlien.",
    },
    hero: {
      breadcrumbHome: "BERANDA",
      breadcrumbMedia: "MEDIA",
      breadcrumbCurrent: "VIDEO",
      eyebrow: "VIDEO",
      titleLines: ["Lihat pendekatannya.", "Pahami sistemnya."],
      description:
        "Jelajahi video penjelasan tentang teknologi pengolahan, konfigurasi sistem, dan aplikasi di lokasi dari ECOKlien.",
    },
    featured: {
      playAria: "Putar video",
      startHere: "MULAI DI SINI",
      watchVideo: "Tonton video",
      openOnYouTube: "Buka di YouTube",
    },
    grid: {
      filters: {
        all: "Semua video",
        Technology: "Teknologi",
        Systems: "Sistem",
        Applications: "Aplikasi",
      },
      count: (n: string) => `${n} VIDEO`,
      showingAll: (n: string) => `MENAMPILKAN SEMUA ${n} VIDEO`,
      watchVideo: "Tonton video",
      youtube: "YouTube",
      openOnYouTube: "Buka di YouTube",
    },
    modal: {
      defaultTitle: "Video ECOKlien",
      playerTitle: "Pemutar video YouTube",
      youtube: "YouTube",
      close: "Tutup video",
    },
    cta: {
      title: "Dari gambaran umum menuju aplikasi Anda.",
    },
  }
);
