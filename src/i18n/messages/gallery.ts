import { defineMessages } from "../messages";

/**
 * All visible UI text on the photo gallery (/photo-gallery).
 * Gallery content (event titles, photo captions…) lives in src/data/gallery.ts
 * with translations in src/data/i18n/{es,ar}/gallery.ts.
 * Count labels use a "{count}" placeholder; search messages use "{query}".
 */
export const photoGalleryMessages = defineMessages(
  {
    meta: {
      title: "Photo Gallery - EcoKlien | Systems & Facility Environments",
      description:
        "A visual collection of ECOKlien systems and the healthcare and laboratory environments they are designed to serve.",
    },
    hero: {
      breadcrumbHome: "HOME",
      breadcrumbMedia: "MEDIA",
      breadcrumbCurrent: "PHOTO GALLERY",
      eyebrow: "PHOTO GALLERY",
      titleLine1: "Engineering,",
      titleLine2: "in perspective.",
      description:
        "A visual collection of ECOKlien systems and the healthcare and laboratory environments they are designed to serve.",
    },
    grid: {
      allEvents: "All events",
      viewEvent: "View event",
      eventPhotos: "EVENT PHOTOS",
      eventsCount: "{count} EVENTS",
      searchPlaceholder: "Search events, photos...",
      clearSearch: "Clear search",
      photosCount: "{count} PHOTOGRAPHS",
      certificatesCount: "{count} CERTIFICATES",
      videoCount: "{count} VIDEO",
      relatedVideoCount: "{count} RELATED VIDEO",
      videos: "VIDEOS",
      playVideo: "Play video",
      watchOnYoutube: "Watch on YouTube",
      participationCertificates: "PARTICIPATION CERTIFICATES",
      noResults: "No matching events found for “{query}”.",
      noResultsHint: "Try a different keyword or reset the event filter.",
      resetFilters: "Reset filters",
      footerNote:
        "Exhibition photographs, participation certificates and media are documented from ECOKlien's global event attendances and industry showcases.",
    },
    cta: {
      title: "See how ECOKlien could fit your facility.",
    },
  },
  {
    meta: {
      title: "Galería de fotos - EcoKlien | Sistemas y entornos de las instalaciones",
      description:
        "Una colección visual de los sistemas ECOKlien y de los entornos sanitarios y de laboratorio a los que están diseñados para servir.",
    },
    hero: {
      breadcrumbHome: "INICIO",
      breadcrumbMedia: "MEDIOS",
      breadcrumbCurrent: "GALERÍA DE FOTOS",
      eyebrow: "GALERÍA DE FOTOS",
      titleLine1: "Ingeniería,",
      titleLine2: "en perspectiva.",
      description:
        "Una colección visual de los sistemas ECOKlien y de los entornos sanitarios y de laboratorio a los que están diseñados para servir.",
    },
    grid: {
      allEvents: "Todos los eventos",
      viewEvent: "Ver evento",
      eventPhotos: "FOTOS DEL EVENTO",
      eventsCount: "{count} EVENTOS",
      searchPlaceholder: "Buscar eventos, fotos...",
      clearSearch: "Borrar búsqueda",
      photosCount: "{count} FOTOGRAFÍAS",
      certificatesCount: "{count} CERTIFICADOS",
      videoCount: "{count} VIDEO",
      relatedVideoCount: "{count} VIDEO RELACIONADO",
      videos: "VIDEOS",
      playVideo: "Reproducir video",
      watchOnYoutube: "Ver en YouTube",
      participationCertificates: "CERTIFICADOS DE PARTICIPACIÓN",
      noResults: "No se encontraron eventos que coincidan con «{query}».",
      noResultsHint: "Pruebe con otra palabra clave o restablezca el filtro de eventos.",
      resetFilters: "Restablecer filtros",
      footerNote:
        "Las fotografías de exposiciones, los certificados de participación y el material multimedia documentan la asistencia de ECOKlien a eventos internacionales y muestras del sector.",
    },
    cta: {
      title: "Descubra cómo ECOKlien podría adaptarse a su instalación.",
    },
  },
  {
    meta: {
      title: "معرض الصور - EcoKlien | الأنظمة وبيئات المنشآت",
      description:
        "مجموعة مرئية من أنظمة ECOKlien وبيئات الرعاية الصحية والمختبرات التي صُمّمت لخدمتها.",
    },
    hero: {
      breadcrumbHome: "الرئيسية",
      breadcrumbMedia: "الوسائط",
      breadcrumbCurrent: "معرض الصور",
      eyebrow: "معرض الصور",
      titleLine1: "الهندسة،",
      titleLine2: "في سياقها.",
      description:
        "مجموعة مرئية من أنظمة ECOKlien وبيئات الرعاية الصحية والمختبرات التي صُمّمت لخدمتها.",
    },
    grid: {
      allEvents: "جميع الفعاليات",
      viewEvent: "عرض الفعالية",
      eventPhotos: "صور الفعالية",
      eventsCount: "{count} فعاليات",
      searchPlaceholder: "ابحث في الفعاليات والصور...",
      clearSearch: "مسح البحث",
      photosCount: "الصور: {count}",
      certificatesCount: "الشهادات: {count}",
      videoCount: "الفيديو: {count}",
      relatedVideoCount: "مقاطع الفيديو ذات الصلة: {count}",
      videos: "مقاطع الفيديو",
      playVideo: "تشغيل الفيديو",
      watchOnYoutube: "المشاهدة على YouTube",
      participationCertificates: "شهادات المشاركة",
      noResults: "لم يتم العثور على فعاليات مطابقة لـ «{query}».",
      noResultsHint: "جرّب كلمة مفتاحية مختلفة أو أعد ضبط عامل تصفية الفعاليات.",
      resetFilters: "إعادة ضبط عوامل التصفية",
      footerNote:
        "وُثّقت صور المعارض وشهادات المشاركة والمواد الإعلامية من مشاركات ECOKlien في الفعاليات العالمية ومعارض القطاع.",
    },
    cta: {
      title: "اكتشف كيف يمكن أن يتلاءم ECOKlien مع منشأتك.",
    },
  },
  // th
  {
    meta: {
      title: "แกลเลอรีภาพ - EcoKlien | ระบบและสภาพแวดล้อมการใช้งาน",
      description:
        "รวมภาพระบบของ ECOKlien และสภาพแวดล้อมด้านการแพทย์และห้องปฏิบัติการที่ระบบออกแบบมาเพื่อรองรับ",
    },
    hero: {
      breadcrumbHome: "หน้าแรก",
      breadcrumbMedia: "สื่อ",
      breadcrumbCurrent: "แกลเลอรีภาพ",
      eyebrow: "แกลเลอรีภาพ",
      titleLine1: "งานวิศวกรรม",
      titleLine2: "ในอีกมุมมอง",
      description:
        "รวมภาพระบบของ ECOKlien และสภาพแวดล้อมด้านการแพทย์และห้องปฏิบัติการที่ระบบออกแบบมาเพื่อรองรับ",
    },
    grid: {
      allEvents: "กิจกรรมทั้งหมด",
      viewEvent: "ดูกิจกรรม",
      eventPhotos: "ภาพกิจกรรม",
      eventsCount: "{count} กิจกรรม",
      searchPlaceholder: "ค้นหากิจกรรม ภาพ...",
      clearSearch: "ล้างการค้นหา",
      photosCount: "{count} ภาพ",
      certificatesCount: "{count} ใบรับรอง",
      videoCount: "{count} วิดีโอ",
      relatedVideoCount: "{count} วิดีโอที่เกี่ยวข้อง",
      videos: "วิดีโอ",
      playVideo: "เล่นวิดีโอ",
      watchOnYoutube: "ดูบน YouTube",
      participationCertificates: "ใบรับรองการเข้าร่วม",
      noResults: "ไม่พบกิจกรรมที่ตรงกับ “{query}”",
      noResultsHint: "ลองใช้คำค้นอื่น หรือรีเซ็ตตัวกรองกิจกรรม",
      resetFilters: "รีเซ็ตตัวกรอง",
      footerNote:
        "ภาพนิทรรศการ ใบรับรองการเข้าร่วม และสื่อต่าง ๆ บันทึกจากการเข้าร่วมงานระดับโลกและงานแสดงสินค้าในอุตสาหกรรมของ ECOKlien",
    },
    cta: {
      title: "ดูว่า ECOKlien เหมาะกับสถานที่ของคุณอย่างไร",
    },
  },
  // hi
  {
    meta: {
      title: "फ़ोटो गैलरी - EcoKlien | सिस्टम और संस्थान परिवेश",
      description:
        "ECOKlien सिस्टम और उन स्वास्थ्य सेवा व प्रयोगशाला परिवेशों का दृश्य संग्रह, जिनके लिए इन्हें बनाया गया है।",
    },
    hero: {
      breadcrumbHome: "होम",
      breadcrumbMedia: "मीडिया",
      breadcrumbCurrent: "फ़ोटो गैलरी",
      eyebrow: "फ़ोटो गैलरी",
      titleLine1: "इंजीनियरिंग,",
      titleLine2: "एक नए नज़रिए से।",
      description:
        "ECOKlien सिस्टम और उन स्वास्थ्य सेवा व प्रयोगशाला परिवेशों का दृश्य संग्रह, जिनके लिए इन्हें बनाया गया है।",
    },
    grid: {
      allEvents: "सभी कार्यक्रम",
      viewEvent: "कार्यक्रम देखें",
      eventPhotos: "कार्यक्रम की फ़ोटो",
      eventsCount: "{count} कार्यक्रम",
      searchPlaceholder: "कार्यक्रम, फ़ोटो खोजें...",
      clearSearch: "खोज साफ़ करें",
      photosCount: "{count} फ़ोटो",
      certificatesCount: "{count} प्रमाणपत्र",
      videoCount: "{count} वीडियो",
      relatedVideoCount: "{count} संबंधित वीडियो",
      videos: "वीडियो",
      playVideo: "वीडियो चलाएँ",
      watchOnYoutube: "YouTube पर देखें",
      participationCertificates: "भागीदारी प्रमाणपत्र",
      noResults: "“{query}” से मेल खाता कोई कार्यक्रम नहीं मिला।",
      noResultsHint: "कोई दूसरा कीवर्ड आज़माएँ या कार्यक्रम फ़िल्टर रीसेट करें।",
      resetFilters: "फ़िल्टर रीसेट करें",
      footerNote:
        "प्रदर्शनी की फ़ोटो, भागीदारी प्रमाणपत्र और मीडिया ECOKlien के वैश्विक कार्यक्रमों और उद्योग प्रदर्शनियों में भागीदारी से लिए गए हैं।",
    },
    cta: {
      title: "देखें कि ECOKlien आपके संस्थान में कैसे उपयुक्त हो सकता है।",
    },
  },
  // vi
  {
    meta: {
      title: "Thư viện ảnh - EcoKlien | Hệ thống & Môi trường cơ sở",
      description:
        "Bộ sưu tập hình ảnh về các hệ thống ECOKlien cùng những môi trường y tế và phòng xét nghiệm mà chúng được thiết kế để phục vụ.",
    },
    hero: {
      breadcrumbHome: "TRANG CHỦ",
      breadcrumbMedia: "TRUYỀN THÔNG",
      breadcrumbCurrent: "THƯ VIỆN ẢNH",
      eyebrow: "THƯ VIỆN ẢNH",
      titleLine1: "Kỹ thuật,",
      titleLine2: "qua từng góc nhìn.",
      description:
        "Bộ sưu tập hình ảnh về các hệ thống ECOKlien cùng những môi trường y tế và phòng xét nghiệm mà chúng được thiết kế để phục vụ.",
    },
    grid: {
      allEvents: "Tất cả sự kiện",
      viewEvent: "Xem sự kiện",
      eventPhotos: "ẢNH SỰ KIỆN",
      eventsCount: "{count} SỰ KIỆN",
      searchPlaceholder: "Tìm sự kiện, hình ảnh...",
      clearSearch: "Xóa tìm kiếm",
      photosCount: "{count} HÌNH ẢNH",
      certificatesCount: "{count} CHỨNG NHẬN",
      videoCount: "{count} VIDEO",
      relatedVideoCount: "{count} VIDEO LIÊN QUAN",
      videos: "VIDEO",
      playVideo: "Phát video",
      watchOnYoutube: "Xem trên YouTube",
      participationCertificates: "CHỨNG NHẬN THAM GIA",
      noResults: "Không tìm thấy sự kiện nào phù hợp với “{query}”.",
      noResultsHint: "Hãy thử từ khóa khác hoặc đặt lại bộ lọc sự kiện.",
      resetFilters: "Đặt lại bộ lọc",
      footerNote:
        "Hình ảnh triển lãm, chứng nhận tham gia và tư liệu truyền thông được ghi lại từ các sự kiện toàn cầu và triển lãm ngành mà ECOKlien đã tham dự.",
    },
    cta: {
      title: "Tìm hiểu ECOKlien có thể phù hợp với cơ sở của bạn như thế nào.",
    },
  },
  // id
  {
    meta: {
      title: "Galeri Foto - EcoKlien | Sistem & Lingkungan Fasilitas",
      description:
        "Kumpulan visual sistem ECOKlien serta lingkungan layanan kesehatan dan laboratorium yang dilayaninya.",
    },
    hero: {
      breadcrumbHome: "BERANDA",
      breadcrumbMedia: "MEDIA",
      breadcrumbCurrent: "GALERI FOTO",
      eyebrow: "GALERI FOTO",
      titleLine1: "Rekayasa,",
      titleLine2: "dalam perspektif.",
      description:
        "Kumpulan visual sistem ECOKlien serta lingkungan layanan kesehatan dan laboratorium yang dilayaninya.",
    },
    grid: {
      allEvents: "Semua acara",
      viewEvent: "Lihat acara",
      eventPhotos: "FOTO ACARA",
      eventsCount: "{count} ACARA",
      searchPlaceholder: "Cari acara, foto...",
      clearSearch: "Hapus pencarian",
      photosCount: "{count} FOTO",
      certificatesCount: "{count} SERTIFIKAT",
      videoCount: "{count} VIDEO",
      relatedVideoCount: "{count} VIDEO TERKAIT",
      videos: "VIDEO",
      playVideo: "Putar video",
      watchOnYoutube: "Tonton di YouTube",
      participationCertificates: "SERTIFIKAT PARTISIPASI",
      noResults: "Tidak ada acara yang cocok dengan “{query}”.",
      noResultsHint: "Coba kata kunci lain atau atur ulang filter acara.",
      resetFilters: "Atur ulang filter",
      footerNote:
        "Foto pameran, sertifikat partisipasi, dan media ini didokumentasikan dari keikutsertaan ECOKlien dalam berbagai acara global dan pameran industri.",
    },
    cta: {
      title: "Lihat bagaimana ECOKlien dapat sesuai dengan fasilitas Anda.",
    },
  }
);

/** All visible UI text on the product gallery (/product-gallery). */
export const productGalleryMessages = defineMessages(
  {
    meta: {
      title: "Product Gallery - EcoKlien | System Configurations & Models",
      description:
        "Explore ECOKlien's electrochemical systems, from point-of-source biomedical liquid waste treatment to hospital effluent treatment.",
    },
    hero: {
      breadcrumbHome: "HOME",
      breadcrumbMedia: "MEDIA",
      breadcrumbCurrent: "PRODUCT GALLERY",
      eyebrow: "PRODUCT GALLERY",
      titleLine1: "One platform.",
      titleLine2: "A closer look.",
      description:
        "Explore ECOKlien's electrochemical systems, from point-of-source biomedical liquid waste treatment to hospital effluent treatment.",
    },
    grid: {
      allProducts: "All products",
      designedFor: "DESIGNED FOR",
      viewPhotos: "View photos",
      productPhotos: "PRODUCT PHOTOS",
      cardsNote: "Product imagery illustrates the system range. The appropriate configuration is discussed around wastewater source, composition, volume and facility requirements.",
      searchPlaceholder: "Search views, angles...",
      clearSearch: "Clear search",
      systemViewsCount: "{count} SYSTEM VIEWS",
      configurationsCount: "{count} CONFIGURATIONS",
      viewSpecs: "View system specs",
      noResults: "No matching system views found for “{query}”.",
      noResultsHint: "Try a different keyword or reset the product filter.",
      resetFilters: "Reset filters",
      footerNote:
        "Product imagery showcases authentic architectural views, internal reactors, front panels, and plumbing connections of ECOKlien's modular wastewater treatment systems.",
    },
    tech: {
      eyebrow: "ENGINEERED FOR YOUR FACILITY",
      titleLine1: "Serious technology.",
      titleLine2: "Practical proportions.",
      description: "A compact, modular and plug-and-play approach to treatment within the facility.",
      familyAlt: "ECOKlien System Family",
      familyBadge: "ECOKlien / SYSTEM FAMILY",
      familyCaption: "A SHARED ELECTROCHEMICAL TREATMENT APPROACH",
      sinkAlt: "Point of Source Collection Sink",
      sinkCaption: "POINT-OF-SOURCE / LIQUID WASTE COLLECTION",
      features: {
        compact: {
          title: "Compact footprint",
          description: "Space-conscious engineering for treatment closer to generation.",
        },
        modular: {
          title: "Modular configuration",
          description: "An approach shaped around your facility's treatment needs.",
        },
        plugAndPlay: {
          title: "Plug-and-play design",
          description: "Making on-site biomedical liquid waste treatment more practical.",
        },
      },
    },
    cta: {
      title: "Which configuration fits your facility?",
    },
  },
  {
    meta: {
      title: "Galería de productos - EcoKlien | Configuraciones y modelos de sistemas",
      description:
        "Explore los sistemas electroquímicos de ECOKlien, desde el tratamiento de residuos líquidos biomédicos en el punto de origen hasta el tratamiento de efluentes hospitalarios.",
    },
    hero: {
      breadcrumbHome: "INICIO",
      breadcrumbMedia: "MEDIOS",
      breadcrumbCurrent: "GALERÍA DE PRODUCTOS",
      eyebrow: "GALERÍA DE PRODUCTOS",
      titleLine1: "Una plataforma.",
      titleLine2: "Una mirada más cercana.",
      description:
        "Explore los sistemas electroquímicos de ECOKlien, desde el tratamiento de residuos líquidos biomédicos en el punto de origen hasta el tratamiento de efluentes hospitalarios.",
    },
    grid: {
      allProducts: "Todos los productos",
      designedFor: "DISEÑADO PARA",
      viewPhotos: "Ver fotos",
      productPhotos: "FOTOS DEL PRODUCTO",
      cardsNote: "Las imágenes de los productos ilustran la gama de sistemas. La configuración adecuada se define en función del origen, la composición y el volumen de las aguas residuales y de los requisitos de la instalación.",
      searchPlaceholder: "Buscar vistas, ángulos...",
      clearSearch: "Borrar búsqueda",
      systemViewsCount: "{count} VISTAS DEL SISTEMA",
      configurationsCount: "{count} CONFIGURACIONES",
      viewSpecs: "Ver especificaciones del sistema",
      noResults: "No se encontraron vistas del sistema que coincidan con «{query}».",
      noResultsHint: "Pruebe con otra palabra clave o restablezca el filtro de productos.",
      resetFilters: "Restablecer filtros",
      footerNote:
        "Las imágenes de los productos muestran vistas arquitectónicas reales, reactores internos, paneles frontales y conexiones de tuberías de los sistemas modulares de tratamiento de aguas residuales de ECOKlien.",
    },
    tech: {
      eyebrow: "DISEÑADO PARA SU INSTALACIÓN",
      titleLine1: "Tecnología seria.",
      titleLine2: "Proporciones prácticas.",
      description:
        "Un enfoque compacto, modular y plug-and-play (listo para usar) para el tratamiento dentro de la instalación.",
      familyAlt: "Familia de sistemas ECOKlien",
      familyBadge: "ECOKlien / FAMILIA DE SISTEMAS",
      familyCaption: "UN ENFOQUE DE TRATAMIENTO ELECTROQUÍMICO COMÚN",
      sinkAlt: "Lavabo de recolección en el punto de origen",
      sinkCaption: "PUNTO DE ORIGEN / RECOLECCIÓN DE RESIDUOS LÍQUIDOS",
      features: {
        compact: {
          title: "Tamaño compacto",
          description: "Ingeniería que optimiza el espacio para tratar más cerca del punto de generación.",
        },
        modular: {
          title: "Configuración modular",
          description: "Un enfoque adaptado a las necesidades de tratamiento de su instalación.",
        },
        plugAndPlay: {
          title: "Diseño plug-and-play",
          description: "Hace más práctico el tratamiento in situ de residuos líquidos biomédicos.",
        },
      },
    },
    cta: {
      title: "¿Qué configuración se adapta a su instalación?",
    },
  },
  {
    meta: {
      title: "معرض المنتجات - EcoKlien | تهيئات الأنظمة وطرازاتها",
      description:
        "استكشف أنظمة ECOKlien الكهروكيميائية، بدءًا من معالجة النفايات الطبية الحيوية السائلة عند نقطة المصدر وصولًا إلى معالجة مياه الصرف في المستشفيات.",
    },
    hero: {
      breadcrumbHome: "الرئيسية",
      breadcrumbMedia: "الوسائط",
      breadcrumbCurrent: "معرض المنتجات",
      eyebrow: "معرض المنتجات",
      titleLine1: "منصة واحدة.",
      titleLine2: "نظرة أقرب.",
      description:
        "استكشف أنظمة ECOKlien الكهروكيميائية، بدءًا من معالجة النفايات الطبية الحيوية السائلة عند نقطة المصدر وصولًا إلى معالجة مياه الصرف في المستشفيات.",
    },
    grid: {
      allProducts: "جميع المنتجات",
      designedFor: "مصمَّم لـ",
      viewPhotos: "عرض الصور",
      productPhotos: "صور المنتج",
      cardsNote: "توضّح صور المنتجات مجموعة الأنظمة. ويُناقَش التكوين المناسب وفقًا لمصدر مياه الصرف وتركيبها وحجمها ومتطلبات المنشأة.",
      searchPlaceholder: "ابحث في المناظر والزوايا...",
      clearSearch: "مسح البحث",
      systemViewsCount: "مناظر النظام: {count}",
      configurationsCount: "التهيئات: {count}",
      viewSpecs: "عرض مواصفات النظام",
      noResults: "لم يتم العثور على مناظر للنظام مطابقة لـ «{query}».",
      noResultsHint: "جرّب كلمة مفتاحية مختلفة أو أعد ضبط عامل تصفية المنتجات.",
      resetFilters: "إعادة ضبط عوامل التصفية",
      footerNote:
        "تعرض صور المنتجات مناظر معمارية حقيقية والمفاعلات الداخلية واللوحات الأمامية وتوصيلات السباكة لأنظمة ECOKlien المعيارية لمعالجة مياه الصرف.",
    },
    tech: {
      eyebrow: "هندسة مصمّمة لمنشأتك",
      titleLine1: "تقنية جادّة.",
      titleLine2: "أبعاد عملية.",
      description: "نهج مدمج ومعياري وجاهز للتشغيل الفوري (plug-and-play) للمعالجة داخل المنشأة.",
      familyAlt: "عائلة أنظمة ECOKlien",
      familyBadge: "ECOKlien / عائلة الأنظمة",
      familyCaption: "نهج مشترك للمعالجة الكهروكيميائية",
      sinkAlt: "حوض التجميع عند نقطة المصدر",
      sinkCaption: "نقطة المصدر / تجميع النفايات السائلة",
      features: {
        compact: {
          title: "حيّز صغير",
          description: "هندسة موفّرة للمساحة لمعالجة أقرب إلى مكان توليد النفايات.",
        },
        modular: {
          title: "تهيئة معيارية",
          description: "نهج مصمّم وفق احتياجات المعالجة في منشأتك.",
        },
        plugAndPlay: {
          title: "تصميم جاهز للتشغيل الفوري",
          description: "يجعل معالجة النفايات الطبية الحيوية السائلة في الموقع أكثر عملية.",
        },
      },
    },
    cta: {
      title: "ما التهيئة المناسبة لمنشأتك؟",
    },
  },
  // th
  {
    meta: {
      title: "แกลเลอรีผลิตภัณฑ์ - EcoKlien | รูปแบบระบบและรุ่น",
      description:
        "สำรวจระบบไฟฟ้าเคมีของ ECOKlien ตั้งแต่การบำบัดของเสียเหลวชีวการแพทย์ ณ แหล่งกำเนิด ไปจนถึงการบำบัดน้ำทิ้งโรงพยาบาล",
    },
    hero: {
      breadcrumbHome: "หน้าแรก",
      breadcrumbMedia: "สื่อ",
      breadcrumbCurrent: "แกลเลอรีผลิตภัณฑ์",
      eyebrow: "แกลเลอรีผลิตภัณฑ์",
      titleLine1: "หนึ่งแพลตฟอร์ม",
      titleLine2: "มองให้ใกล้ขึ้น",
      description:
        "สำรวจระบบไฟฟ้าเคมีของ ECOKlien ตั้งแต่การบำบัดของเสียเหลวชีวการแพทย์ ณ แหล่งกำเนิด ไปจนถึงการบำบัดน้ำทิ้งโรงพยาบาล",
    },
    grid: {
      allProducts: "ผลิตภัณฑ์ทั้งหมด",
      designedFor: "ออกแบบมาสำหรับ",
      viewPhotos: "ดูภาพ",
      productPhotos: "ภาพผลิตภัณฑ์",
      cardsNote: "ภาพผลิตภัณฑ์แสดงให้เห็นกลุ่มระบบโดยรวม รูปแบบที่เหมาะสมจะพิจารณาตามแหล่งที่มา องค์ประกอบ และปริมาณของน้ำเสีย รวมถึงข้อกำหนดของสถานที่",
      searchPlaceholder: "ค้นหามุมมอง มุมภาพ...",
      clearSearch: "ล้างการค้นหา",
      systemViewsCount: "{count} มุมมองระบบ",
      configurationsCount: "{count} รูปแบบ",
      viewSpecs: "ดูข้อมูลจำเพาะของระบบ",
      noResults: "ไม่พบมุมมองระบบที่ตรงกับ “{query}”",
      noResultsHint: "ลองใช้คำค้นอื่น หรือรีเซ็ตตัวกรองผลิตภัณฑ์",
      resetFilters: "รีเซ็ตตัวกรอง",
      footerNote:
        "ภาพผลิตภัณฑ์แสดงมุมมองจริงของโครงสร้าง เครื่องปฏิกรณ์ภายใน แผงด้านหน้า และการเชื่อมต่อท่อของระบบบำบัดน้ำเสียแบบโมดูลาร์ของ ECOKlien",
    },
    tech: {
      eyebrow: "ออกแบบเพื่อสถานที่ของคุณ",
      titleLine1: "เทคโนโลยีจริงจัง",
      titleLine2: "ขนาดใช้งานได้จริง",
      description: "แนวทางการบำบัดภายในสถานที่ที่กะทัดรัด เป็นโมดูลาร์ และติดตั้งพร้อมใช้งาน",
      familyAlt: "กลุ่มระบบ ECOKlien",
      familyBadge: "ECOKlien / กลุ่มระบบ",
      familyCaption: "แนวทางการบำบัดด้วยไฟฟ้าเคมีร่วมกัน",
      sinkAlt: "อ่างรวบรวม ณ แหล่งกำเนิด",
      sinkCaption: "ณ แหล่งกำเนิด / การรวบรวมของเสียเหลว",
      features: {
        compact: {
          title: "ขนาดกะทัดรัด",
          description: "ออกแบบอย่างประหยัดพื้นที่ เพื่อการบำบัดที่ใกล้จุดกำเนิดมากขึ้น",
        },
        modular: {
          title: "รูปแบบโมดูลาร์",
          description: "แนวทางที่ปรับให้เข้ากับความต้องการด้านการบำบัดของสถานที่ของคุณ",
        },
        plugAndPlay: {
          title: "ติดตั้งพร้อมใช้งาน",
          description: "ทำให้การบำบัดของเสียเหลวชีวการแพทย์ภายในสถานที่เป็นเรื่องที่ทำได้จริงมากขึ้น",
        },
      },
    },
    cta: {
      title: "รูปแบบใดเหมาะกับสถานที่ของคุณ?",
    },
  },
  // hi
  {
    meta: {
      title: "उत्पाद गैलरी - EcoKlien | सिस्टम कॉन्फ़िगरेशन और मॉडल",
      description:
        "स्रोत पर बायोमेडिकल तरल अपशिष्ट उपचार से लेकर अस्पताल एफ्लुएंट उपचार तक, ECOKlien के इलेक्ट्रोकेमिकल सिस्टम देखें।",
    },
    hero: {
      breadcrumbHome: "होम",
      breadcrumbMedia: "मीडिया",
      breadcrumbCurrent: "उत्पाद गैलरी",
      eyebrow: "उत्पाद गैलरी",
      titleLine1: "एक प्लेटफ़ॉर्म।",
      titleLine2: "क़रीब से एक नज़र।",
      description:
        "स्रोत पर बायोमेडिकल तरल अपशिष्ट उपचार से लेकर अस्पताल एफ्लुएंट उपचार तक, ECOKlien के इलेक्ट्रोकेमिकल सिस्टम देखें।",
    },
    grid: {
      allProducts: "सभी उत्पाद",
      designedFor: "किसके लिए बना",
      viewPhotos: "फ़ोटो देखें",
      productPhotos: "उत्पाद की फ़ोटो",
      cardsNote: "उत्पाद चित्र सिस्टम की रेंज दर्शाते हैं। उपयुक्त कॉन्फ़िगरेशन अपशिष्ट जल के स्रोत, संरचना, मात्रा और संस्थान की आवश्यकताओं के आधार पर तय किया जाता है।",
      searchPlaceholder: "दृश्य, कोण खोजें...",
      clearSearch: "खोज साफ़ करें",
      systemViewsCount: "{count} सिस्टम दृश्य",
      configurationsCount: "{count} कॉन्फ़िगरेशन",
      viewSpecs: "सिस्टम विनिर्देश देखें",
      noResults: "“{query}” से मेल खाता कोई सिस्टम दृश्य नहीं मिला।",
      noResultsHint: "कोई दूसरा कीवर्ड आज़माएँ या उत्पाद फ़िल्टर रीसेट करें।",
      resetFilters: "फ़िल्टर रीसेट करें",
      footerNote:
        "उत्पाद चित्रों में ECOKlien के मॉड्यूलर अपशिष्ट जल उपचार सिस्टम के वास्तविक बाहरी दृश्य, आंतरिक रिएक्टर, फ्रंट पैनल और प्लंबिंग कनेक्शन दिखाए गए हैं।",
    },
    tech: {
      eyebrow: "आपके संस्थान के लिए इंजीनियर किया गया",
      titleLine1: "गंभीर प्रौद्योगिकी।",
      titleLine2: "व्यावहारिक आकार।",
      description: "संस्थान के भीतर उपचार के लिए एक कॉम्पैक्ट, मॉड्यूलर और प्लग-एंड-प्ले तरीका।",
      familyAlt: "ECOKlien सिस्टम श्रृंखला",
      familyBadge: "ECOKlien / सिस्टम श्रृंखला",
      familyCaption: "एक साझा इलेक्ट्रोकेमिकल उपचार पद्धति",
      sinkAlt: "स्रोत पर संग्रहण सिंक",
      sinkCaption: "स्रोत पर / तरल अपशिष्ट संग्रहण",
      features: {
        compact: {
          title: "कॉम्पैक्ट आकार",
          description: "अपशिष्ट उत्पन्न होने के स्थान के निकट उपचार के लिए कम जगह घेरने वाली इंजीनियरिंग।",
        },
        modular: {
          title: "मॉड्यूलर कॉन्फ़िगरेशन",
          description: "आपके संस्थान की उपचार आवश्यकताओं के अनुसार ढला तरीका।",
        },
        plugAndPlay: {
          title: "प्लग-एंड-प्ले डिज़ाइन",
          description: "ऑन-साइट बायोमेडिकल तरल अपशिष्ट उपचार को अधिक व्यावहारिक बनाता है।",
        },
      },
    },
    cta: {
      title: "आपके संस्थान के लिए कौन-सा कॉन्फ़िगरेशन उपयुक्त है?",
    },
  },
  // vi
  {
    meta: {
      title: "Thư viện sản phẩm - EcoKlien | Cấu hình & Mẫu hệ thống",
      description:
        "Khám phá các hệ thống điện hóa của ECOKlien, từ xử lý chất thải lỏng y tế tại nguồn đến xử lý nước thải bệnh viện.",
    },
    hero: {
      breadcrumbHome: "TRANG CHỦ",
      breadcrumbMedia: "TRUYỀN THÔNG",
      breadcrumbCurrent: "THƯ VIỆN SẢN PHẨM",
      eyebrow: "THƯ VIỆN SẢN PHẨM",
      titleLine1: "Một nền tảng.",
      titleLine2: "Cận cảnh chi tiết.",
      description:
        "Khám phá các hệ thống điện hóa của ECOKlien, từ xử lý chất thải lỏng y tế tại nguồn đến xử lý nước thải bệnh viện.",
    },
    grid: {
      allProducts: "Tất cả sản phẩm",
      designedFor: "THIẾT KẾ CHO",
      viewPhotos: "Xem ảnh",
      productPhotos: "ẢNH SẢN PHẨM",
      cardsNote: "Hình ảnh sản phẩm minh họa dải hệ thống. Cấu hình phù hợp sẽ được trao đổi dựa trên nguồn nước thải, thành phần, lưu lượng và yêu cầu của cơ sở.",
      searchPlaceholder: "Tìm góc nhìn, góc chụp...",
      clearSearch: "Xóa tìm kiếm",
      systemViewsCount: "{count} GÓC NHÌN HỆ THỐNG",
      configurationsCount: "{count} CẤU HÌNH",
      viewSpecs: "Xem thông số hệ thống",
      noResults: "Không tìm thấy góc nhìn hệ thống nào phù hợp với “{query}”.",
      noResultsHint: "Hãy thử từ khóa khác hoặc đặt lại bộ lọc sản phẩm.",
      resetFilters: "Đặt lại bộ lọc",
      footerNote:
        "Hình ảnh sản phẩm thể hiện chân thực kiến trúc tổng thể, lò phản ứng bên trong, bảng điều khiển phía trước và các đầu nối đường ống của hệ thống xử lý nước thải dạng module ECOKlien.",
    },
    tech: {
      eyebrow: "THIẾT KẾ CHO CƠ SỞ CỦA BẠN",
      titleLine1: "Công nghệ nghiêm túc.",
      titleLine2: "Kích thước thực tế.",
      description: "Giải pháp xử lý ngay trong cơ sở: nhỏ gọn, dạng module và lắp đặt là chạy.",
      familyAlt: "Dòng hệ thống ECOKlien",
      familyBadge: "ECOKlien / DÒNG HỆ THỐNG",
      familyCaption: "CHUNG MỘT PHƯƠNG PHÁP XỬ LÝ ĐIỆN HÓA",
      sinkAlt: "Bồn thu gom tại nguồn",
      sinkCaption: "TẠI NGUỒN / THU GOM CHẤT THẢI LỎNG",
      features: {
        compact: {
          title: "Thiết kế nhỏ gọn",
          description: "Kỹ thuật tối ưu không gian, đưa việc xử lý đến gần nơi phát sinh hơn.",
        },
        modular: {
          title: "Cấu hình dạng module",
          description: "Giải pháp được điều chỉnh theo nhu cầu xử lý của cơ sở bạn.",
        },
        plugAndPlay: {
          title: "Lắp đặt là chạy",
          description: "Giúp việc xử lý chất thải lỏng y tế tại chỗ trở nên thiết thực hơn.",
        },
      },
    },
    cta: {
      title: "Cấu hình nào phù hợp với cơ sở của bạn?",
    },
  },
  // id
  {
    meta: {
      title: "Galeri Produk - EcoKlien | Konfigurasi & Model Sistem",
      description:
        "Jelajahi sistem elektrokimia ECOKlien, mulai dari pengolahan limbah cair biomedis di titik sumber hingga pengolahan efluen rumah sakit.",
    },
    hero: {
      breadcrumbHome: "BERANDA",
      breadcrumbMedia: "MEDIA",
      breadcrumbCurrent: "GALERI PRODUK",
      eyebrow: "GALERI PRODUK",
      titleLine1: "Satu platform.",
      titleLine2: "Lihat lebih dekat.",
      description:
        "Jelajahi sistem elektrokimia ECOKlien, mulai dari pengolahan limbah cair biomedis di titik sumber hingga pengolahan efluen rumah sakit.",
    },
    grid: {
      allProducts: "Semua produk",
      designedFor: "DIRANCANG UNTUK",
      viewPhotos: "Lihat foto",
      productPhotos: "FOTO PRODUK",
      cardsNote: "Gambar produk menggambarkan rangkaian sistem. Konfigurasi yang tepat dibahas berdasarkan sumber, komposisi, dan volume air limbah serta kebutuhan fasilitas.",
      searchPlaceholder: "Cari tampilan, sudut...",
      clearSearch: "Hapus pencarian",
      systemViewsCount: "{count} TAMPILAN SISTEM",
      configurationsCount: "{count} KONFIGURASI",
      viewSpecs: "Lihat spesifikasi sistem",
      noResults: "Tidak ada tampilan sistem yang cocok dengan “{query}”.",
      noResultsHint: "Coba kata kunci lain atau atur ulang filter produk.",
      resetFilters: "Atur ulang filter",
      footerNote:
        "Gambar produk menampilkan tampilan arsitektural asli, reaktor internal, panel depan, dan sambungan perpipaan dari sistem pengolahan air limbah modular ECOKlien.",
    },
    tech: {
      eyebrow: "DIREKAYASA UNTUK FASILITAS ANDA",
      titleLine1: "Teknologi serius.",
      titleLine2: "Ukuran yang praktis.",
      description: "Pendekatan pengolahan yang ringkas, modular, dan plug-and-play di dalam fasilitas.",
      familyAlt: "Keluarga Sistem ECOKlien",
      familyBadge: "ECOKlien / KELUARGA SISTEM",
      familyCaption: "SATU PENDEKATAN PENGOLAHAN ELEKTROKIMIA YANG SAMA",
      sinkAlt: "Wastafel Pengumpulan di Titik Sumber",
      sinkCaption: "TITIK SUMBER / PENGUMPULAN LIMBAH CAIR",
      features: {
        compact: {
          title: "Tapak ringkas",
          description: "Rekayasa hemat ruang untuk pengolahan yang lebih dekat dengan sumber limbah.",
        },
        modular: {
          title: "Konfigurasi modular",
          description: "Pendekatan yang disesuaikan dengan kebutuhan pengolahan fasilitas Anda.",
        },
        plugAndPlay: {
          title: "Desain plug-and-play",
          description: "Menjadikan pengolahan limbah cair biomedis di lokasi lebih praktis.",
        },
      },
    },
    cta: {
      title: "Konfigurasi mana yang sesuai dengan fasilitas Anda?",
    },
  }
);

/** Image preview modal shared by both galleries. */
export const galleryLightboxMessages = defineMessages(
  {
    fallbackTitle: "Gallery Preview",
    fallbackAlt: "Gallery preview",
    close: "Close image",
    previous: "Previous photo",
    next: "Next photo",
  },
  {
    fallbackTitle: "Vista previa de la galería",
    fallbackAlt: "Vista previa de la galería",
    close: "Cerrar imagen",
    previous: "Foto anterior",
    next: "Foto siguiente",
  },
  {
    fallbackTitle: "معاينة المعرض",
    fallbackAlt: "معاينة المعرض",
    close: "إغلاق الصورة",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
  },
  // th
  {
    fallbackTitle: "ตัวอย่างแกลเลอรี",
    fallbackAlt: "ตัวอย่างแกลเลอรี",
    close: "ปิดภาพ",
    previous: "ภาพก่อนหน้า",
    next: "ภาพถัดไป",
  },
  // hi
  {
    fallbackTitle: "गैलरी पूर्वावलोकन",
    fallbackAlt: "गैलरी पूर्वावलोकन",
    close: "चित्र बंद करें",
    previous: "पिछली फ़ोटो",
    next: "अगली फ़ोटो",
  },
  // vi
  {
    fallbackTitle: "Xem trước thư viện",
    fallbackAlt: "Xem trước thư viện",
    close: "Đóng ảnh",
    previous: "Ảnh trước",
    next: "Ảnh tiếp theo",
  },
  // id
  {
    fallbackTitle: "Pratinjau Galeri",
    fallbackAlt: "Pratinjau galeri",
    close: "Tutup gambar",
    previous: "Foto sebelumnya",
    next: "Foto berikutnya",
  }
);

/** Fill a "{count}" label with a zero-padded number (e.g. "05 PHOTOGRAPHS"). */
export function formatCount(label: string, count: number): string {
  return label.replace("{count}", String(count).padStart(2, "0"));
}
