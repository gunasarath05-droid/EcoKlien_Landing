import type { GalleryTranslations } from "../../gallery";

/**
 * Hindi gallery translations: text fields only, keyed by `id` (see src/i18n/README.md).
 * Images, links and category values come from src/data/gallery.ts.
 * Event names that are proper nouns (Medlab Middle East, certificate show names) stay as written.
 */

export const productGallery: GalleryTranslations["productGallery"] = [
  {
    id: "v1",
    title: "बायोमेडिकल तरल अपशिष्ट उपचार सिस्टम",
    subtitle: "स्रोत-बिंदु सिस्टम",
    filterLabel: "बायोमेडिकल उपचार",
    description:
      "छोटे या विकेंद्रीकृत बायोमेडिकल तरल अपशिष्ट स्रोतों के लिए। कॉम्पैक्ट, ऑन-साइट इलेक्ट्रोकेमिकल रिएक्टर, जो उपचार को उस स्थान के निकट लाता है जहाँ अपशिष्ट उत्पन्न होता है।",
    designedFor: "प्रयोगशालाएँ • प्रक्रिया क्षेत्र • छोटे स्वास्थ्य सेवा संस्थान",
    views: [
      {
        id: "v1-1",
        title: "नया बायोमेडिकल उपचार सिस्टम",
        viewTag: "सामने का दृश्य",
        description: "कॉम्पैक्ट ऑन-साइट इलेक्ट्रोकेमिकल रिएक्टर सिस्टम का सामने से प्रदर्शन दृश्य।",
      },
      {
        id: "v1-2",
        title: "नया BML सिस्टम",
        viewTag: "तिरछा दृश्य",
        description: "नए BML सिस्टम का तिरछा दृश्य, जिसमें इसका टचस्क्रीन कंट्रोल पैनल और इनलेट पोर्ट दिखाई देते हैं।",
      },
      {
        id: "v1-3",
        title: "बायोमेडिकल अपशिष्ट जल उपचार सिस्टम",
        viewTag: "तिरछा परिप्रेक्ष्य",
        description:
          "कम जगह घेरने वाला एनक्लोज़र, जिसे प्रक्रिया कक्षों और प्रयोगशाला संग्रह क्षेत्रों में फ़िट होने के लिए डिज़ाइन किया गया है।",
      },
      {
        id: "v1-4",
        title: "बायोमेडिकल अपशिष्ट जल उपचार सिस्टम",
        viewTag: "कैबिनेट लेआउट",
        description:
          "बाहरी प्लंबिंग कनेक्शन, इनलेट/आउटलेट पोर्ट और आपातकालीन आइसोलेशन इंटरफ़ेस।",
      },
      {
        id: "v1-5",
        title: "बायोमेडिकल अपशिष्ट जल उपचार सिस्टम",
        viewTag: "एनक्लोज़र का पार्श्व दृश्य",
        description:
          "परेशानी-मुक्त रखरखाव के लिए पार्श्व वेंटिलेशन लूवर और एर्गोनोमिक एक्सेस पॉइंट।",
      },
    ],
  },
  {
    id: "v2",
    title: "अस्पताल एफ्लुएंट उपचार सिस्टम",
    subtitle: "विकेंद्रीकृत संस्थान-स्तरीय उपचार",
    filterLabel: "अस्पताल एफ्लुएंट",
    description:
      "बड़ी और अधिक निरंतर अपशिष्ट जल मात्रा के लिए। मॉड्यूलर इलेक्ट्रोकेमिकल संरचना, जिसे स्वास्थ्य सेवा संस्थान की अपशिष्ट जल प्लंबिंग में सीधे एकीकृत होने के लिए डिज़ाइन किया गया है।",
    designedFor: "अस्पताल • डायग्नोस्टिक केंद्र • स्वास्थ्य सेवा परिसर",
    views: [
      {
        id: "v2-1",
        title: "अस्पताल एफ्लुएंट उपचार सिस्टम (सामने)",
        viewTag: "सामने का दृश्य",
        description:
          "मुख्य सामने का दृश्य, जिसमें दो-चरणीय इलेक्ट्रोकेमिकल अभिक्रिया कक्ष मॉड्यूल दिखाई देते हैं।",
      },
      {
        id: "v2-2",
        title: "अस्पताल एफ्लुएंट उपचार सिस्टम (दायाँ भाग)",
        viewTag: "दाईं ओर का दृश्य",
        description:
          "दाईं ओर का प्रोफ़ाइल, जिसमें हाइड्रोलिक मैनिफ़ोल्ड पाइपिंग और द्वितीयक रिएक्टर का इलेक्ट्रोड हाउसिंग दिखाई देता है।",
      },
      {
        id: "v2-3",
        title: "अस्पताल एफ्लुएंट उपचार सिस्टम (बायाँ भाग)",
        viewTag: "बाईं ओर का दृश्य",
        description:
          "बाईं ओर का प्रोफ़ाइल दृश्य, जिसमें रासायनिक फ़ीड की आवश्यकता समाप्त करने वाला कक्ष और पावर डिलीवरी मॉड्यूल दिखाई देते हैं।",
      },
      {
        id: "v2-4",
        title: "अस्पताल एफ्लुएंट उपचार सिस्टम — कंट्रोल पैनल",
        viewTag: "HMI टचस्क्रीन",
        description: "उपचार प्रक्रिया की निगरानी और नियंत्रण के लिए HMI टचस्क्रीन।",
      },
      {
        id: "v2-5",
        title: "अस्पताल एफ्लुएंट उपचार सिस्टम",
        viewTag: "आइसोमेट्रिक अवलोकन",
        description:
          "निरंतर स्वास्थ्य सेवा भार के लिए इंजीनियर की गई संपूर्ण औद्योगिक, मॉड्यूलर स्किड-माउंटेड असेंबली।",
      },
    ],
  },
  {
    id: "v3",
    title: "बायोमेडिकल तरल अपशिष्ट कीटाणुशोधन सिस्टम",
    subtitle: "स्रोत-बिंदु सिस्टम",
    filterLabel: "कीटाणुशोधन सिस्टम",
    description:
      "एक समर्पित उपचार चरण के रूप में या व्यापक अपशिष्ट जल उपचार प्रक्रिया के हिस्से के रूप में इलेक्ट्रोकेमिकल कीटाणुशोधन, जो खतरनाक रसायनों के प्रबंधन के बिना रोगजनकों को निष्क्रिय करता है।",
    designedFor: "अस्पताल • प्रयोगशालाएँ • स्वास्थ्य सेवा संस्थान",
    views: [
      {
        id: "v3-1",
        title: "समर्पित इलेक्ट्रोकेमिकल कीटाणुशोधन यूनिट",
        viewTag: "सिस्टम अवलोकन",
        description:
          "समर्पित इलेक्ट्रोकेमिकल कीटाणुशोधन यूनिट, जो खतरनाक पदार्थों के भंडारण के बिना बैक्टीरियल रोगजनकों को समाप्त करती है।",
      },
      {
        id: "v3-2",
        title: "समर्पित कीटाणुशोधन यूनिट",
        viewTag: "सामने का दृश्य",
        description: "कीटाणुशोधन यूनिट का सामने का दृश्य, जिसमें इसका टचस्क्रीन पैनल, इनलेट पोर्ट और एकीकृत सिंक दिखाई देते हैं।",
      },
    ],
  },
];

export const galleryEvents: GalleryTranslations["galleryEvents"] = [
  {
    id: "medical-expo-new-delhi-2026",
    title: "Medical Expo 2026 — नई दिल्ली",
    filterLabel: "नई दिल्ली 2026",
    location: "प्रगति मैदान, नई दिल्ली, भारत",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · MEDICAL EXPO नई दिल्ली · अक्टूबर 2026",
  },
  {
    id: "medicall-chennai-2026",
    title: "Medicall Chennai 2026",
    filterLabel: "चेन्नई 2026",
    location: "चेन्नई, भारत",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · MEDICALL CHENNAI 2026",
  },
  {
    id: "medicall-hyderabad-2025",
    title: "Medicall प्रदर्शनी 2025 — हैदराबाद",
    filterLabel: "हैदराबाद 2025",
    location: "HITEX प्रदर्शनी केंद्र, हैदराबाद",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · MEDICALL हैदराबाद 2025",
  },
  {
    id: "nepal-medical-show-2025",
    title: "Nepal Medical Show 2025",
    filterLabel: "नेपाल 2025",
    location: "काठमांडू, नेपाल",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · NEPAL MEDICAL SHOW 2025",
  },
  {
    id: "nepal-medical-show-2024",
    title: "Nepal Medical Show 2024",
    filterLabel: "नेपाल 2024",
    location: "भृकुटी मंडप, काठमांडू, नेपाल",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · NEPAL MEDICAL SHOW 2024",
  },
  {
    id: "bangkok-medical-expo-2023",
    title: "Bangkok Medical Expo 2023",
    filterLabel: "बैंकॉक 2023",
    location: "बैंकॉक, थाईलैंड",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · BANGKOK MEDICAL EXPO · सितंबर 2023",
  },
  {
    id: "vietnam-medi-pharm-2023",
    title: "Vietnam Medi-Pharm Expo 2023",
    filterLabel: "वियतनाम 2023",
    location: "वियतनाम",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · VIETNAM MEDI-PHARM EXPO 2023",
  },
  {
    id: "ishwmcon-2023",
    title: "ISHWMCON 2023",
    filterLabel: "ISHWMCON 2023",
    location: "भारत",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · ISHWMCON 2023",
  },
  {
    id: "east-africa-pharma-lab-expo-2023",
    title: "East Africa Pharma & Lab Expo 2023",
    filterLabel: "केन्या 2023",
    location: "Kenyatta International Convention Centre, नैरोबी, केन्या",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · EAST AFRICA PHARMA & LAB EXPO · अक्टूबर 2023",
  },
  {
    id: "medlab-dubai-2023",
    title: "Medlab Middle East 2023 — दुबई",
    filterLabel: "दुबई 2023",
    location: "दुबई वर्ल्ड ट्रेड सेंटर, संयुक्त अरब अमीरात",
    eyebrow: "कार्यक्रम और प्रदर्शनियाँ · MEDLAB MIDDLE EAST 2023",
  },
];

export const galleryPhotos: GalleryTranslations["galleryPhotos"] = [
  { id: "medical-expo-new-delhi-2026-01", title: "ECOKlien स्टॉल", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-02", title: "स्टॉल पर आगंतुक", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-03", title: "उत्पाद प्रदर्शन", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-04", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-05", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-06", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-07", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-08", title: "स्टॉल पर आगंतुक", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-09", title: "ECOKlien स्टॉल", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-10", title: "स्टॉल पर आगंतुक", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-11", title: "स्टॉल पर आगंतुक", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-12", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-13", title: "एक आगंतुक के साथ बैठक", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-14", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medical-expo-new-delhi-2026-15", title: "ECOKlien स्टॉल", eyebrow: "MEDICAL EXPO / नई दिल्ली 2026" },
  { id: "medicall-chennai-2026-01", title: "स्टॉल पर आगंतुक", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-02", title: "उत्पाद प्रदर्शन", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-03", title: "ECOKlien स्टॉल", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-04", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-05", title: "उत्पाद प्रदर्शन", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-06", title: "स्टॉल पर आगंतुक", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-07", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-08", title: "स्टॉल पर आगंतुक", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-09", title: "ECOKlien स्टॉल", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-10", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-11", title: "प्रदर्शित सिस्टम", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-12", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-13", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-14", title: "ECOKlien टीम", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-chennai-2026-15", title: "ECOKlien टीम", eyebrow: "MEDICALL / चेन्नई 2026" },
  { id: "medicall-hyderabad-2025-01", title: "आगंतुकों के साथ चर्चा", eyebrow: "MEDICALL / हैदराबाद 2025" },
  { id: "medicall-hyderabad-2025-02", title: "उत्पाद प्रदर्शन", eyebrow: "MEDICALL / हैदराबाद 2025" },
  { id: "medicall-hyderabad-2025-03", title: "एक आगंतुक के साथ बैठक", eyebrow: "MEDICALL / हैदराबाद 2025" },
  { id: "nepal-medical-show-2025-01", title: "ECOKlien टीम", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2025-02", title: "उत्पाद प्रदर्शन", eyebrow: "NEPAL MEDICAL SHOW / 2025" },
  { id: "nepal-medical-show-2024-01", title: "प्रदर्शनी स्थल", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-02", title: "स्टॉल पर आगंतुक", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-03", title: "स्टॉल पर आगंतुक", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-04", title: "ECOKlien स्टॉल", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-05", title: "उत्पाद प्रदर्शन", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-06", title: "आगंतुकों के साथ चर्चा", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-07", title: "ECOKlien स्टॉल", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-08", title: "स्टॉल पर आगंतुक", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-09", title: "प्रदर्शित सिस्टम", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-10", title: "उत्पाद प्रदर्शन", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "nepal-medical-show-2024-11", title: "उत्पाद प्रदर्शन", eyebrow: "NEPAL MEDICAL SHOW / 2024" },
  { id: "bangkok-medical-expo-2023-01", title: "एक आगंतुक के साथ बैठक", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-02", title: "स्टॉल पर आगंतुक", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-03", title: "स्टॉल पर आगंतुक", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-04", title: "आगंतुकों के साथ चर्चा", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "bangkok-medical-expo-2023-05", title: "स्टॉल पर आगंतुक", eyebrow: "BANGKOK MEDICAL EXPO / 2023" },
  { id: "vietnam-medi-pharm-2023-01", title: "इंडिया पवेलियन", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-02", title: "एक आगंतुक के साथ बैठक", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-03", title: "ECOKlien स्टॉल", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-04", title: "ECOKlien स्टॉल", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-05", title: "उत्पाद प्रदर्शन", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-06", title: "इंडिया पवेलियन", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "vietnam-medi-pharm-2023-07", title: "आगंतुकों के साथ चर्चा", eyebrow: "VIETNAM MEDI-PHARM / 2023" },
  { id: "ishwmcon-2023-01", title: "प्रदर्शनी स्थल", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-02", title: "ECOKlien टीम", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-03", title: "ECOKlien स्टॉल", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-04", title: "उत्पाद प्रदर्शन", eyebrow: "ISHWMCON / 2023" },
  { id: "ishwmcon-2023-05", title: "प्रदर्शित सिस्टम", eyebrow: "ISHWMCON / 2023" },
];

export const galleryVideos: GalleryTranslations["galleryVideos"] = [
  { id: "medicall-chennai-2026-video", title: "Medicall चेन्नई 2026 — 47वें संस्करण में ECOKlien", eyebrow: "कार्यक्रम / MEDICALL चेन्नई 2026", description: "चेन्नई में 47वीं Medicall प्रदर्शनी में ECOKlien स्टॉल की झलकियाँ: अस्पतालों और प्रयोगशालाओं के लिए बायोमेडिकल तरल अपशिष्ट उपचार का लाइव प्रदर्शन।" },
  { id: "medical-expo-new-delhi-2026-video", title: "Medical Expo 2026, नई दिल्ली में ECOKlien", eyebrow: "कार्यक्रम / नई दिल्ली 2026", description: "प्रगति मैदान, नई दिल्ली में ECOKlien स्टॉल की एक झलक, जहाँ बायोमेडिकल तरल अपशिष्ट का ऑन-साइट उपचार दिखाया गया।" },
  { id: "medlab-dubai-2023-video", title: "Medlab Middle East 2023, दुबई में ECOKlien", eyebrow: "MEDLAB MIDDLE EAST 2023", description: "दुबई वर्ल्ड ट्रेड सेंटर में ECOKlien द्वारा इलेक्ट्रोकेमिकल कीटाणुशोधन और स्रोत पर उपचार का प्रदर्शन।" },
];

export const galleryCertificates: GalleryTranslations["galleryCertificates"] = [
  { id: "nepal-medical-show-2025-certificate", title: "EEPC India — Nepal Medical Show 2025", eyebrow: "भागीदारी प्रमाणपत्र / 2025" },
  { id: "nepal-medical-show-2024-certificate", title: "EEPC India — Nepal Medical Show 2024", eyebrow: "भागीदारी प्रमाणपत्र / 2024" },
  { id: "east-africa-pharma-lab-expo-2023-certificate", title: "भागीदारी प्रमाणपत्र", eyebrow: "भागीदारी प्रमाणपत्र / 2023" },
];
