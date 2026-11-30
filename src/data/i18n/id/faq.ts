import type { FaqCategoryText } from "../../faq";

/** Indonesian FAQ translations: text fields only, keyed by category `id` (see src/i18n/README.md). */
export const faqCategories: FaqCategoryText[] = [
  {
    id: "essentials",
    topicName: "Hal-hal mendasar",
    heading: "Mengenal ECOKlien",
    items: [
      {
        question: "Apa itu ECOKlien?",
        answer:
          "ECOKlien adalah sistem pengolahan limbah cair biomedis untuk fasilitas layanan kesehatan dan laboratorium. Sistem ini menggunakan teknologi elektrokimia canggih untuk mengolah dan mendisinfeksi limbah cair yang berpotensi terkontaminasi, dengan desain ringkas, modular, dan plug-and-play untuk pengolahan di lokasi.\n\nPlatform ini dikonfigurasi berdasarkan sumber, volume, dan kebutuhan pengolahan fasilitas, bukan dengan pendekatan satu solusi untuk semua.",
      },
      {
        question: "Untuk fasilitas apa saja ECOKlien dirancang?",
        answer:
          "ECOKlien dirancang khusus untuk rumah sakit, laboratorium medis, pusat diagnostik, area tindakan klinis, pusat bedah rawat jalan, dan fasilitas riset biomedis yang menghasilkan limbah cair berbahaya atau berpotensi infeksius.",
      },
      {
        question: "Jenis limbah cair apa saja yang dapat diolah ECOKlien?",
        answer:
          "Sistem ini dikonfigurasi untuk mengolah beragam aliran limbah klinis, termasuk darah, cairan tubuh, urine, sputum, bahan kimia laboratorium, limbah dialisis, dan air bilasan dari tindakan medis.",
      },
    ],
  },
  {
    id: "technology",
    topicName: "Teknologi pengolahan",
    heading: "Cara kerja pendekatannya",
    items: [
      {
        question: "Bagaimana Reaktor Primer dan Reaktor Sekunder bekerja bersama?",
        answer:
          "Reaktor Primer mendestabilisasi kontaminan dan menggumpalkannya menjadi flok yang lebih besar sehingga lebih mudah dipisahkan. Padatan yang terbentuk kemudian dipisahkan dari cairan sehingga beban polutan berkurang. Pengolahan elektrokimia dan disinfeksi lanjutan bekerja pada sisa kontaminan organik dan mikroorganisme.\n\nJalur pengolahan dibahas berdasarkan air limbah yang masuk dan persyaratan aplikasinya.",
      },
      {
        question: "Apakah ECOKlien menggunakan dosis bahan kimia konvensional?",
        answer:
          "Tidak. ECOKlien beroperasi tanpa bergantung pada penambahan dosis bahan kimia. Alih-alih menambahkan klorin atau koagulan kimia, sistem ini memanfaatkan reaksi elektrokimia untuk membentuk oksidan di lokasi yang menyanitasi efluen secara aman.",
      },
      {
        question: "Apakah air hasil olahan dapat langsung dibuang atau digunakan kembali?",
        answer:
          "Ya. Bergantung pada konfigurasi dan kebutuhan spesifik fasilitas, air limbah hasil olahan memenuhi baku mutu lingkungan yang berlaku untuk dibuang dengan aman ke saluran kota atau digunakan kembali di lokasi untuk keperluan utilitas nonkonsumsi.",
      },
    ],
  },
  {
    id: "systems",
    topicName: "Sistem & aplikasi",
    heading: "Menemukan solusi yang tepat",
    items: [
      {
        question: "Apa saja tiga konfigurasi sistemnya?",
        answer:
          "ECOKlien menawarkan tiga konfigurasi utama: 1) Sistem Pengolahan Limbah Cair Biomedis di Titik Sumber untuk departemen yang lebih kecil atau terdesentralisasi; 2) Sistem Pengolahan Efluen Rumah Sakit Terdesentralisasi untuk aliran kontinu bervolume besar; dan 3) Sistem Disinfeksi Khusus untuk pembasmian patogen secara terarah.",
      },
      {
        question: "Apakah pengolahan dapat dilakukan di dalam fasilitas kami?",
        answer:
          "Ya. Sistem ini ringkas dan modular sehingga dapat dipasang di ruang utilitas, area peralatan di ruang bawah tanah, atau langsung di dekat titik pembuangan departemen tanpa konstruksi yang rumit.",
      },
      {
        question: "Apakah sistem disinfeksi dapat menjadi bagian dari proses pengolahan yang lebih luas?",
        answer:
          "Ya. ECOKlien dapat berfungsi sebagai unit pengolahan utama tersendiri atau diintegrasikan langsung sebagai tahap pra-pengolahan atau tahap pemolesan (polishing) dalam infrastruktur pengolahan air limbah terpusat yang sudah ada.",
      },
    ],
  },
  {
    id: "planning",
    topicName: "Perencanaan & pertanyaan",
    heading: "Memulai diskusi tentang fasilitas Anda",
    items: [
      {
        question: "Informasi apa yang perlu kami sampaikan kepada tim teknis?",
        answer:
          "Titik awal yang berguna antara lain perkiraan volume limbah cair harian, departemen sumber utama (laboratorium, bedah, dialisis), metode pembuangan yang digunakan saat ini, dan luas area yang tersedia untuk instalasi.",
      },
      {
        question: "Bagaimana kebutuhan instalasi dan utilitas ditentukan?",
        answer:
          "Tim teknik kami mengevaluasi tata letak fasilitas, pasokan listrik, saluran drainase gravitasi, dan jam operasional Anda untuk merekomendasikan susunan plug-and-play yang sesuai dengan lokasi Anda.",
      },
      {
        question: "Di mana kami dapat meminta brosur atau mendiskusikan konfigurasi?",
        answer:
          "Anda dapat meminta brosur, lembar data teknis, atau menjadwalkan konsultasi teknis melalui tombol Hubungi Kami atau dengan mengirimkan formulir pertanyaan di situs web kami.",
      },
    ],
  },
];
