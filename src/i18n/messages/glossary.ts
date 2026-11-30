import { defineMessages } from "../messages";

/** Arabic plural forms (zero / one / two / few / many / other) picked by Intl.PluralRules. */
const arPlural = (n: number, forms: Record<Intl.LDMLPluralRule, string>) =>
  forms[new Intl.PluralRules("ar").select(n)];

const arTerms = (n: number) =>
  arPlural(n, {
    zero: `${n} مصطلح`,
    one: "مصطلح واحد",
    two: "مصطلحان",
    few: `${n} مصطلحات`,
    many: `${n} مصطلحًا`,
    other: `${n} مصطلح`,
  });

const arDefinitions = (n: number) =>
  arPlural(n, {
    zero: `${n} تعريف`,
    one: "تعريف واحد",
    two: "تعريفان",
    few: `${n} تعريفات`,
    many: `${n} تعريفًا`,
    other: `${n} تعريف`,
  });

/** Number + noun after "من أصل" (out of): 3–10 take the plural, 11–99 the accusative singular. */
const arOutOf = (n: number) =>
  arPlural(n, {
    zero: `${n} مصطلح`,
    one: `${n} مصطلح`,
    two: `${n} مصطلح`,
    few: `${n} مصطلحات`,
    many: `${n} مصطلحًا`,
    other: `${n} مصطلح`,
  });

/** All visible text on the glossary index (/glossary) and term pages (/glossary/[slug]). */
export const glossaryMessages = defineMessages(
  {
    meta: {
      title: "Glossary - EcoKlien | The Biomedical Glossary",
      description:
        "Key terms around biomedical liquid waste, hospital wastewater, antimicrobial resistance, BOD, sludge and waterborne diseases.",
      termTitle: (title: string) => `${title} - EcoKlien Glossary`,
    },
    breadcrumb: {
      home: "HOME",
      media: "MEDIA",
      glossary: "GLOSSARY",
    },
    hero: {
      eyebrow: "GLOSSARY",
      titleLines: ["The biomedical", "glossary."],
      description:
        "A clearer understanding of the words behind safer healthcare. Explore key terms in biomedical waste, water and treatment.",
    },
    index: {
      searchPlaceholder: "Search the glossary...",
      searchLabel: "Search the glossary",
      clearSearch: "Clear search",
      termCount: (n: number) => `${n} TERMS`,
      letterFilterLabel: "Filter by letter",
      allTerms: "All terms",
      title: "Explore the terms.",
      definitionCount: (n: number) => `A–Z / ${n} DEFINITIONS`,
      emptyTitle: (query: string) => `No terms match your search “${query}”.`,
      emptyHint: "Try a different keyword or reset the letter filter.",
      showAll: "Show all terms",
      footnoteAll: (total: number) => `Showing all ${total} terms from the ECOKlien biomedical glossary.`,
      footnoteSome: (shown: number, total: number) =>
        `Showing ${shown} of ${total} terms from the ECOKlien biomedical glossary.`,
    },
    term: {
      eyebrow: "THE BIOMEDICAL GLOSSARY",
      termGuide: "TERM GUIDE",
      inSimpleTerms: "IN SIMPLE TERMS",
      inThisGuide: "IN THIS GUIDE",
      sidebarTitleLines: ["Clarity for your", "facility."],
      sidebarText: "Have a question about your waste stream or treatment requirements? Speak with our team.",
      contactUs: "Contact Us",
      sourcesTitle: "Sources & further reading",
      sourcesNav: "Sources",
      disclaimer:
        "This glossary is for general awareness. Treatment, discharge and reuse must meet applicable local regulations and facility-specific requirements.",
      previousTerm: "PREVIOUS TERM",
      nextTerm: "NEXT TERM",
      keepExploring: "Keep exploring.",
      backToGlossary: "← Back to glossary",
      readDefinition: "Read definition",
    },
  },
  {
    meta: {
      title: "Glosario - EcoKlien | El glosario biomédico",
      description:
        "Términos clave sobre residuos líquidos biomédicos, aguas residuales hospitalarias, resistencia a los antimicrobianos, BOD, lodos y enfermedades transmitidas por el agua.",
      termTitle: (title: string) => `${title} - Glosario de EcoKlien`,
    },
    breadcrumb: {
      home: "INICIO",
      media: "MEDIOS",
      glossary: "GLOSARIO",
    },
    hero: {
      eyebrow: "GLOSARIO",
      titleLines: ["El glosario", "biomédico."],
      description:
        "Una comprensión más clara de las palabras que sustentan una atención sanitaria más segura. Explore los términos clave sobre residuos biomédicos, agua y tratamiento.",
    },
    index: {
      searchPlaceholder: "Buscar en el glosario...",
      searchLabel: "Buscar en el glosario",
      clearSearch: "Borrar búsqueda",
      termCount: (n: number) => (n === 1 ? "1 TÉRMINO" : `${n} TÉRMINOS`),
      letterFilterLabel: "Filtrar por letra",
      allTerms: "Todos los términos",
      title: "Explore los términos.",
      definitionCount: (n: number) => (n === 1 ? "A–Z / 1 DEFINICIÓN" : `A–Z / ${n} DEFINICIONES`),
      emptyTitle: (query: string) => `Ningún término coincide con su búsqueda “${query}”.`,
      emptyHint: "Pruebe con otra palabra clave o restablezca el filtro por letra.",
      showAll: "Mostrar todos los términos",
      footnoteAll: (total: number) => `Se muestran los ${total} términos del glosario biomédico de ECOKlien.`,
      footnoteSome: (shown: number, total: number) =>
        `Se muestran ${shown} de ${total} términos del glosario biomédico de ECOKlien.`,
    },
    term: {
      eyebrow: "EL GLOSARIO BIOMÉDICO",
      termGuide: "GUÍA DEL TÉRMINO",
      inSimpleTerms: "EN POCAS PALABRAS",
      inThisGuide: "EN ESTA GUÍA",
      sidebarTitleLines: ["Claridad para", "su instalación."],
      sidebarText:
        "¿Tiene alguna pregunta sobre su flujo de residuos o sus requisitos de tratamiento? Hable con nuestro equipo.",
      contactUs: "Contáctenos",
      sourcesTitle: "Fuentes y lecturas adicionales",
      sourcesNav: "Fuentes",
      disclaimer:
        "Este glosario tiene fines de información general. El tratamiento, el vertido y la reutilización deben cumplir la normativa local aplicable y los requisitos específicos de cada instalación.",
      previousTerm: "TÉRMINO ANTERIOR",
      nextTerm: "TÉRMINO SIGUIENTE",
      keepExploring: "Siga explorando.",
      backToGlossary: "← Volver al glosario",
      readDefinition: "Leer definición",
    },
  },
  {
    meta: {
      title: "المسرد - EcoKlien | مسرد المصطلحات الطبية الحيوية",
      description:
        "مصطلحات رئيسية حول النفايات الطبية الحيوية السائلة، ومياه الصرف في المستشفيات، ومقاومة مضادات الميكروبات، وBOD، والحمأة، والأمراض المنقولة بالمياه.",
      termTitle: (title: string) => `${title} - مسرد EcoKlien`,
    },
    breadcrumb: {
      home: "الرئيسية",
      media: "الوسائط",
      glossary: "المسرد",
    },
    hero: {
      eyebrow: "المسرد",
      titleLines: ["مسرد المصطلحات", "الطبية الحيوية."],
      description:
        "فهمٌ أوضح للمصطلحات التي تقوم عليها رعاية صحية أكثر أمانًا. استكشف المصطلحات الرئيسية في مجالات النفايات الطبية الحيوية والمياه والمعالجة.",
    },
    index: {
      searchPlaceholder: "ابحث في المسرد...",
      searchLabel: "ابحث في المسرد",
      clearSearch: "مسح البحث",
      termCount: arTerms,
      letterFilterLabel: "التصفية حسب الحرف",
      allTerms: "جميع المصطلحات",
      title: "استكشف المصطلحات.",
      definitionCount: (n: number) => `أ–ي / ${arDefinitions(n)}`,
      emptyTitle: (query: string) => `لا توجد مصطلحات تطابق بحثك «${query}».`,
      // The letter filter is hidden in Arabic, so the hint only mentions the keyword.
      emptyHint: "جرّب كلمة مفتاحية مختلفة.",
      showAll: "عرض جميع المصطلحات",
      footnoteAll: (total: number) => `عرض جميع مصطلحات مسرد ECOKlien الطبي الحيوي (${arTerms(total)}).`,
      footnoteSome: (shown: number, total: number) =>
        `عرض ${shown} من أصل ${arOutOf(total)} من مسرد ECOKlien الطبي الحيوي.`,
    },
    term: {
      eyebrow: "مسرد المصطلحات الطبية الحيوية",
      termGuide: "دليل المصطلح",
      inSimpleTerms: "بعبارات بسيطة",
      inThisGuide: "في هذا الدليل",
      sidebarTitleLines: ["وضوحٌ", "لمنشأتك."],
      sidebarText: "هل لديك سؤال حول تدفّق النفايات لديك أو متطلبات المعالجة؟ تحدّث مع فريقنا.",
      contactUs: "اتصل بنا",
      sourcesTitle: "المصادر وقراءات إضافية",
      sourcesNav: "المصادر",
      disclaimer:
        "هذا المسرد لأغراض التوعية العامة. ويجب أن تستوفي عمليات المعالجة والتصريف وإعادة الاستخدام اللوائح المحلية المعمول بها والمتطلبات الخاصة بكل منشأة.",
      previousTerm: "المصطلح السابق",
      nextTerm: "المصطلح التالي",
      keepExploring: "واصل الاستكشاف.",
      backToGlossary: "→ العودة إلى المسرد",
      readDefinition: "اقرأ التعريف",
    },
  },
  // th
  {
    meta: {
      title: "อภิธานศัพท์ - EcoKlien | อภิธานศัพท์ชีวการแพทย์",
      description:
        "คำศัพท์สำคัญเกี่ยวกับของเสียเหลวชีวการแพทย์ น้ำเสียโรงพยาบาล การดื้อยาต้านจุลชีพ BOD ตะกอน และโรคที่มีน้ำเป็นสื่อ",
      termTitle: (title: string) => `${title} - อภิธานศัพท์ EcoKlien`,
    },
    breadcrumb: {
      home: "หน้าแรก",
      media: "สื่อ",
      glossary: "อภิธานศัพท์",
    },
    hero: {
      eyebrow: "อภิธานศัพท์",
      titleLines: ["อภิธานศัพท์", "ชีวการแพทย์"],
      description:
        "ทำความเข้าใจคำศัพท์เบื้องหลังการดูแลสุขภาพที่ปลอดภัยยิ่งขึ้น สำรวจคำสำคัญด้านของเสียชีวการแพทย์ น้ำ และการบำบัด",
    },
    index: {
      searchPlaceholder: "ค้นหาในอภิธานศัพท์...",
      searchLabel: "ค้นหาในอภิธานศัพท์",
      clearSearch: "ล้างการค้นหา",
      termCount: (n: number) => `${n} คำศัพท์`,
      letterFilterLabel: "กรองตามตัวอักษร",
      allTerms: "คำศัพท์ทั้งหมด",
      title: "สำรวจคำศัพท์",
      definitionCount: (n: number) => `A–Z / ${n} คำนิยาม`,
      emptyTitle: (query: string) => `ไม่พบคำศัพท์ที่ตรงกับ “${query}”`,
      emptyHint: "ลองใช้คำค้นอื่น หรือรีเซ็ตตัวกรองตัวอักษร",
      showAll: "แสดงคำศัพท์ทั้งหมด",
      footnoteAll: (total: number) => `แสดงคำศัพท์ทั้งหมด ${total} คำจากอภิธานศัพท์ชีวการแพทย์ของ ECOKlien`,
      footnoteSome: (shown: number, total: number) =>
        `แสดง ${shown} จาก ${total} คำศัพท์ในอภิธานศัพท์ชีวการแพทย์ของ ECOKlien`,
    },
    term: {
      eyebrow: "อภิธานศัพท์ชีวการแพทย์",
      termGuide: "คู่มือคำศัพท์",
      inSimpleTerms: "อธิบายแบบง่าย",
      inThisGuide: "ในคู่มือนี้",
      sidebarTitleLines: ["ความชัดเจน", "สำหรับสถานที่ของคุณ"],
      sidebarText: "มีคำถามเกี่ยวกับของเสียหรือข้อกำหนดการบำบัดของคุณ? พูดคุยกับทีมงานของเรา",
      contactUs: "ติดต่อเรา",
      sourcesTitle: "แหล่งอ้างอิงและอ่านเพิ่มเติม",
      sourcesNav: "แหล่งอ้างอิง",
      disclaimer:
        "อภิธานศัพท์นี้จัดทำขึ้นเพื่อให้ความรู้ทั่วไป การบำบัด การปล่อยทิ้ง และการนำกลับมาใช้ใหม่ ต้องเป็นไปตามกฎหมายท้องถิ่นที่เกี่ยวข้องและข้อกำหนดเฉพาะของแต่ละสถานที่",
      previousTerm: "คำก่อนหน้า",
      nextTerm: "คำถัดไป",
      keepExploring: "สำรวจต่อ",
      backToGlossary: "← กลับไปที่อภิธานศัพท์",
      readDefinition: "อ่านคำนิยาม",
    },
  },
  // hi
  {
    meta: {
      title: "शब्दावली - EcoKlien | बायोमेडिकल शब्दावली",
      description:
        "बायोमेडिकल तरल अपशिष्ट, अस्पताल अपशिष्ट जल, रोगाणुरोधी प्रतिरोध, BOD, स्लज और जलजनित रोगों से जुड़े प्रमुख शब्द।",
      termTitle: (title: string) => `${title} - EcoKlien शब्दावली`,
    },
    breadcrumb: {
      home: "होम",
      media: "मीडिया",
      glossary: "शब्दावली",
    },
    hero: {
      eyebrow: "शब्दावली",
      titleLines: ["बायोमेडिकल", "शब्दावली।"],
      description:
        "सुरक्षित स्वास्थ्य सेवा से जुड़े शब्दों की स्पष्ट समझ। बायोमेडिकल अपशिष्ट, जल और उपचार के प्रमुख शब्द जानें।",
    },
    index: {
      searchPlaceholder: "शब्दावली में खोजें...",
      searchLabel: "शब्दावली में खोजें",
      clearSearch: "खोज साफ़ करें",
      termCount: (n: number) => `${n} शब्द`,
      letterFilterLabel: "अक्षर के अनुसार फ़िल्टर करें",
      allTerms: "सभी शब्द",
      title: "शब्दों को जानें।",
      definitionCount: (n: number) => `A–Z / ${n} परिभाषाएँ`,
      emptyTitle: (query: string) => `आपकी खोज “${query}” से कोई शब्द मेल नहीं खाता।`,
      emptyHint: "कोई दूसरा कीवर्ड आज़माएँ या अक्षर फ़िल्टर रीसेट करें।",
      showAll: "सभी शब्द दिखाएँ",
      footnoteAll: (total: number) => `ECOKlien बायोमेडिकल शब्दावली के सभी ${total} शब्द दिखाए जा रहे हैं।`,
      footnoteSome: (shown: number, total: number) =>
        `ECOKlien बायोमेडिकल शब्दावली के ${total} में से ${shown} शब्द दिखाए जा रहे हैं।`,
    },
    term: {
      eyebrow: "बायोमेडिकल शब्दावली",
      termGuide: "शब्द मार्गदर्शिका",
      inSimpleTerms: "सरल शब्दों में",
      inThisGuide: "इस मार्गदर्शिका में",
      sidebarTitleLines: ["आपके संस्थान के लिए", "स्पष्टता।"],
      sidebarText: "अपनी अपशिष्ट धारा या उपचार आवश्यकताओं के बारे में कोई प्रश्न है? हमारी टीम से बात करें।",
      contactUs: "संपर्क करें",
      sourcesTitle: "स्रोत और आगे पढ़ें",
      sourcesNav: "स्रोत",
      disclaimer:
        "यह शब्दावली सामान्य जानकारी के लिए है। उपचार, निस्सरण और पुन: उपयोग लागू स्थानीय नियमों और संस्थान-विशिष्ट आवश्यकताओं के अनुरूप होना चाहिए।",
      previousTerm: "पिछला शब्द",
      nextTerm: "अगला शब्द",
      keepExploring: "और जानें।",
      backToGlossary: "← शब्दावली पर वापस जाएँ",
      readDefinition: "परिभाषा पढ़ें",
    },
  },
  // vi
  {
    meta: {
      title: "Thuật ngữ - EcoKlien | Từ điển thuật ngữ y sinh",
      description:
        "Các thuật ngữ chính về chất thải lỏng y tế, nước thải bệnh viện, kháng kháng sinh, BOD, bùn thải và các bệnh lây truyền qua nước.",
      termTitle: (title: string) => `${title} - Thuật ngữ EcoKlien`,
    },
    breadcrumb: {
      home: "TRANG CHỦ",
      media: "TRUYỀN THÔNG",
      glossary: "THUẬT NGỮ",
    },
    hero: {
      eyebrow: "THUẬT NGỮ",
      titleLines: ["Từ điển", "thuật ngữ y sinh."],
      description:
        "Hiểu rõ hơn những thuật ngữ đằng sau một nền y tế an toàn hơn. Khám phá các thuật ngữ chính về chất thải y tế, nước và xử lý.",
    },
    index: {
      searchPlaceholder: "Tìm trong từ điển thuật ngữ...",
      searchLabel: "Tìm trong từ điển thuật ngữ",
      clearSearch: "Xóa tìm kiếm",
      termCount: (n: number) => `${n} THUẬT NGỮ`,
      letterFilterLabel: "Lọc theo chữ cái",
      allTerms: "Tất cả thuật ngữ",
      title: "Khám phá các thuật ngữ.",
      definitionCount: (n: number) => `A–Z / ${n} ĐỊNH NGHĨA`,
      emptyTitle: (query: string) => `Không có thuật ngữ nào khớp với “${query}”.`,
      emptyHint: "Hãy thử từ khóa khác hoặc đặt lại bộ lọc chữ cái.",
      showAll: "Hiển thị tất cả thuật ngữ",
      footnoteAll: (total: number) => `Đang hiển thị tất cả ${total} thuật ngữ trong từ điển y sinh ECOKlien.`,
      footnoteSome: (shown: number, total: number) =>
        `Đang hiển thị ${shown} trên ${total} thuật ngữ trong từ điển y sinh ECOKlien.`,
    },
    term: {
      eyebrow: "TỪ ĐIỂN THUẬT NGỮ Y SINH",
      termGuide: "HƯỚNG DẪN THUẬT NGỮ",
      inSimpleTerms: "NÓI ĐƠN GIẢN",
      inThisGuide: "TRONG HƯỚNG DẪN NÀY",
      sidebarTitleLines: ["Rõ ràng cho", "cơ sở của bạn."],
      sidebarText: "Bạn có câu hỏi về dòng chất thải hoặc yêu cầu xử lý của mình? Hãy trao đổi với đội ngũ của chúng tôi.",
      contactUs: "Liên hệ",
      sourcesTitle: "Nguồn & tài liệu tham khảo",
      sourcesNav: "Nguồn",
      disclaimer:
        "Từ điển thuật ngữ này chỉ nhằm mục đích nâng cao nhận thức chung. Việc xử lý, xả thải và tái sử dụng phải tuân thủ các quy định hiện hành tại địa phương và yêu cầu riêng của từng cơ sở.",
      previousTerm: "THUẬT NGỮ TRƯỚC",
      nextTerm: "THUẬT NGỮ TIẾP THEO",
      keepExploring: "Tiếp tục khám phá.",
      backToGlossary: "← Quay lại từ điển thuật ngữ",
      readDefinition: "Đọc định nghĩa",
    },
  },
  // id
  {
    meta: {
      title: "Glosarium - EcoKlien | Glosarium Biomedis",
      description:
        "Istilah-istilah kunci seputar limbah cair biomedis, air limbah rumah sakit, resistansi antimikroba, BOD, lumpur, dan penyakit yang ditularkan melalui air.",
      termTitle: (title: string) => `${title} - Glosarium EcoKlien`,
    },
    breadcrumb: {
      home: "BERANDA",
      media: "MEDIA",
      glossary: "GLOSARIUM",
    },
    hero: {
      eyebrow: "GLOSARIUM",
      titleLines: ["Glosarium", "biomedis."],
      description:
        "Pemahaman yang lebih jelas tentang istilah-istilah di balik layanan kesehatan yang lebih aman. Jelajahi istilah kunci seputar limbah biomedis, air, dan pengolahan.",
    },
    index: {
      searchPlaceholder: "Cari di glosarium...",
      searchLabel: "Cari di glosarium",
      clearSearch: "Hapus pencarian",
      termCount: (n: number) => `${n} ISTILAH`,
      letterFilterLabel: "Filter berdasarkan huruf",
      allTerms: "Semua istilah",
      title: "Jelajahi istilahnya.",
      definitionCount: (n: number) => `A–Z / ${n} DEFINISI`,
      emptyTitle: (query: string) => `Tidak ada istilah yang cocok dengan pencarian “${query}”.`,
      emptyHint: "Coba kata kunci lain atau atur ulang filter huruf.",
      showAll: "Tampilkan semua istilah",
      footnoteAll: (total: number) => `Menampilkan seluruh ${total} istilah dari glosarium biomedis ECOKlien.`,
      footnoteSome: (shown: number, total: number) =>
        `Menampilkan ${shown} dari ${total} istilah dari glosarium biomedis ECOKlien.`,
    },
    term: {
      eyebrow: "GLOSARIUM BIOMEDIS",
      termGuide: "PANDUAN ISTILAH",
      inSimpleTerms: "SECARA SEDERHANA",
      inThisGuide: "DALAM PANDUAN INI",
      sidebarTitleLines: ["Kejelasan untuk", "fasilitas Anda."],
      sidebarText: "Punya pertanyaan tentang aliran limbah atau kebutuhan pengolahan Anda? Bicarakan dengan tim kami.",
      contactUs: "Hubungi Kami",
      sourcesTitle: "Sumber & bacaan lanjutan",
      sourcesNav: "Sumber",
      disclaimer:
        "Glosarium ini ditujukan sebagai informasi umum. Pengolahan, pembuangan, dan pemanfaatan ulang harus memenuhi peraturan setempat yang berlaku serta persyaratan khusus fasilitas.",
      previousTerm: "ISTILAH SEBELUMNYA",
      nextTerm: "ISTILAH BERIKUTNYA",
      keepExploring: "Terus jelajahi.",
      backToGlossary: "← Kembali ke glosarium",
      readDefinition: "Baca definisi",
    },
  }
);
