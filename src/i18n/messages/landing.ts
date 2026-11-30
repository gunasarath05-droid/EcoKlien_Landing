import { defineMessages } from "../messages";

/**
 * All visible text on the home/landing page ("/") that lives in src/pages/landing/**.
 * Sections reused from src/pages/home/** use homeMessages (./home.ts);
 * waste-stream names are shared via wasteStreamMessages (./home.ts).
 */
export const landingMessages = defineMessages(
  {
    meta: {
      title: "Biomedical Liquid Waste Treatment system - Hospital wastewater treatment system",
      description:
        "Biomedical Liquid Waste Treatment system-Using advanced hybrid electrochemical technology for hospital effluent treatment and biomedical liquid waste treatment",
    },
    hero: {
      imageAlt: "EcoKlien Laboratory Biomedical Liquid Waste Treatment System",
      eyebrow: "Advanced biomedical liquid waste treatment",
      titleLines: ["Biomedical", "Liquid Waste", "Treatment System"],
      subtitle: "Treat biomedical liquid waste. At the source.",
      description:
        "ECOKlien uses advanced electrochemical technology to treat and disinfect potentially contaminated liquid waste on site — without added treatment chemicals, in a compact, modular system designed for healthcare facilities and laboratories.",
      buyNow: "Buy now",
      getQuote: "Get a quote",
      buyDialog: {
        title: "Buy the ECOKlien system",
        description: "Share your details and our sales team will get back to you with pricing, delivery and installation details.",
        close: "Close",
      },
      highlights: {
        noChemicals: "No added chemicals",
        lowSludge: "Low sludge production",
        microbeFree: "Microbes Free",
        noOdor: "No Odour",
      },
    },
    treatmentFlow: {
      bandAlt: "Biomedical dark fluid background",
      eyebrow: "WHAT ECOKLIEN TREATS:",
      titleLines: ["From blood to", "body fluids."],
      splashAlt: "Bio-waste fluid splash",
      fluidsBgAlt: "Fluids background",
      configurableNote: [
        "Treatment can be configured according to the characteristics of the incoming",
        "wastewater and the requirements of the application.",
      ],
      streamAlt: "Transformation liquid stream",
      approachEyebrow: "THE ECOKLIEN APPROACH",
      approachTitleLines: ["Biomedical liquid waste", "treatment, re-imagined"],
      approachText:
        "ECOKlien uses advanced electrochemical technology to treat and disinfect potentially contaminated liquid waste on site, bringing treatment closer to where the waste is generated, with a compact, modular system designed to reduce dependence on conventional chemical treatment and large, complex infrastructure.",
      viewConfigurations: "View Configurations",
      cards: {
        electrochemical: {
          title: "Electrochemical technology",
          description:
            "Contaminants are destabilised and aggregated into larger flocs, making them easier to separate from the liquid.",
        },
        onSite: {
          title: "On-site treatment",
          description:
            "Having an attached sink, the system treats the BML right at it's source, reducing the need to store hazardous liquid waste.",
        },
        noChemicals: {
          title: "No added chemicals",
          description:
            "ECOKlien ensures safe treatment process without the need to handle any hazardous substances.",
        },
        noOdor: {
          title: "No odour. No noise",
          description:
            "Further electrochemical treatment acts on remaining organic contaminants and microorganisms.",
        },
      },
    },
    configurations: {
      backdropAlt: "Biomedical fluid backdrop",
      eyebrow: "The systems",
      titleLines: ["Three configurations.", "One treatment principle."],
      intro:
        "Biomedical liquid waste doesn't come from one source, and healthcare facilities don't operate at one scale. ECOKlien uses the same core electrochemical treatment approach across three configurations, allowing the system to be matched to the volume, source and treatment requirements of the facility.",
      items: {
        v1: {
          title: "Biomedical Liquid Waste Treatment Systems",
          subtitle: "(Point of Source System)",
          description:
            "For smaller or decentralised sources of biomedical liquid waste. Designed for treating liquid waste closer to where it is generated, reducing the need to collect and transport contaminated wastewater across the facility.",
          bestSuited:
            "LABORATORIES · PROCEDURE AREAS · SMALL HEALTHCARE FACILITIES · SPECIFIC WASTE STREAMS",
        },
        v2: {
          title: "Hospital Effluent Treatment Systems",
          subtitle: "(Decentralised facility treatment)",
          description:
            "For healthcare facilities generating larger and more continuous volumes of biomedical liquid waste. A compact treatment system designed to integrate into existing facility infrastructure while providing controlled treatment before discharge or further handling.",
          bestSuited:
            "HOSPITALS · DIAGNOSTIC CENTRES · MULTI-DEPARTMENT FACILITIES · HEALTHCARE CAMPUSES",
        },
        v3: {
          title: "Biomedical Liquid Waste Disinfection System",
          subtitle: "(Point of Source System)",
          description:
            "An electrochemical disinfection system for microbial contamination in biomedical liquid waste. Compact and adaptable, where required as a dedicated treatment integrated into a broader wastewater treatment process.",
          bestSuited: "HOSPITALS · LABORATORIES · DIAGNOSTIC CENTRES · HEALTHCARE FACILITIES",
        },
      },
      viewDetailsFor: "View details for",
      bestSuitedFor: "Best suited for:",
      viewConfiguration: "View configuration",
      ctaTitle: "Not sure which configuration fits your facility?",
      ctaText:
        "Tell us your approximate wastewater volume, source and operating requirements. We'll help identify the appropriate ECOKlien configuration.",
      ctaButton: "Talk to an engineer",
    },
    wasteSources: {
      eyebrow: "The problem",
      subtitle: "Purpose-built for the places where care and science happen.",
      places: ["Laboratories", "Diagnostic Areas", "Procedure Rooms", "Clinical Facilities"],
      title: "Biomedical liquid waste doesn't come from one place.",
      paragraphs: [
        "Hospitals and healthcare facilities generate liquid waste across laboratories, diagnostic areas, operation theatres, dialysis centres and other clinical environments. These streams can contain biological contaminants, organic pollutants and other substances that require appropriate treatment before discharge or reuse.",
        "The challenge isn't simply collecting the waste.",
      ],
      conclusion: "It's treating it safely, effectively and practically.",
    },
  },
  {
    meta: {
      title:
        "Sistema de tratamiento de residuos líquidos biomédicos - Sistema de tratamiento de aguas residuales hospitalarias",
      description:
        "Sistema de tratamiento de residuos líquidos biomédicos: utiliza tecnología electroquímica híbrida avanzada para el tratamiento de efluentes hospitalarios y de residuos líquidos biomédicos",
    },
    hero: {
      imageAlt: "Sistema de tratamiento de residuos líquidos biomédicos para laboratorio EcoKlien",
      eyebrow: "Tratamiento avanzado de residuos líquidos biomédicos",
      titleLines: ["Sistema de", "tratamiento de residuos", "líquidos biomédicos"],
      subtitle: "Trate los residuos líquidos biomédicos. En el origen.",
      description:
        "ECOKlien utiliza tecnología electroquímica avanzada para tratar y desinfectar in situ los residuos líquidos potencialmente contaminados, sin productos químicos de tratamiento añadidos, en un sistema compacto y modular diseñado para centros de salud y laboratorios.",
      buyNow: "Comprar ahora",
      getQuote: "Solicitar una cotización",
      buyDialog: {
        title: "Compre el sistema ECOKlien",
        description: "Comparta sus datos y nuestro equipo de ventas le responderá con información sobre precios, entrega e instalación.",
        close: "Cerrar",
      },
      highlights: {
        noChemicals: "Sin productos químicos añadidos",
        lowSludge: "Baja producción de lodos",
        microbeFree: "Libre de microbios",
        noOdor: "Sin olores",
      },
    },
    treatmentFlow: {
      bandAlt: "Fondo de fluido biomédico oscuro",
      eyebrow: "QUÉ TRATA ECOKLIEN:",
      titleLines: ["De la sangre a", "los fluidos corporales."],
      splashAlt: "Salpicadura de fluido de residuos biológicos",
      fluidsBgAlt: "Fondo de fluidos",
      configurableNote: [
        "El tratamiento puede configurarse según las características de las aguas residuales",
        "entrantes y los requisitos de la aplicación.",
      ],
      streamAlt: "Corriente líquida de transformación",
      approachEyebrow: "EL ENFOQUE DE ECOKLIEN",
      approachTitleLines: ["El tratamiento de residuos líquidos", "biomédicos, reinventado"],
      approachText:
        "ECOKlien utiliza tecnología electroquímica avanzada para tratar y desinfectar in situ los residuos líquidos potencialmente contaminados, acercando el tratamiento al lugar donde se generan los residuos, con un sistema compacto y modular diseñado para reducir la dependencia del tratamiento químico convencional y de infraestructuras grandes y complejas.",
      viewConfigurations: "Ver configuraciones",
      cards: {
        electrochemical: {
          title: "Tecnología electroquímica",
          description:
            "Los contaminantes se desestabilizan y se agregan en flóculos más grandes, lo que facilita su separación del líquido.",
        },
        onSite: {
          title: "Tratamiento in situ",
          description:
            "Al contar con un lavabo acoplado, el sistema trata los residuos líquidos biomédicos (BML) directamente en su origen, lo que reduce la necesidad de almacenar residuos líquidos peligrosos.",
        },
        noChemicals: {
          title: "Sin productos químicos añadidos",
          description:
            "ECOKlien garantiza un proceso de tratamiento seguro sin necesidad de manipular sustancias peligrosas.",
        },
        noOdor: {
          title: "Sin olores. Sin ruido",
          description:
            "Un tratamiento electroquímico adicional actúa sobre los contaminantes orgánicos y microorganismos restantes.",
        },
      },
    },
    configurations: {
      backdropAlt: "Fondo de fluido biomédico",
      eyebrow: "Los sistemas",
      titleLines: ["Tres configuraciones.", "Un único principio de tratamiento."],
      intro:
        "Los residuos líquidos biomédicos no proceden de una sola fuente, y los centros de salud no operan a una sola escala. ECOKlien utiliza el mismo enfoque central de tratamiento electroquímico en tres configuraciones, lo que permite adaptar el sistema al volumen, la fuente y los requisitos de tratamiento de la instalación.",
      items: {
        v1: {
          title: "Sistemas de tratamiento de residuos líquidos biomédicos",
          subtitle: "(Sistema en el punto de origen)",
          description:
            "Para fuentes más pequeñas o descentralizadas de residuos líquidos biomédicos. Diseñado para tratar los residuos líquidos más cerca de donde se generan, lo que reduce la necesidad de recoger y transportar aguas residuales contaminadas por toda la instalación.",
          bestSuited:
            "LABORATORIOS · ÁREAS DE PROCEDIMIENTOS · PEQUEÑOS CENTROS DE SALUD · FLUJOS DE RESIDUOS ESPECÍFICOS",
        },
        v2: {
          title: "Sistemas de tratamiento de efluentes hospitalarios",
          subtitle: "(Tratamiento descentralizado en la instalación)",
          description:
            "Para centros de salud que generan volúmenes mayores y más continuos de residuos líquidos biomédicos. Un sistema de tratamiento compacto diseñado para integrarse en la infraestructura existente de la instalación, a la vez que proporciona un tratamiento controlado antes del vertido o de una manipulación posterior.",
          bestSuited:
            "HOSPITALES · CENTROS DE DIAGNÓSTICO · INSTALACIONES CON VARIOS DEPARTAMENTOS · CAMPUS SANITARIOS",
        },
        v3: {
          title: "Sistema de desinfección de residuos líquidos biomédicos",
          subtitle: "(Sistema en el punto de origen)",
          description:
            "Un sistema de desinfección electroquímica para la contaminación microbiana de los residuos líquidos biomédicos. Compacto y adaptable, cuando se requiere como tratamiento específico integrado en un proceso más amplio de tratamiento de aguas residuales.",
          bestSuited: "HOSPITALES · LABORATORIOS · CENTROS DE DIAGNÓSTICO · CENTROS DE SALUD",
        },
      },
      viewDetailsFor: "Ver detalles de",
      bestSuitedFor: "Ideal para:",
      viewConfiguration: "Ver configuración",
      ctaTitle: "¿No está seguro de qué configuración se adapta a su instalación?",
      ctaText:
        "Indíquenos el volumen aproximado de aguas residuales, su fuente y sus requisitos operativos. Le ayudaremos a identificar la configuración de ECOKlien adecuada.",
      ctaButton: "Hable con un ingeniero",
    },
    wasteSources: {
      eyebrow: "El problema",
      subtitle: "Diseñado específicamente para los lugares donde se presta atención y se hace ciencia.",
      places: ["Laboratorios", "Áreas de diagnóstico", "Salas de procedimientos", "Instalaciones clínicas"],
      title: "Los residuos líquidos biomédicos no proceden de un solo lugar.",
      paragraphs: [
        "Los hospitales y centros de salud generan residuos líquidos en laboratorios, áreas de diagnóstico, quirófanos, centros de diálisis y otros entornos clínicos. Estos flujos pueden contener contaminantes biológicos, contaminantes orgánicos y otras sustancias que requieren un tratamiento adecuado antes de su vertido o reutilización.",
        "El reto no consiste simplemente en recoger los residuos.",
      ],
      conclusion: "Consiste en tratarlos de forma segura, eficaz y práctica.",
    },
  },
  {
    meta: {
      title: "نظام معالجة النفايات الطبية الحيوية السائلة - نظام معالجة مياه الصرف في المستشفيات",
      description:
        "نظام معالجة النفايات الطبية الحيوية السائلة - يستخدم تقنية كهروكيميائية هجينة متقدمة لمعالجة مياه صرف المستشفيات ومعالجة النفايات الطبية الحيوية السائلة",
    },
    hero: {
      imageAlt: "نظام EcoKlien لمعالجة النفايات الطبية الحيوية السائلة في المختبرات",
      eyebrow: "معالجة متقدمة للنفايات الطبية الحيوية السائلة",
      titleLines: ["نظام معالجة", "النفايات الطبية", "الحيوية السائلة"],
      subtitle: "عالِج النفايات الطبية الحيوية السائلة. عند المصدر.",
      description:
        "يستخدم ECOKlien تقنية كهروكيميائية متقدمة لمعالجة النفايات السائلة التي يُحتمل أن تكون ملوثة وتطهيرها في الموقع — دون إضافة مواد كيميائية للمعالجة، ضمن نظام مدمج ومعياري مصمم لمنشآت الرعاية الصحية والمختبرات.",
      buyNow: "اشترِ الآن",
      getQuote: "اطلب عرض سعر",
      buyDialog: {
        title: "اشترِ نظام ECOKlien",
        description: "شارك بياناتك وسيتواصل معك فريق المبيعات بتفاصيل الأسعار والتسليم والتركيب.",
        close: "إغلاق",
      },
      highlights: {
        noChemicals: "دون مواد كيميائية مضافة",
        lowSludge: "إنتاج منخفض للحمأة",
        microbeFree: "خالٍ من الميكروبات",
        noOdor: "بلا روائح",
      },
    },
    treatmentFlow: {
      bandAlt: "خلفية سائل طبي حيوي داكن",
      eyebrow: "ما الذي يعالجه ECOKlien:",
      titleLines: ["من الدم", "إلى سوائل الجسم."],
      splashAlt: "رذاذ سائل من النفايات الحيوية",
      fluidsBgAlt: "خلفية سوائل",
      configurableNote: [
        "يمكن تهيئة المعالجة وفقًا لخصائص مياه الصرف",
        "الواردة ومتطلبات التطبيق.",
      ],
      streamAlt: "تيار سائل يعبّر عن التحوّل",
      approachEyebrow: "نهج ECOKlien",
      approachTitleLines: ["إعادة تصوّر معالجة", "النفايات الطبية الحيوية السائلة"],
      approachText:
        "يستخدم ECOKlien تقنية كهروكيميائية متقدمة لمعالجة النفايات السائلة التي يُحتمل أن تكون ملوثة وتطهيرها في الموقع، مما يقرّب المعالجة من مكان توليد النفايات، وذلك عبر نظام مدمج ومعياري مصمم لتقليل الاعتماد على المعالجة الكيميائية التقليدية والبنى التحتية الكبيرة والمعقدة.",
      viewConfigurations: "عرض التكوينات",
      cards: {
        electrochemical: {
          title: "التقنية الكهروكيميائية",
          description: "يُزعزَع استقرار الملوثات فتتجمّع في ندف أكبر، مما يسهّل فصلها عن السائل.",
        },
        onSite: {
          title: "المعالجة في الموقع",
          description:
            "بفضل حوض ملحق به، يعالج النظام النفايات الطبية الحيوية السائلة (BML) مباشرةً عند مصدرها، مما يقلل الحاجة إلى تخزين النفايات السائلة الخطرة.",
        },
        noChemicals: {
          title: "دون مواد كيميائية مضافة",
          description: "يضمن ECOKlien عملية معالجة آمنة دون الحاجة إلى التعامل مع أي مواد خطرة.",
        },
        noOdor: {
          title: "بلا روائح. بلا ضوضاء",
          description: "تعمل معالجة كهروكيميائية إضافية على ما تبقّى من ملوثات عضوية وكائنات دقيقة.",
        },
      },
    },
    configurations: {
      backdropAlt: "خلفية سائل طبي حيوي",
      eyebrow: "الأنظمة",
      titleLines: ["ثلاثة تكوينات.", "مبدأ معالجة واحد."],
      intro:
        "لا تأتي النفايات الطبية الحيوية السائلة من مصدر واحد، ولا تعمل منشآت الرعاية الصحية بحجم واحد. يستخدم ECOKlien نهج المعالجة الكهروكيميائية الأساسي نفسه عبر ثلاثة تكوينات، مما يتيح مواءمة النظام مع الكميات والمصدر ومتطلبات المعالجة الخاصة بالمنشأة.",
      items: {
        v1: {
          title: "أنظمة معالجة النفايات الطبية الحيوية السائلة",
          subtitle: "(نظام عند نقطة المصدر)",
          description:
            "للمصادر الأصغر أو اللامركزية للنفايات الطبية الحيوية السائلة. مصمم لمعالجة النفايات السائلة بالقرب من مكان توليدها، مما يقلل الحاجة إلى جمع مياه الصرف الملوثة ونقلها عبر أرجاء المنشأة.",
          bestSuited: "المختبرات · مناطق الإجراءات الطبية · منشآت الرعاية الصحية الصغيرة · تيارات نفايات محددة",
        },
        v2: {
          title: "أنظمة معالجة مياه صرف المستشفيات",
          subtitle: "(معالجة لامركزية داخل المنشأة)",
          description:
            "لمنشآت الرعاية الصحية التي تولّد كميات أكبر وأكثر استمرارية من النفايات الطبية الحيوية السائلة. نظام معالجة مدمج مصمم للاندماج في البنية التحتية القائمة للمنشأة مع توفير معالجة مضبوطة قبل التصريف أو أي مناولة لاحقة.",
          bestSuited: "المستشفيات · مراكز التشخيص · المنشآت متعددة الأقسام · المجمّعات الصحية",
        },
        v3: {
          title: "نظام تطهير النفايات الطبية الحيوية السائلة",
          subtitle: "(نظام عند نقطة المصدر)",
          description:
            "نظام تطهير كهروكيميائي للتلوث الميكروبي في النفايات الطبية الحيوية السائلة. مدمج وقابل للتكيّف، حيثما يلزم كمعالجة مخصصة مدمجة ضمن عملية أوسع لمعالجة مياه الصرف.",
          bestSuited: "المستشفيات · المختبرات · مراكز التشخيص · منشآت الرعاية الصحية",
        },
      },
      viewDetailsFor: "عرض تفاصيل",
      bestSuitedFor: "الأنسب لـ:",
      viewConfiguration: "عرض التكوين",
      ctaTitle: "لست متأكدًا من التكوين المناسب لمنشأتك؟",
      ctaText:
        "أخبرنا بالحجم التقريبي لمياه الصرف لديك ومصدرها ومتطلبات التشغيل. وسنساعدك في تحديد تكوين ECOKlien المناسب.",
      ctaButton: "تحدّث إلى مهندس",
    },
    wasteSources: {
      eyebrow: "المشكلة",
      subtitle: "مصمم خصيصًا للأماكن التي تُقدَّم فيها الرعاية ويُمارَس فيها العلم.",
      places: ["المختبرات", "مناطق التشخيص", "غرف الإجراءات الطبية", "المنشآت السريرية"],
      title: "لا تأتي النفايات الطبية الحيوية السائلة من مكان واحد.",
      paragraphs: [
        "تولّد المستشفيات ومنشآت الرعاية الصحية نفايات سائلة في المختبرات ومناطق التشخيص وغرف العمليات ومراكز غسيل الكلى وغيرها من البيئات السريرية. وقد تحتوي هذه التيارات على ملوثات بيولوجية وملوثات عضوية ومواد أخرى تتطلب معالجة مناسبة قبل تصريفها أو إعادة استخدامها.",
        "لا يقتصر التحدي على مجرد جمع النفايات.",
      ],
      conclusion: "بل يكمن في معالجتها بأمان وفعالية وبطريقة عملية.",
    },
  },
  // th
  {
    meta: {
      title: "ระบบบำบัดของเสียเหลวชีวการแพทย์ - ระบบบำบัดน้ำเสียโรงพยาบาล",
      description:
        "ระบบบำบัดของเสียเหลวชีวการแพทย์ - ใช้เทคโนโลยีไฟฟ้าเคมีแบบไฮบริดขั้นสูง สำหรับการบำบัดน้ำทิ้งโรงพยาบาลและของเสียเหลวชีวการแพทย์",
    },
    hero: {
      imageAlt: "ระบบบำบัดของเสียเหลวชีวการแพทย์สำหรับห้องปฏิบัติการของ EcoKlien",
      eyebrow: "การบำบัดของเสียเหลวชีวการแพทย์ขั้นสูง",
      titleLines: ["ระบบบำบัด", "ของเสียเหลว", "ชีวการแพทย์"],
      subtitle: "บำบัดของเสียเหลวชีวการแพทย์ ตั้งแต่แหล่งกำเนิด",
      description:
        "ECOKlien ใช้เทคโนโลยีไฟฟ้าเคมีขั้นสูงในการบำบัดและฆ่าเชื้อของเสียเหลวที่อาจปนเปื้อนภายในสถานที่ — โดยไม่ต้องเติมสารเคมีบำบัด ด้วยระบบโมดูลาร์ขนาดกะทัดรัดที่ออกแบบมาสำหรับสถานพยาบาลและห้องปฏิบัติการ",
      buyNow: "สั่งซื้อเลย",
      getQuote: "ขอใบเสนอราคา",
      buyDialog: {
        title: "สั่งซื้อระบบ ECOKlien",
        description: "ส่งรายละเอียดของคุณ แล้วทีมขายของเราจะติดต่อกลับพร้อมข้อมูลราคา การจัดส่ง และการติดตั้ง",
        close: "ปิด",
      },
      highlights: {
        noChemicals: "ไม่เติมสารเคมี",
        lowSludge: "เกิดตะกอนน้อย",
        microbeFree: "ปราศจากจุลินทรีย์",
        noOdor: "ไม่มีกลิ่น",
      },
    },
    treatmentFlow: {
      bandAlt: "พื้นหลังของเหลวชีวการแพทย์สีเข้ม",
      eyebrow: "สิ่งที่ ECOKlien บำบัด:",
      titleLines: ["ตั้งแต่เลือด", "ถึงสารคัดหลั่ง"],
      splashAlt: "ของเหลวชีวภาพกระเซ็น",
      fluidsBgAlt: "พื้นหลังของเหลว",
      configurableNote: [
        "การบำบัดสามารถปรับตั้งได้ตามคุณลักษณะของน้ำเสียที่เข้าสู่ระบบ",
        "และข้อกำหนดของการใช้งาน",
      ],
      streamAlt: "สายของเหลวที่กำลังเปลี่ยนสภาพ",
      approachEyebrow: "แนวทางของ ECOKLIEN",
      approachTitleLines: ["การบำบัดของเสียเหลวชีวการแพทย์", "ในแบบที่คิดใหม่"],
      approachText:
        "ECOKlien ใช้เทคโนโลยีไฟฟ้าเคมีขั้นสูงในการบำบัดและฆ่าเชื้อของเสียเหลวที่อาจปนเปื้อนภายในสถานที่ นำการบำบัดเข้าใกล้จุดที่เกิดของเสียมากขึ้น ด้วยระบบโมดูลาร์ขนาดกะทัดรัดที่ออกแบบมาเพื่อลดการพึ่งพาการบำบัดด้วยสารเคมีแบบดั้งเดิมและโครงสร้างพื้นฐานขนาดใหญ่ที่ซับซ้อน",
      viewConfigurations: "ดูรูปแบบต่าง ๆ",
      cards: {
        electrochemical: {
          title: "เทคโนโลยีไฟฟ้าเคมี",
          description:
            "สารปนเปื้อนจะถูกทำให้เสียเสถียรภาพและรวมตัวเป็นฟล็อกขนาดใหญ่ขึ้น จึงแยกออกจากของเหลวได้ง่ายขึ้น",
        },
        onSite: {
          title: "การบำบัดภายในสถานที่",
          description:
            "ด้วยอ่างที่ติดตั้งมาพร้อมระบบ จึงบำบัด BML ได้ทันทีที่แหล่งกำเนิด ลดความจำเป็นในการจัดเก็บของเสียเหลวอันตราย",
        },
        noChemicals: {
          title: "ไม่เติมสารเคมี",
          description:
            "ECOKlien ให้กระบวนการบำบัดที่ปลอดภัย โดยไม่ต้องจัดการกับสารอันตรายใด ๆ",
        },
        noOdor: {
          title: "ไม่มีกลิ่น ไม่มีเสียงรบกวน",
          description:
            "การบำบัดด้วยไฟฟ้าเคมีขั้นต่อไปจะจัดการกับสารปนเปื้อนอินทรีย์และจุลินทรีย์ที่เหลืออยู่",
        },
      },
    },
    configurations: {
      backdropAlt: "พื้นหลังของเหลวชีวการแพทย์",
      eyebrow: "ระบบของเรา",
      titleLines: ["สามรูปแบบ", "หนึ่งหลักการบำบัด"],
      intro:
        "ของเสียเหลวชีวการแพทย์ไม่ได้มาจากแหล่งเดียว และสถานพยาบาลก็ไม่ได้มีขนาดเดียวกัน ECOKlien ใช้แนวทางการบำบัดด้วยไฟฟ้าเคมีหลักเดียวกันในทั้งสามรูปแบบ ทำให้เลือกระบบให้ตรงกับปริมาณ แหล่งที่มา และข้อกำหนดการบำบัดของสถานที่ได้",
      items: {
        v1: {
          title: "ระบบบำบัดของเสียเหลวชีวการแพทย์",
          subtitle: "(ระบบ ณ แหล่งกำเนิด)",
          description:
            "สำหรับแหล่งกำเนิดของเสียเหลวชีวการแพทย์ขนาดเล็กหรือที่กระจายตัว ออกแบบมาเพื่อบำบัดของเสียเหลวใกล้จุดที่เกิดขึ้น ลดความจำเป็นในการรวบรวมและขนย้ายน้ำเสียปนเปื้อนไปทั่วสถานที่",
          bestSuited:
            "ห้องปฏิบัติการ · พื้นที่ทำหัตถการ · สถานพยาบาลขนาดเล็ก · ของเสียเฉพาะประเภท",
        },
        v2: {
          title: "ระบบบำบัดน้ำทิ้งโรงพยาบาล",
          subtitle: "(การบำบัดแบบกระจายภายในสถานที่)",
          description:
            "สำหรับสถานพยาบาลที่มีของเสียเหลวชีวการแพทย์ปริมาณมากและต่อเนื่อง ระบบบำบัดขนาดกะทัดรัดที่ออกแบบให้ผสานเข้ากับโครงสร้างพื้นฐานเดิมของสถานที่ พร้อมการบำบัดที่ควบคุมได้ก่อนปล่อยทิ้งหรือจัดการขั้นต่อไป",
          bestSuited:
            "โรงพยาบาล · ศูนย์ตรวจวินิจฉัย · สถานที่ที่มีหลายแผนก · กลุ่มอาคารสถานพยาบาล",
        },
        v3: {
          title: "ระบบฆ่าเชื้อของเสียเหลวชีวการแพทย์",
          subtitle: "(ระบบ ณ แหล่งกำเนิด)",
          description:
            "ระบบฆ่าเชื้อด้วยไฟฟ้าเคมีสำหรับการปนเปื้อนจุลินทรีย์ในของเสียเหลวชีวการแพทย์ กะทัดรัดและปรับใช้ได้หลากหลาย ใช้เป็นการบำบัดเฉพาะที่ผสานเข้ากับกระบวนการบำบัดน้ำเสียโดยรวมได้ตามความจำเป็น",
          bestSuited: "โรงพยาบาล · ห้องปฏิบัติการ · ศูนย์ตรวจวินิจฉัย · สถานพยาบาล",
        },
      },
      viewDetailsFor: "ดูรายละเอียดของ",
      bestSuitedFor: "เหมาะที่สุดสำหรับ:",
      viewConfiguration: "ดูรูปแบบ",
      ctaTitle: "ไม่แน่ใจว่ารูปแบบใดเหมาะกับสถานที่ของคุณ?",
      ctaText:
        "แจ้งปริมาณน้ำเสียโดยประมาณ แหล่งที่มา และข้อกำหนดการใช้งานของคุณ แล้วเราจะช่วยระบุรูปแบบ ECOKlien ที่เหมาะสม",
      ctaButton: "พูดคุยกับวิศวกร",
    },
    wasteSources: {
      eyebrow: "ปัญหา",
      subtitle: "ออกแบบมาเพื่อสถานที่ที่การดูแลรักษาและวิทยาศาสตร์เกิดขึ้น",
      places: ["ห้องปฏิบัติการ", "พื้นที่ตรวจวินิจฉัย", "ห้องทำหัตถการ", "สถานพยาบาล"],
      title: "ของเสียเหลวชีวการแพทย์ไม่ได้มาจากที่เดียว",
      paragraphs: [
        "โรงพยาบาลและสถานพยาบาลก่อให้เกิดของเสียเหลวจากห้องปฏิบัติการ พื้นที่ตรวจวินิจฉัย ห้องผ่าตัด ศูนย์ฟอกไต และสภาพแวดล้อมทางคลินิกอื่น ๆ ของเสียเหล่านี้อาจมีสารปนเปื้อนทางชีวภาพ สารมลพิษอินทรีย์ และสารอื่น ๆ ที่ต้องบำบัดอย่างเหมาะสมก่อนปล่อยทิ้งหรือนำกลับมาใช้ใหม่",
        "ความท้าทายไม่ได้อยู่แค่การรวบรวมของเสีย",
      ],
      conclusion: "แต่คือการบำบัดอย่างปลอดภัย มีประสิทธิภาพ และใช้งานได้จริง",
    },
  },
  // hi
  {
    meta: {
      title: "बायोमेडिकल तरल अपशिष्ट उपचार सिस्टम - अस्पताल अपशिष्ट जल उपचार सिस्टम",
      description:
        "बायोमेडिकल तरल अपशिष्ट उपचार सिस्टम - अस्पताल एफ्लुएंट उपचार और बायोमेडिकल तरल अपशिष्ट उपचार के लिए उन्नत हाइब्रिड इलेक्ट्रोकेमिकल प्रौद्योगिकी का उपयोग",
    },
    hero: {
      imageAlt: "EcoKlien प्रयोगशाला बायोमेडिकल तरल अपशिष्ट उपचार सिस्टम",
      eyebrow: "उन्नत बायोमेडिकल तरल अपशिष्ट उपचार",
      titleLines: ["बायोमेडिकल", "तरल अपशिष्ट", "उपचार सिस्टम"],
      subtitle: "बायोमेडिकल तरल अपशिष्ट का उपचार करें। स्रोत पर ही।",
      description:
        "ECOKlien संभावित रूप से दूषित तरल अपशिष्ट का साइट पर ही उपचार और कीटाणुशोधन करने के लिए उन्नत इलेक्ट्रोकेमिकल प्रौद्योगिकी का उपयोग करता है — बिना अतिरिक्त उपचार रसायनों के, स्वास्थ्य सेवा संस्थानों और प्रयोगशालाओं के लिए डिज़ाइन किए गए एक कॉम्पैक्ट, मॉड्यूलर सिस्टम में।",
      buyNow: "अभी खरीदें",
      getQuote: "कोटेशन पाएँ",
      buyDialog: {
        title: "ECOKlien सिस्टम खरीदें",
        description: "अपना विवरण साझा करें, हमारी सेल्स टीम मूल्य, डिलीवरी और इंस्टॉलेशन की जानकारी के साथ आपसे संपर्क करेगी।",
        close: "बंद करें",
      },
      highlights: {
        noChemicals: "कोई अतिरिक्त रसायन नहीं",
        lowSludge: "कम स्लज उत्पादन",
        microbeFree: "सूक्ष्मजीव-मुक्त",
        noOdor: "कोई दुर्गंध नहीं",
      },
    },
    treatmentFlow: {
      bandAlt: "बायोमेडिकल गहरे रंग के द्रव की पृष्ठभूमि",
      eyebrow: "ECOKlien किसका उपचार करता है:",
      titleLines: ["रक्त से लेकर", "शारीरिक द्रवों तक।"],
      splashAlt: "जैव-अपशिष्ट द्रव की छींटें",
      fluidsBgAlt: "द्रवों की पृष्ठभूमि",
      configurableNote: [
        "उपचार को आने वाले अपशिष्ट जल की विशेषताओं",
        "और अनुप्रयोग की आवश्यकताओं के अनुसार कॉन्फ़िगर किया जा सकता है।",
      ],
      streamAlt: "रूपांतरित होती तरल धारा",
      approachEyebrow: "ECOKlien का तरीका",
      approachTitleLines: ["बायोमेडिकल तरल अपशिष्ट", "उपचार, एक नई सोच के साथ"],
      approachText:
        "ECOKlien संभावित रूप से दूषित तरल अपशिष्ट का साइट पर ही उपचार और कीटाणुशोधन करने के लिए उन्नत इलेक्ट्रोकेमिकल प्रौद्योगिकी का उपयोग करता है। यह उपचार को अपशिष्ट उत्पन्न होने के स्थान के निकट लाता है, और इसका कॉम्पैक्ट, मॉड्यूलर सिस्टम पारंपरिक रासायनिक उपचार तथा बड़े, जटिल बुनियादी ढाँचे पर निर्भरता कम करने के लिए डिज़ाइन किया गया है।",
      viewConfigurations: "कॉन्फ़िगरेशन देखें",
      cards: {
        electrochemical: {
          title: "इलेक्ट्रोकेमिकल प्रौद्योगिकी",
          description:
            "दूषक अस्थिर होकर बड़े फ़्लॉक्स में एकत्रित हो जाते हैं, जिससे उन्हें तरल से अलग करना आसान हो जाता है।",
        },
        onSite: {
          title: "ऑन-साइट उपचार",
          description:
            "संलग्न सिंक के साथ, यह सिस्टम BML का उपचार उसके स्रोत पर ही करता है, जिससे खतरनाक तरल अपशिष्ट को संग्रहित करने की आवश्यकता कम होती है।",
        },
        noChemicals: {
          title: "कोई अतिरिक्त रसायन नहीं",
          description:
            "ECOKlien किसी भी खतरनाक पदार्थ को संभाले बिना सुरक्षित उपचार प्रक्रिया सुनिश्चित करता है।",
        },
        noOdor: {
          title: "न दुर्गंध। न शोर।",
          description:
            "आगे का इलेक्ट्रोकेमिकल उपचार शेष कार्बनिक दूषकों और सूक्ष्मजीवों पर कार्य करता है।",
        },
      },
    },
    configurations: {
      backdropAlt: "बायोमेडिकल द्रव की पृष्ठभूमि",
      eyebrow: "सिस्टम",
      titleLines: ["तीन कॉन्फ़िगरेशन।", "एक उपचार सिद्धांत।"],
      intro:
        "बायोमेडिकल तरल अपशिष्ट किसी एक स्रोत से नहीं आता, और स्वास्थ्य सेवा संस्थान किसी एक पैमाने पर काम नहीं करते। ECOKlien तीनों कॉन्फ़िगरेशन में एक ही मूल इलेक्ट्रोकेमिकल उपचार पद्धति का उपयोग करता है, जिससे सिस्टम को संस्थान की मात्रा, स्रोत और उपचार आवश्यकताओं के अनुसार चुना जा सकता है।",
      items: {
        v1: {
          title: "बायोमेडिकल तरल अपशिष्ट उपचार सिस्टम",
          subtitle: "(स्रोत-स्थल सिस्टम)",
          description:
            "बायोमेडिकल तरल अपशिष्ट के छोटे या विकेंद्रीकृत स्रोतों के लिए। तरल अपशिष्ट का उपचार उसके उत्पन्न होने के स्थान के निकट करने के लिए डिज़ाइन किया गया, जिससे दूषित अपशिष्ट जल को पूरे संस्थान में एकत्र करने और ले जाने की आवश्यकता कम होती है।",
          bestSuited:
            "प्रयोगशालाएँ · प्रक्रिया क्षेत्र · छोटे स्वास्थ्य सेवा संस्थान · विशिष्ट अपशिष्ट धाराएँ",
        },
        v2: {
          title: "अस्पताल एफ्लुएंट उपचार सिस्टम",
          subtitle: "(विकेंद्रीकृत संस्थान उपचार)",
          description:
            "बायोमेडिकल तरल अपशिष्ट की अधिक और निरंतर मात्रा उत्पन्न करने वाले स्वास्थ्य सेवा संस्थानों के लिए। एक कॉम्पैक्ट उपचार सिस्टम, जो संस्थान के मौजूदा बुनियादी ढाँचे में जुड़ जाता है और निस्सरण या आगे की हैंडलिंग से पहले नियंत्रित उपचार प्रदान करता है।",
          bestSuited:
            "अस्पताल · डायग्नोस्टिक केंद्र · बहु-विभागीय संस्थान · स्वास्थ्य सेवा परिसर",
        },
        v3: {
          title: "बायोमेडिकल तरल अपशिष्ट कीटाणुशोधन सिस्टम",
          subtitle: "(स्रोत-स्थल सिस्टम)",
          description:
            "बायोमेडिकल तरल अपशिष्ट में सूक्ष्मजीवी संदूषण के लिए एक इलेक्ट्रोकेमिकल कीटाणुशोधन सिस्टम। कॉम्पैक्ट और अनुकूलनीय, जिसे आवश्यकता होने पर व्यापक अपशिष्ट जल उपचार प्रक्रिया में एक समर्पित उपचार के रूप में जोड़ा जा सकता है।",
          bestSuited: "अस्पताल · प्रयोगशालाएँ · डायग्नोस्टिक केंद्र · स्वास्थ्य सेवा संस्थान",
        },
      },
      viewDetailsFor: "विवरण देखें:",
      bestSuitedFor: "सबसे उपयुक्त:",
      viewConfiguration: "कॉन्फ़िगरेशन देखें",
      ctaTitle: "पक्का नहीं कि आपके संस्थान के लिए कौन-सा कॉन्फ़िगरेशन उपयुक्त है?",
      ctaText:
        "हमें अपने अपशिष्ट जल की अनुमानित मात्रा, स्रोत और संचालन आवश्यकताएँ बताइए। हम उपयुक्त ECOKlien कॉन्फ़िगरेशन चुनने में आपकी सहायता करेंगे।",
      ctaButton: "इंजीनियर से बात करें",
    },
    wasteSources: {
      eyebrow: "समस्या",
      subtitle: "उन स्थानों के लिए विशेष रूप से निर्मित, जहाँ देखभाल और विज्ञान का काम होता है।",
      places: ["प्रयोगशालाएँ", "डायग्नोस्टिक क्षेत्र", "प्रक्रिया कक्ष", "क्लिनिकल संस्थान"],
      title: "बायोमेडिकल तरल अपशिष्ट किसी एक जगह से नहीं आता।",
      paragraphs: [
        "अस्पताल और स्वास्थ्य सेवा संस्थान प्रयोगशालाओं, डायग्नोस्टिक क्षेत्रों, ऑपरेशन थिएटरों, डायलिसिस केंद्रों और अन्य क्लिनिकल परिवेशों में तरल अपशिष्ट उत्पन्न करते हैं। इन धाराओं में जैविक दूषक, कार्बनिक प्रदूषक और अन्य पदार्थ हो सकते हैं, जिन्हें निस्सरण या पुन: उपयोग से पहले उचित उपचार की आवश्यकता होती है।",
        "चुनौती केवल अपशिष्ट को एकत्र करना नहीं है।",
      ],
      conclusion: "चुनौती है उसका सुरक्षित, प्रभावी और व्यावहारिक उपचार करना।",
    },
  },
  // vi
  {
    meta: {
      title: "Hệ thống xử lý chất thải lỏng y tế - Hệ thống xử lý nước thải bệnh viện",
      description:
        "Hệ thống xử lý chất thải lỏng y tế - Ứng dụng công nghệ điện hóa lai tiên tiến để xử lý nước thải bệnh viện và chất thải lỏng y tế",
    },
    hero: {
      imageAlt: "Hệ thống xử lý chất thải lỏng y tế cho phòng xét nghiệm EcoKlien",
      eyebrow: "Xử lý chất thải lỏng y tế tiên tiến",
      titleLines: ["Hệ thống xử lý", "chất thải lỏng", "y tế"],
      subtitle: "Xử lý chất thải lỏng y tế. Ngay tại nguồn.",
      description:
        "ECOKlien sử dụng công nghệ điện hóa tiên tiến để xử lý và khử trùng chất thải lỏng có nguy cơ lây nhiễm ngay tại chỗ — không cần bổ sung hóa chất xử lý, trong một hệ thống nhỏ gọn, dạng module được thiết kế cho cơ sở y tế và phòng xét nghiệm.",
      buyNow: "Mua ngay",
      getQuote: "Nhận báo giá",
      buyDialog: {
        title: "Mua hệ thống ECOKlien",
        description: "Hãy để lại thông tin, đội ngũ kinh doanh của chúng tôi sẽ phản hồi về giá, giao hàng và lắp đặt.",
        close: "Đóng",
      },
      highlights: {
        noChemicals: "Không thêm hóa chất",
        lowSludge: "Ít bùn thải",
        microbeFree: "Sạch vi sinh vật",
        noOdor: "Không mùi",
      },
    },
    treatmentFlow: {
      bandAlt: "Nền chất lỏng y sinh màu tối",
      eyebrow: "ECOKLIEN XỬ LÝ:",
      titleLines: ["Từ máu đến", "dịch cơ thể."],
      splashAlt: "Chất lỏng thải sinh học bắn tung",
      fluidsBgAlt: "Nền chất lỏng",
      configurableNote: [
        "Quá trình xử lý có thể được cấu hình theo đặc tính của",
        "nước thải đầu vào và yêu cầu của từng ứng dụng.",
      ],
      streamAlt: "Dòng chất lỏng chuyển hóa",
      approachEyebrow: "PHƯƠNG PHÁP ECOKLIEN",
      approachTitleLines: ["Xử lý chất thải lỏng y tế,", "theo một cách mới"],
      approachText:
        "ECOKlien sử dụng công nghệ điện hóa tiên tiến để xử lý và khử trùng chất thải lỏng có nguy cơ lây nhiễm ngay tại chỗ, đưa việc xử lý đến gần nơi phát sinh chất thải hơn, với hệ thống nhỏ gọn, dạng module được thiết kế để giảm phụ thuộc vào xử lý hóa chất truyền thống và hạ tầng lớn, phức tạp.",
      viewConfigurations: "Xem các cấu hình",
      cards: {
        electrochemical: {
          title: "Công nghệ điện hóa",
          description:
            "Các chất ô nhiễm bị mất ổn định và kết tụ thành bông cặn lớn hơn, giúp dễ dàng tách khỏi chất lỏng.",
        },
        onSite: {
          title: "Xử lý tại chỗ",
          description:
            "Với bồn rửa tích hợp, hệ thống xử lý BML ngay tại nguồn, giảm nhu cầu lưu trữ chất thải lỏng nguy hại.",
        },
        noChemicals: {
          title: "Không thêm hóa chất",
          description:
            "ECOKlien đảm bảo quy trình xử lý an toàn mà không cần tiếp xúc với bất kỳ chất nguy hại nào.",
        },
        noOdor: {
          title: "Không mùi. Không ồn",
          description:
            "Giai đoạn xử lý điện hóa tiếp theo tác động lên các chất ô nhiễm hữu cơ và vi sinh vật còn lại.",
        },
      },
    },
    configurations: {
      backdropAlt: "Nền chất lỏng y sinh",
      eyebrow: "Các hệ thống",
      titleLines: ["Ba cấu hình.", "Một nguyên lý xử lý."],
      intro:
        "Chất thải lỏng y tế không đến từ một nguồn duy nhất, và các cơ sở y tế cũng không hoạt động ở cùng một quy mô. ECOKlien áp dụng cùng một phương pháp xử lý điện hóa cốt lõi cho cả ba cấu hình, giúp hệ thống phù hợp với lưu lượng, nguồn thải và yêu cầu xử lý của từng cơ sở.",
      items: {
        v1: {
          title: "Hệ thống xử lý chất thải lỏng y tế",
          subtitle: "(Hệ thống tại nguồn)",
          description:
            "Dành cho các nguồn chất thải lỏng y tế nhỏ hoặc phân tán. Được thiết kế để xử lý chất thải lỏng gần nơi phát sinh, giảm nhu cầu thu gom và vận chuyển nước thải nhiễm bẩn trong toàn cơ sở.",
          bestSuited:
            "PHÒNG XÉT NGHIỆM · KHU THỦ THUẬT · CƠ SỞ Y TẾ NHỎ · DÒNG THẢI ĐẶC THÙ",
        },
        v2: {
          title: "Hệ thống xử lý nước thải bệnh viện",
          subtitle: "(Xử lý phân tán tại cơ sở)",
          description:
            "Dành cho cơ sở y tế phát sinh chất thải lỏng y tế với lưu lượng lớn và liên tục hơn. Hệ thống xử lý nhỏ gọn, được thiết kế để tích hợp vào hạ tầng hiện có của cơ sở, đồng thời đảm bảo xử lý có kiểm soát trước khi xả thải hoặc xử lý tiếp.",
          bestSuited:
            "BỆNH VIỆN · TRUNG TÂM CHẨN ĐOÁN · CƠ SỞ NHIỀU KHOA · KHU PHỨC HỢP Y TẾ",
        },
        v3: {
          title: "Hệ thống khử trùng chất thải lỏng y tế",
          subtitle: "(Hệ thống tại nguồn)",
          description:
            "Hệ thống khử trùng điện hóa xử lý ô nhiễm vi sinh trong chất thải lỏng y tế. Nhỏ gọn và linh hoạt, có thể dùng làm công đoạn xử lý chuyên biệt tích hợp trong một quy trình xử lý nước thải tổng thể khi cần.",
          bestSuited: "BỆNH VIỆN · PHÒNG XÉT NGHIỆM · TRUNG TÂM CHẨN ĐOÁN · CƠ SỞ Y TẾ",
        },
      },
      viewDetailsFor: "Xem chi tiết",
      bestSuitedFor: "Phù hợp nhất cho:",
      viewConfiguration: "Xem cấu hình",
      ctaTitle: "Chưa chắc cấu hình nào phù hợp với cơ sở của bạn?",
      ctaText:
        "Hãy cho chúng tôi biết lưu lượng nước thải ước tính, nguồn thải và yêu cầu vận hành. Chúng tôi sẽ giúp xác định cấu hình ECOKlien phù hợp.",
      ctaButton: "Trao đổi với kỹ sư",
    },
    wasteSources: {
      eyebrow: "Vấn đề",
      subtitle: "Thiết kế chuyên biệt cho những nơi diễn ra hoạt động chăm sóc và nghiên cứu khoa học.",
      places: ["Phòng xét nghiệm", "Khu chẩn đoán", "Phòng thủ thuật", "Cơ sở lâm sàng"],
      title: "Chất thải lỏng y tế không chỉ đến từ một nơi.",
      paragraphs: [
        "Bệnh viện và cơ sở y tế phát sinh chất thải lỏng từ phòng xét nghiệm, khu chẩn đoán, phòng mổ, trung tâm lọc máu và các môi trường lâm sàng khác. Những dòng thải này có thể chứa tác nhân sinh học, chất ô nhiễm hữu cơ và các chất khác cần được xử lý phù hợp trước khi xả thải hoặc tái sử dụng.",
        "Thách thức không chỉ nằm ở việc thu gom chất thải.",
      ],
      conclusion: "Mà là xử lý chúng một cách an toàn, hiệu quả và thiết thực.",
    },
  },
  // id
  {
    meta: {
      title: "Sistem Pengolahan Limbah Cair Biomedis - Sistem pengolahan air limbah rumah sakit",
      description:
        "Sistem Pengolahan Limbah Cair Biomedis - Menggunakan teknologi elektrokimia hibrida canggih untuk pengolahan efluen rumah sakit dan pengolahan limbah cair biomedis",
    },
    hero: {
      imageAlt: "Sistem Pengolahan Limbah Cair Biomedis Laboratorium EcoKlien",
      eyebrow: "Pengolahan limbah cair biomedis canggih",
      titleLines: ["Sistem", "Pengolahan Limbah", "Cair Biomedis"],
      subtitle: "Olah limbah cair biomedis. Langsung di sumbernya.",
      description:
        "ECOKlien menggunakan teknologi elektrokimia canggih untuk mengolah dan mendisinfeksi limbah cair yang berpotensi terkontaminasi langsung di lokasi — tanpa tambahan bahan kimia pengolah, dalam sistem ringkas dan modular yang dirancang untuk fasilitas layanan kesehatan dan laboratorium.",
      buyNow: "Beli sekarang",
      getQuote: "Minta penawaran",
      buyDialog: {
        title: "Beli sistem ECOKlien",
        description: "Sampaikan data Anda dan tim penjualan kami akan menghubungi Anda dengan informasi harga, pengiriman, dan pemasangan.",
        close: "Tutup",
      },
      highlights: {
        noChemicals: "Tanpa tambahan bahan kimia",
        lowSludge: "Produksi lumpur rendah",
        microbeFree: "Bebas Mikroba",
        noOdor: "Tanpa Bau",
      },
    },
    treatmentFlow: {
      bandAlt: "Latar belakang cairan biomedis gelap",
      eyebrow: "APA YANG DIOLAH ECOKLIEN:",
      titleLines: ["Dari darah hingga", "cairan tubuh."],
      splashAlt: "Percikan cairan limbah biologis",
      fluidsBgAlt: "Latar belakang cairan",
      configurableNote: [
        "Pengolahan dapat dikonfigurasi sesuai karakteristik air limbah",
        "yang masuk dan kebutuhan aplikasinya.",
      ],
      streamAlt: "Aliran cairan yang bertransformasi",
      approachEyebrow: "PENDEKATAN ECOKLIEN",
      approachTitleLines: ["Pengolahan limbah cair biomedis,", "dengan cara baru"],
      approachText:
        "ECOKlien menggunakan teknologi elektrokimia canggih untuk mengolah dan mendisinfeksi limbah cair yang berpotensi terkontaminasi langsung di lokasi, membawa pengolahan lebih dekat ke tempat limbah dihasilkan, dengan sistem ringkas dan modular yang dirancang untuk mengurangi ketergantungan pada pengolahan kimia konvensional serta infrastruktur yang besar dan rumit.",
      viewConfigurations: "Lihat Konfigurasi",
      cards: {
        electrochemical: {
          title: "Teknologi elektrokimia",
          description:
            "Kontaminan didestabilisasi dan digumpalkan menjadi flok yang lebih besar sehingga lebih mudah dipisahkan dari cairan.",
        },
        onSite: {
          title: "Pengolahan di lokasi",
          description:
            "Dengan wastafel terpasang, sistem mengolah BML langsung di sumbernya sehingga mengurangi kebutuhan penyimpanan limbah cair berbahaya.",
        },
        noChemicals: {
          title: "Tanpa tambahan bahan kimia",
          description:
            "ECOKlien menjamin proses pengolahan yang aman tanpa perlu menangani zat berbahaya apa pun.",
        },
        noOdor: {
          title: "Tanpa bau. Tanpa bising",
          description:
            "Pengolahan elektrokimia lanjutan bekerja pada sisa kontaminan organik dan mikroorganisme.",
        },
      },
    },
    configurations: {
      backdropAlt: "Latar belakang cairan biomedis",
      eyebrow: "Sistem kami",
      titleLines: ["Tiga konfigurasi.", "Satu prinsip pengolahan."],
      intro:
        "Limbah cair biomedis tidak berasal dari satu sumber, dan fasilitas layanan kesehatan tidak beroperasi pada satu skala. ECOKlien menerapkan pendekatan pengolahan elektrokimia inti yang sama pada tiga konfigurasi, sehingga sistem dapat disesuaikan dengan volume, sumber, dan kebutuhan pengolahan fasilitas.",
      items: {
        v1: {
          title: "Sistem Pengolahan Limbah Cair Biomedis",
          subtitle: "(Sistem di Titik Sumber)",
          description:
            "Untuk sumber limbah cair biomedis yang lebih kecil atau terdesentralisasi. Dirancang untuk mengolah limbah cair lebih dekat ke tempat limbah dihasilkan, sehingga mengurangi kebutuhan mengumpulkan dan mengangkut air limbah terkontaminasi ke seluruh fasilitas.",
          bestSuited:
            "LABORATORIUM · AREA TINDAKAN · FASILITAS KESEHATAN KECIL · ALIRAN LIMBAH TERTENTU",
        },
        v2: {
          title: "Sistem Pengolahan Efluen Rumah Sakit",
          subtitle: "(Pengolahan fasilitas terdesentralisasi)",
          description:
            "Untuk fasilitas layanan kesehatan yang menghasilkan limbah cair biomedis dalam volume lebih besar dan lebih berkelanjutan. Sistem pengolahan ringkas yang dirancang untuk terintegrasi dengan infrastruktur fasilitas yang ada sekaligus memberikan pengolahan terkendali sebelum pembuangan atau penanganan lebih lanjut.",
          bestSuited:
            "RUMAH SAKIT · PUSAT DIAGNOSTIK · FASILITAS MULTI-DEPARTEMEN · KOMPLEKS LAYANAN KESEHATAN",
        },
        v3: {
          title: "Sistem Disinfeksi Limbah Cair Biomedis",
          subtitle: "(Sistem di Titik Sumber)",
          description:
            "Sistem disinfeksi elektrokimia untuk kontaminasi mikroba pada limbah cair biomedis. Ringkas dan mudah disesuaikan, dapat digunakan sebagai pengolahan khusus yang terintegrasi dalam proses pengolahan air limbah yang lebih luas bila diperlukan.",
          bestSuited: "RUMAH SAKIT · LABORATORIUM · PUSAT DIAGNOSTIK · FASILITAS KESEHATAN",
        },
      },
      viewDetailsFor: "Lihat detail untuk",
      bestSuitedFor: "Paling sesuai untuk:",
      viewConfiguration: "Lihat konfigurasi",
      ctaTitle: "Belum yakin konfigurasi mana yang sesuai dengan fasilitas Anda?",
      ctaText:
        "Sampaikan perkiraan volume air limbah, sumber, dan kebutuhan operasional Anda. Kami akan membantu menentukan konfigurasi ECOKlien yang tepat.",
      ctaButton: "Bicara dengan teknisi kami",
    },
    wasteSources: {
      eyebrow: "Permasalahannya",
      subtitle: "Dirancang khusus untuk tempat-tempat di mana layanan kesehatan dan ilmu pengetahuan berlangsung.",
      places: ["Laboratorium", "Area Diagnostik", "Ruang Tindakan", "Fasilitas Klinis"],
      title: "Limbah cair biomedis tidak berasal dari satu tempat.",
      paragraphs: [
        "Rumah sakit dan fasilitas layanan kesehatan menghasilkan limbah cair dari laboratorium, area diagnostik, ruang operasi, unit dialisis, dan lingkungan klinis lainnya. Aliran limbah ini dapat mengandung kontaminan biologis, polutan organik, dan zat lain yang memerlukan pengolahan yang tepat sebelum dibuang atau dimanfaatkan kembali.",
        "Tantangannya bukan sekadar mengumpulkan limbah.",
      ],
      conclusion: "Tetapi mengolahnya secara aman, efektif, dan praktis.",
    },
  }
);
