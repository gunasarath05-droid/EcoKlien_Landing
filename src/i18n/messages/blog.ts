import { defineMessages } from "../messages";

/** All fixed UI text on the blog index (/blog) and article pages (/blog/[slug]).
 *  Post titles, excerpts and article bodies live in src/data/blog.ts (+ src/data/i18n/{es,ar}/blog.ts). */
export const blogMessages = defineMessages(
  {
    meta: {
      title: "Blog & Insights - EcoKlien | Clearer Thinking. Better Treatment.",
      description:
        "Ideas and practical perspectives on biomedical liquid waste, electrochemical technology and treatment at the source.",
      articleTitleSuffix: " - EcoKlien Insights",
    },
    breadcrumb: {
      home: "HOME",
      media: "MEDIA",
      blog: "BLOG",
    },
    hero: {
      eyebrow: "BLOG",
      titleLines: ["Clearer thinking.", "Better treatment."],
      description:
        "Ideas and practical perspectives on biomedical liquid waste, electrochemical technology and treatment at the source.",
    },
    featured: {
      eyebrow: "FEATURED INSIGHT",
    },
    readArticle: "Read article",
    grid: {
      title: "From the journal.",
      articleCount: (count: string) => `${count} ARTICLES`,
      filters: {
        all: "All insights",
        Technology: "Technology",
        Applications: "Applications",
        "Facility planning": "Facility planning",
      },
      stripText: "TRENDING ALL ESSENTIALS / EXPLORE THE SYSTEMS TO LEARN MORE",
      discoverPlatforms: "DISCOVER PLATFORMS",
    },
    article: {
      authorLabel: "AUTHOR:",
      author: "ECOKLIEN",
      publishedLabel: "PUBLISHED:",
      heroCaption: "INSIGHT / TREATMENT CLOSER TO THE POINT OF LIQUID WASTE GENERATION",
      onThisPage: "ON THIS PAGE",
      share: "SHARE THIS INSIGHT",
      linkCopied: "Link copied!",
      copyLink: "Copy link",
      calloutLabel: "PERSPECTIVE / IN-SITU",
      tagsLabel: "TAGS:",
      tags: ["ON-SITE TREATMENT", "ELECTROCHEMICAL", "HOSPITALS"],
      backToBlog: "Back to Blog",
    },
    related: {
      title: "Continue the conversation.",
      insightCount: (count: string) => `${count} INSIGHTS`,
    },
  },
  {
    meta: {
      title: "Blog y perspectivas - EcoKlien | Pensamiento más claro. Mejor tratamiento.",
      description:
        "Ideas y perspectivas prácticas sobre los residuos líquidos biomédicos, la tecnología electroquímica y el tratamiento en el origen.",
      articleTitleSuffix: " - Perspectivas de EcoKlien",
    },
    breadcrumb: {
      home: "INICIO",
      media: "MEDIOS",
      blog: "BLOG",
    },
    hero: {
      eyebrow: "BLOG",
      titleLines: ["Pensamiento más claro.", "Mejor tratamiento."],
      description:
        "Ideas y perspectivas prácticas sobre los residuos líquidos biomédicos, la tecnología electroquímica y el tratamiento en el origen.",
    },
    featured: {
      eyebrow: "PERSPECTIVA DESTACADA",
    },
    readArticle: "Leer artículo",
    grid: {
      title: "De la revista.",
      articleCount: (count: string) => `${count} ARTÍCULOS`,
      filters: {
        all: "Todas las perspectivas",
        Technology: "Tecnología",
        Applications: "Aplicaciones",
        "Facility planning": "Planificación de instalaciones",
      },
      stripText: "TENDENCIAS: TODO LO ESENCIAL / EXPLORE LOS SISTEMAS PARA SABER MÁS",
      discoverPlatforms: "DESCUBRA LAS PLATAFORMAS",
    },
    article: {
      authorLabel: "AUTOR:",
      author: "ECOKLIEN",
      publishedLabel: "PUBLICADO:",
      heroCaption: "PERSPECTIVA / TRATAMIENTO MÁS CERCA DEL PUNTO DE GENERACIÓN DE LOS RESIDUOS LÍQUIDOS",
      onThisPage: "EN ESTA PÁGINA",
      share: "COMPARTA ESTA PERSPECTIVA",
      linkCopied: "¡Enlace copiado!",
      copyLink: "Copiar enlace",
      calloutLabel: "PERSPECTIVA / IN SITU",
      tagsLabel: "ETIQUETAS:",
      tags: ["TRATAMIENTO IN SITU", "ELECTROQUÍMICA", "HOSPITALES"],
      backToBlog: "Volver al blog",
    },
    related: {
      title: "Continúe la conversación.",
      insightCount: (count: string) => `${count} PERSPECTIVAS`,
    },
  },
  {
    meta: {
      title: "المدونة والرؤى - EcoKlien | تفكير أوضح. معالجة أفضل.",
      description:
        "أفكار ورؤى عملية حول النفايات الطبية الحيوية السائلة والتقنية الكهروكيميائية والمعالجة عند المصدر.",
      articleTitleSuffix: " - رؤى EcoKlien",
    },
    breadcrumb: {
      home: "الرئيسية",
      media: "الوسائط",
      blog: "المدونة",
    },
    hero: {
      eyebrow: "المدونة",
      titleLines: ["تفكير أوضح.", "معالجة أفضل."],
      description:
        "أفكار ورؤى عملية حول النفايات الطبية الحيوية السائلة والتقنية الكهروكيميائية والمعالجة عند المصدر.",
    },
    featured: {
      eyebrow: "رؤية مميزة",
    },
    readArticle: "اقرأ المقال",
    grid: {
      title: "من مجلتنا.",
      articleCount: (count: string) => `عدد المقالات: ${count}`,
      filters: {
        all: "جميع الرؤى",
        Technology: "التقنية",
        Applications: "التطبيقات",
        "Facility planning": "تخطيط المنشآت",
      },
      stripText: "الأكثر رواجاً: كل الأساسيات / استكشف الأنظمة لمعرفة المزيد",
      discoverPlatforms: "اكتشف المنصات",
    },
    article: {
      authorLabel: "الكاتب:",
      author: "ECOKLIEN",
      publishedLabel: "تاريخ النشر:",
      heroCaption: "رؤية / معالجة أقرب إلى نقطة توليد النفايات السائلة",
      onThisPage: "في هذه الصفحة",
      share: "شارك هذه الرؤية",
      linkCopied: "تم نسخ الرابط!",
      copyLink: "نسخ الرابط",
      calloutLabel: "منظور / في الموقع",
      tagsLabel: "الوسوم:",
      tags: ["المعالجة في الموقع", "كهروكيميائي", "المستشفيات"],
      backToBlog: "العودة إلى المدونة",
    },
    related: {
      title: "تابع الحوار.",
      insightCount: (count: string) => `عدد الرؤى: ${count}`,
    },
  },
  // th
  {
    meta: {
      title: "บล็อกและบทความ - EcoKlien | คิดชัดขึ้น บำบัดได้ดีขึ้น",
      description:
        "แนวคิดและมุมมองเชิงปฏิบัติเกี่ยวกับของเสียเหลวชีวการแพทย์ เทคโนโลยีไฟฟ้าเคมี และการบำบัดที่แหล่งกำเนิด",
      articleTitleSuffix: " - บทความ EcoKlien",
    },
    breadcrumb: {
      home: "หน้าแรก",
      media: "สื่อ",
      blog: "บล็อก",
    },
    hero: {
      eyebrow: "บล็อก",
      titleLines: ["คิดชัดขึ้น", "บำบัดได้ดีขึ้น"],
      description:
        "แนวคิดและมุมมองเชิงปฏิบัติเกี่ยวกับของเสียเหลวชีวการแพทย์ เทคโนโลยีไฟฟ้าเคมี และการบำบัดที่แหล่งกำเนิด",
    },
    featured: {
      eyebrow: "บทความแนะนำ",
    },
    readArticle: "อ่านบทความ",
    grid: {
      title: "จากคลังบทความ",
      articleCount: (count: string) => `${count} บทความ`,
      filters: {
        all: "บทความทั้งหมด",
        Technology: "เทคโนโลยี",
        Applications: "การใช้งาน",
        "Facility planning": "การวางแผนสถานที่",
      },
      stripText: "เรื่องเด่นที่ควรรู้ / สำรวจระบบเพื่อเรียนรู้เพิ่มเติม",
      discoverPlatforms: "สำรวจแพลตฟอร์ม",
    },
    article: {
      authorLabel: "ผู้เขียน:",
      author: "ECOKLIEN",
      publishedLabel: "เผยแพร่:",
      heroCaption: "บทความ / การบำบัดใกล้จุดกำเนิดของเสียเหลวมากขึ้น",
      onThisPage: "ในหน้านี้",
      share: "แชร์บทความนี้",
      linkCopied: "คัดลอกลิงก์แล้ว!",
      copyLink: "คัดลอกลิงก์",
      calloutLabel: "มุมมอง / ณ จุดกำเนิด",
      tagsLabel: "แท็ก:",
      tags: ["การบำบัดในสถานที่", "ไฟฟ้าเคมี", "โรงพยาบาล"],
      backToBlog: "กลับไปที่บล็อก",
    },
    related: {
      title: "อ่านต่อเนื่อง",
      insightCount: (count: string) => `${count} บทความ`,
    },
  },
  // hi
  {
    meta: {
      title: "ब्लॉग और विचार - EcoKlien | स्पष्ट सोच। बेहतर उपचार।",
      description:
        "बायोमेडिकल तरल अपशिष्ट, इलेक्ट्रोकेमिकल प्रौद्योगिकी और स्रोत पर उपचार से जुड़े विचार और व्यावहारिक दृष्टिकोण।",
      articleTitleSuffix: " - EcoKlien विचार",
    },
    breadcrumb: {
      home: "होम",
      media: "मीडिया",
      blog: "ब्लॉग",
    },
    hero: {
      eyebrow: "ब्लॉग",
      titleLines: ["स्पष्ट सोच।", "बेहतर उपचार।"],
      description:
        "बायोमेडिकल तरल अपशिष्ट, इलेक्ट्रोकेमिकल प्रौद्योगिकी और स्रोत पर उपचार से जुड़े विचार और व्यावहारिक दृष्टिकोण।",
    },
    featured: {
      eyebrow: "विशेष लेख",
    },
    readArticle: "लेख पढ़ें",
    grid: {
      title: "हमारे जर्नल से।",
      articleCount: (count: string) => `${count} लेख`,
      filters: {
        all: "सभी लेख",
        Technology: "प्रौद्योगिकी",
        Applications: "अनुप्रयोग",
        "Facility planning": "संस्थान योजना",
      },
      stripText: "सभी ज़रूरी विषय / अधिक जानने के लिए सिस्टम देखें",
      discoverPlatforms: "प्लेटफ़ॉर्म देखें",
    },
    article: {
      authorLabel: "लेखक:",
      author: "ECOKlien",
      publishedLabel: "प्रकाशित:",
      heroCaption: "विचार / तरल अपशिष्ट उत्पन्न होने के स्थान के निकट उपचार",
      onThisPage: "इस पेज पर",
      share: "यह लेख साझा करें",
      linkCopied: "लिंक कॉपी हो गया!",
      copyLink: "लिंक कॉपी करें",
      calloutLabel: "दृष्टिकोण / स्थल पर",
      tagsLabel: "टैग:",
      tags: ["ऑन-साइट उपचार", "इलेक्ट्रोकेमिकल", "अस्पताल"],
      backToBlog: "ब्लॉग पर वापस जाएँ",
    },
    related: {
      title: "चर्चा जारी रखें।",
      insightCount: (count: string) => `${count} लेख`,
    },
  },
  // vi
  {
    meta: {
      title: "Blog & Góc nhìn - EcoKlien | Tư duy rõ ràng hơn. Xử lý tốt hơn.",
      description:
        "Ý tưởng và góc nhìn thực tiễn về chất thải lỏng y tế, công nghệ điện hóa và xử lý tại nguồn.",
      articleTitleSuffix: " - Góc nhìn EcoKlien",
    },
    breadcrumb: {
      home: "TRANG CHỦ",
      media: "TRUYỀN THÔNG",
      blog: "BLOG",
    },
    hero: {
      eyebrow: "BLOG",
      titleLines: ["Tư duy rõ ràng hơn.", "Xử lý tốt hơn."],
      description:
        "Ý tưởng và góc nhìn thực tiễn về chất thải lỏng y tế, công nghệ điện hóa và xử lý tại nguồn.",
    },
    featured: {
      eyebrow: "BÀI VIẾT NỔI BẬT",
    },
    readArticle: "Đọc bài viết",
    grid: {
      title: "Từ chuyên mục của chúng tôi.",
      articleCount: (count: string) => `${count} BÀI VIẾT`,
      filters: {
        all: "Tất cả bài viết",
        Technology: "Công nghệ",
        Applications: "Ứng dụng",
        "Facility planning": "Quy hoạch cơ sở",
      },
      stripText: "XU HƯỚNG VÀ KIẾN THỨC CỐT LÕI / KHÁM PHÁ CÁC HỆ THỐNG ĐỂ TÌM HIỂU THÊM",
      discoverPlatforms: "KHÁM PHÁ NỀN TẢNG",
    },
    article: {
      authorLabel: "TÁC GIẢ:",
      author: "ECOKLIEN",
      publishedLabel: "NGÀY ĐĂNG:",
      heroCaption: "GÓC NHÌN / XỬ LÝ GẦN HƠN VỚI NƠI PHÁT SINH CHẤT THẢI LỎNG",
      onThisPage: "TRÊN TRANG NÀY",
      share: "CHIA SẺ BÀI VIẾT",
      linkCopied: "Đã sao chép liên kết!",
      copyLink: "Sao chép liên kết",
      calloutLabel: "GÓC NHÌN / TẠI CHỖ",
      tagsLabel: "THẺ:",
      tags: ["XỬ LÝ TẠI CHỖ", "ĐIỆN HÓA", "BỆNH VIỆN"],
      backToBlog: "Quay lại Blog",
    },
    related: {
      title: "Tiếp tục khám phá.",
      insightCount: (count: string) => `${count} BÀI VIẾT`,
    },
  },
  // id
  {
    meta: {
      title: "Blog & Wawasan - EcoKlien | Pemikiran Lebih Jernih. Pengolahan Lebih Baik.",
      description:
        "Gagasan dan perspektif praktis seputar limbah cair biomedis, teknologi elektrokimia, dan pengolahan langsung di sumbernya.",
      articleTitleSuffix: " - Wawasan EcoKlien",
    },
    breadcrumb: {
      home: "BERANDA",
      media: "MEDIA",
      blog: "BLOG",
    },
    hero: {
      eyebrow: "BLOG",
      titleLines: ["Pemikiran lebih jernih.", "Pengolahan lebih baik."],
      description:
        "Gagasan dan perspektif praktis seputar limbah cair biomedis, teknologi elektrokimia, dan pengolahan langsung di sumbernya.",
    },
    featured: {
      eyebrow: "WAWASAN PILIHAN",
    },
    readArticle: "Baca artikel",
    grid: {
      title: "Dari jurnal kami.",
      articleCount: (count: string) => `${count} ARTIKEL`,
      filters: {
        all: "Semua wawasan",
        Technology: "Teknologi",
        Applications: "Aplikasi",
        "Facility planning": "Perencanaan fasilitas",
      },
      stripText: "SEMUA YANG PENTING / JELAJAHI SISTEM KAMI UNTUK MENGETAHUI LEBIH LANJUT",
      discoverPlatforms: "TEMUKAN PLATFORM",
    },
    article: {
      authorLabel: "PENULIS:",
      author: "ECOKLIEN",
      publishedLabel: "DITERBITKAN:",
      heroCaption: "WAWASAN / PENGOLAHAN LEBIH DEKAT DENGAN TITIK TIMBULNYA LIMBAH CAIR",
      onThisPage: "DI HALAMAN INI",
      share: "BAGIKAN WAWASAN INI",
      linkCopied: "Tautan disalin!",
      copyLink: "Salin tautan",
      calloutLabel: "PERSPEKTIF / IN-SITU",
      tagsLabel: "TAG:",
      tags: ["PENGOLAHAN DI LOKASI", "ELEKTROKIMIA", "RUMAH SAKIT"],
      backToBlog: "Kembali ke Blog",
    },
    related: {
      title: "Lanjutkan pembahasan.",
      insightCount: (count: string) => `${count} WAWASAN`,
    },
  }
);
