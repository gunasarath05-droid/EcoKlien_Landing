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
  }
);
