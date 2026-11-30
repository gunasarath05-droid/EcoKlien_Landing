import { defineMessages } from "../messages";

/**
 * Fixed UI text on the product pages (/products, /products/[slug]).
 * Product content itself (titles, descriptions, steps…) lives in src/data/products.ts
 * with translations in src/data/i18n/{es,ar}/products.ts.
 */
export const productMessages = defineMessages(
  {
    technology: {
      eyebrow: "THE PRODUCT",
      headingLines: ["Meet ECOKlien's BML — One system.", "Multiple treatment stages."],
      imageTag: "ECOKlien / Biomedical liquid waste treatment system",
    },
    flow: {
      backgroundAlt: "Fluid ripple treatment background",
      fluidAlt: "Bio-waste fluid splash",
      fluidsHeadingLines: ["From blood to body", "fluids."],
      streams: {
        lab: "Laboratory processes",
        dialysis: "Dialysis waste",
        sputum: "Sputum",
        urine: "Urine",
        blood: "Blood",
        fluids: "Body fluids",
      },
    },
    configurations: {
      modelName: "Model name",
      capacity: "Treatment capacity (LPD)",
      modelType: "Model type",
      types: { economy: "Economy", mini: "Mini", commercial: "Commercial" },
      parameters: "Parameters",
      liquidWaste: "Liquid waste",
      rawEffluent: "Wastewater (raw effluent)",
      flowRate: "Flow rate (L/hour)",
      treatedWater: "Treated water",
      ctaImageAlt: "ECOKlien system in a laboratory setting",
      brochure: {
        title: "Download the brochure",
        description: "Fill in your details to download the {product} brochure, or ask us a question.",
        close: "Close",
      },
    },
  },
  {
    technology: {
      eyebrow: "EL PRODUCTO",
      headingLines: ["Conozca el BML de ECOKlien: un sistema.", "Múltiples etapas de tratamiento."],
      imageTag: "ECOKlien / Sistema de tratamiento de residuos líquidos biomédicos",
    },
    flow: {
      backgroundAlt: "Fondo de ondas de fluido para el tratamiento",
      fluidAlt: "Salpicadura de fluido de residuos biológicos",
      fluidsHeadingLines: ["De la sangre a los fluidos", "corporales."],
      streams: {
        lab: "Procesos de laboratorio",
        dialysis: "Residuos de diálisis",
        sputum: "Esputo",
        urine: "Orina",
        blood: "Sangre",
        fluids: "Fluidos corporales",
      },
    },
    configurations: {
      modelName: "Nombre del modelo",
      capacity: "Capacidad de tratamiento (LPD)",
      modelType: "Tipo de modelo",
      types: { economy: "Económico", mini: "Mini", commercial: "Comercial" },
      parameters: "Parámetros",
      liquidWaste: "Residuo líquido",
      rawEffluent: "Aguas residuales (efluente bruto)",
      flowRate: "Caudal (L/hora)",
      treatedWater: "Agua tratada",
      ctaImageAlt: "Sistema ECOKlien en un laboratorio",
      brochure: {
        title: "Descargar el folleto",
        description: "Complete sus datos para descargar el folleto de {product} o hacernos una pregunta.",
        close: "Cerrar",
      },
    },
  },
  {
    technology: {
      eyebrow: "المنتج",
      headingLines: ["تعرّف على نظام BML من ECOKlien — نظام واحد.", "مراحل معالجة متعددة."],
      imageTag: "ECOKlien / نظام معالجة النفايات الطبية الحيوية السائلة",
    },
    flow: {
      backgroundAlt: "خلفية تموجات سائلة للمعالجة",
      fluidAlt: "رذاذ سائل من النفايات الحيوية",
      fluidsHeadingLines: ["من الدم إلى", "سوائل الجسم."],
      streams: {
        lab: "عمليات المختبر",
        dialysis: "نفايات غسيل الكلى",
        sputum: "البلغم",
        urine: "البول",
        blood: "الدم",
        fluids: "سوائل الجسم",
      },
    },
    configurations: {
      modelName: "اسم الطراز",
      capacity: "سعة المعالجة (لتر/يوم)",
      modelType: "نوع الطراز",
      types: { economy: "اقتصادي", mini: "ميني", commercial: "تجاري" },
      parameters: "المعايير",
      liquidWaste: "النفايات السائلة",
      rawEffluent: "مياه الصرف (الخام)",
      flowRate: "معدل التدفق (لتر/ساعة)",
      treatedWater: "المياه المعالجة",
      ctaImageAlt: "نظام ECOKlien في مختبر",
      brochure: {
        title: "تنزيل الكتيّب",
        description: "املأ بياناتك لتنزيل كتيّب {product}، أو اطرح علينا سؤالًا.",
        close: "إغلاق",
      },
    },
  },
  // th
  {
    technology: {
      eyebrow: "ผลิตภัณฑ์",
      headingLines: ["พบกับ BML ของ ECOKlien — หนึ่งระบบ", "หลายขั้นตอนการบำบัด"],
      imageTag: "ECOKlien / ระบบบำบัดของเสียเหลวชีวการแพทย์",
    },
    flow: {
      backgroundAlt: "พื้นหลังระลอกของเหลวในการบำบัด",
      fluidAlt: "ของเหลวชีวภาพกระเซ็น",
      fluidsHeadingLines: ["ตั้งแต่เลือด", "ถึงสารคัดหลั่ง"],
      streams: {
        lab: "กระบวนการในห้องปฏิบัติการ",
        dialysis: "ของเสียจากการฟอกไต",
        sputum: "เสมหะ",
        urine: "ปัสสาวะ",
        blood: "เลือด",
        fluids: "สารคัดหลั่ง",
      },
    },
    configurations: {
      modelName: "ชื่อรุ่น",
      capacity: "กำลังการบำบัด (LPD)",
      modelType: "ประเภทรุ่น",
      types: { economy: "อีโคโนมี", mini: "มินิ", commercial: "เชิงพาณิชย์" },
      parameters: "พารามิเตอร์",
      liquidWaste: "ของเสียเหลว",
      rawEffluent: "น้ำเสีย (น้ำทิ้งดิบ)",
      flowRate: "อัตราการไหล (ลิตร/ชั่วโมง)",
      treatedWater: "น้ำที่ผ่านการบำบัด",
      ctaImageAlt: "ระบบ ECOKlien ในห้องปฏิบัติการ",
      brochure: {
        title: "ดาวน์โหลดโบรชัวร์",
        description: "กรอกรายละเอียดเพื่อดาวน์โหลดโบรชัวร์ {product} หรือส่งคำถามถึงเรา",
        close: "ปิด",
      },
    },
  },
  // hi
  {
    technology: {
      eyebrow: "उत्पाद",
      headingLines: ["मिलिए ECOKlien के BML से — एक सिस्टम।", "उपचार के कई चरण।"],
      imageTag: "ECOKlien / बायोमेडिकल तरल अपशिष्ट उपचार सिस्टम",
    },
    flow: {
      backgroundAlt: "द्रव तरंगों वाली उपचार पृष्ठभूमि",
      fluidAlt: "जैव-अपशिष्ट द्रव की छींटें",
      fluidsHeadingLines: ["रक्त से लेकर शारीरिक", "द्रवों तक।"],
      streams: {
        lab: "प्रयोगशाला प्रक्रियाएँ",
        dialysis: "डायलिसिस अपशिष्ट",
        sputum: "बलगम",
        urine: "मूत्र",
        blood: "रक्त",
        fluids: "शारीरिक द्रव",
      },
    },
    configurations: {
      modelName: "मॉडल का नाम",
      capacity: "उपचार क्षमता (LPD)",
      modelType: "मॉडल प्रकार",
      types: { economy: "इकोनॉमी", mini: "मिनी", commercial: "कमर्शियल" },
      parameters: "मापदंड",
      liquidWaste: "तरल अपशिष्ट",
      rawEffluent: "अपशिष्ट जल (अनुपचारित एफ्लुएंट)",
      flowRate: "प्रवाह दर (लीटर/घंटा)",
      treatedWater: "उपचारित जल",
      ctaImageAlt: "प्रयोगशाला में स्थापित ECOKlien सिस्टम",
      brochure: {
        title: "ब्रोशर डाउनलोड करें",
        description: "{product} ब्रोशर डाउनलोड करने के लिए अपना विवरण भरें, या हमसे कोई प्रश्न पूछें।",
        close: "बंद करें",
      },
    },
  },
  // vi
  {
    technology: {
      eyebrow: "SẢN PHẨM",
      headingLines: ["Giới thiệu BML của ECOKlien — Một hệ thống.", "Nhiều giai đoạn xử lý."],
      imageTag: "ECOKlien / Hệ thống xử lý chất thải lỏng y tế",
    },
    flow: {
      backgroundAlt: "Nền gợn sóng chất lỏng xử lý",
      fluidAlt: "Chất lỏng thải sinh học bắn tung",
      fluidsHeadingLines: ["Từ máu đến", "dịch cơ thể."],
      streams: {
        lab: "Quy trình xét nghiệm",
        dialysis: "Chất thải lọc máu",
        sputum: "Đờm",
        urine: "Nước tiểu",
        blood: "Máu",
        fluids: "Dịch cơ thể",
      },
    },
    configurations: {
      modelName: "Tên mẫu",
      capacity: "Công suất xử lý (LPD)",
      modelType: "Loại mẫu",
      types: { economy: "Tiết kiệm", mini: "Mini", commercial: "Thương mại" },
      parameters: "Thông số",
      liquidWaste: "Chất thải lỏng",
      rawEffluent: "Nước thải (chưa xử lý)",
      flowRate: "Lưu lượng (L/giờ)",
      treatedWater: "Nước sau xử lý",
      ctaImageAlt: "Hệ thống ECOKlien trong phòng xét nghiệm",
      brochure: {
        title: "Tải brochure",
        description: "Điền thông tin để tải brochure {product}, hoặc gửi câu hỏi cho chúng tôi.",
        close: "Đóng",
      },
    },
  },
  // id
  {
    technology: {
      eyebrow: "PRODUK KAMI",
      headingLines: ["Kenali BML dari ECOKlien — Satu sistem.", "Beragam tahap pengolahan."],
      imageTag: "ECOKlien / Sistem pengolahan limbah cair biomedis",
    },
    flow: {
      backgroundAlt: "Latar belakang riak cairan pengolahan",
      fluidAlt: "Percikan cairan limbah biologis",
      fluidsHeadingLines: ["Dari darah hingga", "cairan tubuh."],
      streams: {
        lab: "Proses laboratorium",
        dialysis: "Limbah dialisis",
        sputum: "Sputum",
        urine: "Urine",
        blood: "Darah",
        fluids: "Cairan tubuh",
      },
    },
    configurations: {
      modelName: "Nama model",
      capacity: "Kapasitas pengolahan (LPD)",
      modelType: "Tipe model",
      types: { economy: "Ekonomi", mini: "Mini", commercial: "Komersial" },
      parameters: "Parameter",
      liquidWaste: "Limbah cair",
      rawEffluent: "Air limbah (efluen mentah)",
      flowRate: "Laju alir (L/jam)",
      treatedWater: "Air hasil olahan",
      ctaImageAlt: "Sistem ECOKlien di lingkungan laboratorium",
      brochure: {
        title: "Unduh brosur",
        description: "Isi data Anda untuk mengunduh brosur {product}, atau ajukan pertanyaan kepada kami.",
        close: "Tutup",
      },
    },
  }
);
