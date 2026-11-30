import type { GlossaryTerm } from "../../glossary";

/**
 * Indonesian glossary translations: text fields only, keyed by `slug` (see src/i18n/README.md).
 * `sections` and `sources` replace the English arrays as a whole, so their ids and hrefs are
 * repeated here unchanged. Formal Bahasa Indonesia ("Anda").
 */

const BLW_SYSTEM = "/products/biomedical-liquid-waste-treatment-system";
const CONTACT = "/contact";

export const glossaryTerms: (Partial<GlossaryTerm> & Pick<GlossaryTerm, "slug">)[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "antimicrobial-resistance",
    title: "Resistansi Antimikroba (AMR)",
    cardSummary:
      "Kondisi ketika mikroorganisme tidak lagi merespons obat-obatan, sehingga infeksi menjadi lebih sulit diobati.",
    intro:
      "Pahami apa itu resistansi antimikroba, apa pemicunya, dan bagaimana limbah rumah sakit turut berperan di dalamnya.",
    category: "RISIKO KESEHATAN",
    simpleTerms:
      "Resistansi antimikroba terjadi ketika bakteri, virus, jamur, dan parasit berubah seiring waktu dan tidak lagi merespons obat-obatan, sehingga infeksi menjadi lebih sulit diobati serta meningkatkan risiko penyebaran penyakit, sakit parah, dan kematian.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu resistansi antimikroba?",
        navTitle: "Apa itu AMR?",
        blocks: [
          {
            type: "p",
            text: "AMR merupakan salah satu ancaman terbesar bagi kesehatan masyarakat dan pembangunan global. Diperkirakan AMR bakteri secara langsung menyebabkan 1,27 juta kematian di seluruh dunia pada tahun 2019 dan berkontribusi terhadap 4,95 juta kematian.",
          },
          {
            type: "definition",
            label: "MENURUT WHO",
            text: "Resistansi antimikroba terjadi ketika bakteri, virus, jamur, dan parasit berubah seiring waktu dan tidak lagi merespons obat-obatan. Akibatnya, obat menjadi tidak efektif dan infeksi menetap di dalam tubuh, sehingga meningkatkan risiko penularan kepada orang lain.",
            note: "Definisi diadaptasi dari Organisasi Kesehatan Dunia (WHO).",
          },
          {
            type: "definition",
            label: "MENURUT CDC",
            text: "Resistansi antimikroba terjadi ketika kuman seperti bakteri dan jamur mengembangkan kemampuan untuk melawan obat yang dirancang untuk membunuhnya. Artinya, kuman tersebut tidak mati dan terus berkembang biak. Infeksi yang resistan bisa sulit, bahkan terkadang mustahil, untuk diobati.",
            note: "Definisi dari Pusat Pengendalian dan Pencegahan Penyakit Amerika Serikat (CDC).",
          },
        ],
      },
      {
        id: "antimicrobials",
        title: "Apa itu antimikroba?",
        navTitle: "Antimikroba",
        blocks: [
          {
            type: "p",
            text: "Antimikroba – termasuk antibiotik, antivirus, antijamur, dan antiparasit – adalah obat-obatan yang digunakan untuk mencegah dan mengobati infeksi pada manusia, hewan, dan tumbuhan. Mikroorganisme yang mengembangkan resistansi antimikroba terkadang disebut “superbug”.",
          },
        ],
      },
      {
        id: "causes",
        title: "Penyebab utama resistansi antimikroba",
        navTitle: "Penyebab utama",
        blocks: [
          {
            type: "numbered",
            items: [
              { title: "Penggunaan antibiotik yang berlebihan dan tidak tepat" },
              { title: "Limbah rumah sakit yang tidak diolah atau diolah secara tidak memadai" },
              { title: "Penggunaan antibiotik di sektor pertanian" },
              { title: "Perjalanan dan perdagangan global" },
            ],
          },
          {
            type: "cta",
            title: "Peran limbah rumah sakit dalam AMR.",
            text: "Ingin mengetahui bagaimana limbah rumah sakit dan limbah cair biomedis yang tidak diolah berkontribusi terhadap resistansi antimikroba?",
            label: "Baca artikelnya",
            href: "/blog",
          },
        ],
      },
    ],
    sources: [
      {
        label: "World Health Organization — Antimicrobial resistance",
        href: "https://www.who.int/health-topics/antimicrobial-resistance",
      },
      { label: "CDC — About antimicrobial resistance", href: "https://www.cdc.gov/drugresistance/about.html" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "biomedical-liquid-waste",
    title: "Limbah Cair Biomedis",
    cardSummary:
      "Limbah cair dari layanan kesehatan, laboratorium, dan penelitian yang memerlukan pengolahan khusus.",
    intro: "Pahami apa itu limbah cair biomedis, dari mana asalnya, dan mengapa pengolahan di sumbernya itu penting.",
    category: "ALIRAN LIMBAH",
    simpleTerms:
      "Limbah cair yang dihasilkan selama kegiatan layanan kesehatan, diagnosis, penelitian, dan kegiatan terkait. Limbah ini dapat mengandung bahan infeksius, bahan kimia, atau residu farmasi sehingga memerlukan penanganan dan pengolahan khusus.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu limbah cair biomedis?",
        blocks: [
          {
            type: "p",
            text: "Istilah limbah cair biomedis sering dipakai bergantian dengan limbah cair rumah sakit. Namun, limbah ini tidak hanya berasal dari rumah sakit: pusat diagnostik, laboratorium, fasilitas kedokteran hewan, dan lingkungan penelitian juga dapat menghasilkannya.",
          },
          {
            type: "definition",
            label: "PERTAMA, APA ITU LIMBAH BIOMEDIS?",
            text: "Limbah yang dihasilkan selama diagnosis, pengobatan, atau imunisasi manusia atau hewan, dalam penelitian terkait, atau dalam produksi maupun pengujian produk biologis.",
            note: "Definisi diadaptasi dari Vikaspedia dan literatur terbitan tentang limbah biomedis.",
          },
          {
            type: "p",
            text: "Limbah biomedis mencakup limbah anatomi dan hewan, limbah mikrobiologi, benda tajam, obat-obatan yang dibuang, bahan yang terkontaminasi, limbah cair dari area terinfeksi, abu insinerasi, dan limbah kimia. Fraksi cairnya memerlukan perhatian khusus karena dapat masuk ke badan air dan air tanah apabila ditangani secara tidak tepat.",
          },
        ],
      },
      {
        id: "types",
        title: "Jenis limbah cair biomedis",
        navTitle: "Jenis limbah cair",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Limbah infeksius",
                text: "Darah dan cairan tubuh; kultur laboratorium, vaksin yang dibuang, dan cairan lain yang berpotensi infeksius.",
              },
              {
                title: "Limbah kimia berbahaya",
                text: "Formaldehida, merkuri, pelarut, dan isotop radioaktif dari kegiatan klinis, patologi, dan kegiatan terkait.",
              },
              {
                title: "Limbah farmasi cair",
                text: "Obat-obatan dalam bentuk cair yang dibuang, tidak terpakai, atau kedaluwarsa.",
              },
              {
                title: "Bahan kimia fotografi",
                text: "Larutan fiksatif dan pengembang dari proses fotografi.",
              },
              {
                title: "Air pembersihan dan pencucian",
                text: "Air terkontaminasi dari kegiatan pembersihan yang dialirkan ke saluran pembuangan.",
              },
            ],
          },
        ],
      },
      {
        id: "why",
        title: "Mengapa limbah ini memerlukan perhatian khusus?",
        navTitle: "Mengapa ini penting",
        blocks: [
          {
            type: "p",
            text: "Limbah cair biomedis yang tidak diolah dapat mengandung mikroorganisme infeksius, residu farmasi, dan bahan kimia berbahaya. Penanganan yang tidak tepat dapat memaparkan tenaga kesehatan dan masyarakat, sedangkan pembuangannya ke lingkungan dapat mencemari sumber air.",
          },
          {
            type: "bullets",
            items: [
              "Tumpahan, percikan, dan pembentukan aerosol dapat meningkatkan paparan selama pengumpulan dan penanganan.",
              "Antibiotik, bakteri resistan, dan gen resistansi dapat berkontribusi terhadap penyebaran [resistansi antimikroba](/glossary/antimicrobial-resistance).",
              "Pembuangan atau pemanfaatan ulang yang tidak aman dapat membawa kontaminan ke badan air, air tanah, dan lingkungan yang lebih luas.",
            ],
          },
        ],
      },
      {
        id: "handling",
        title: "Penanganan dan pengolahan",
        blocks: [
          {
            type: "p",
            text: "Limbah biomedis harus dipilah dari aliran limbah lainnya dan dikelola sesuai klasifikasinya. Pengumpulan, penanganan, pengolahan, dan pembuangan harus mengikuti persyaratan kesehatan dan lingkungan yang berlaku.",
          },
          {
            type: "p",
            text: "Sebagian rumah sakit menggunakan Instalasi Pengolahan Air Limbah Domestik (STP) atau Instalasi Pengolahan Efluen (ETP) milik sendiri, dengan pengolahan primer, sekunder, dan tersier yang dilanjutkan dengan pengolahan lumpur. Proses yang tepat bergantung pada aliran limbah dan baku mutu yang harus dipenuhi.",
          },
          {
            type: "cta",
            title: "Ubah limbah menjadi peluang keberlanjutan.",
            text: "Pengolahan di sumbernya dapat mengurangi risiko penanganan dan mendukung konservasi air. Dengan pengolahan yang sesuai dan persetujuan regulator, air hasil reklamasi dapat dimanfaatkan untuk keperluan non-potabel.",
            label: "Temukan keunggulan ECOKlien",
            href: BLW_SYSTEM,
          },
        ],
      },
      {
        id: "faq",
        title: "Pertanyaan yang sering diajukan",
        blocks: [
          {
            type: "faq",
            items: [
              {
                question: "Apa bedanya dengan air limbah biasa?",
                answer:
                  "Berbeda dengan air limbah domestik, limbah cair biomedis dapat mengandung mikroorganisme infeksius, darah, residu farmasi, bahan kimia, dan senyawa antimikroba yang memerlukan pengolahan khusus.",
              },
              {
                question: "Apakah limbah ini dapat berkontribusi terhadap resistansi antimikroba (AMR)?",
                answer:
                  "Ya. Limbah ini dapat mengandung antibiotik, residu antimikroba, bakteri yang resistan terhadap antibiotik, dan gen resistansi. Jika dilepaskan tanpa diolah, zat-zat tersebut dapat berkontribusi terhadap penyebaran resistansi di lingkungan.",
              },
              {
                question: "Apakah limbah cair biomedis yang sudah diolah dapat dimanfaatkan ulang?",
                answer:
                  "Apabila diolah hingga memenuhi baku mutu yang dipersyaratkan, air hasil reklamasi dapat sesuai untuk keperluan non-potabel seperti pertamanan, penggelontoran toilet, dan sistem pendingin, dengan tetap tunduk pada peraturan setempat.",
              },
              {
                question: "Peraturan apa yang mengatur pengelolaannya?",
                answer:
                  "Di India, fasilitas wajib mematuhi Bio-Medical Waste Management Rules, 2016 (Peraturan Pengelolaan Limbah Biomedis 2016), serta pedoman dari Central Pollution Control Board dan State Pollution Control Board di masing-masing negara bagian.",
              },
              {
                question: "Mengapa pengolahan di sumbernya itu penting?",
                answer:
                  "Mengolah limbah di sumbernya meminimalkan risiko penanganan, mengurangi kebutuhan transportasi, meningkatkan kepatuhan, dan membantu mencegah pencemaran lingkungan.",
              },
              {
                question: "Dapatkah limbah cair biomedis menjadi sumber daya?",
                answer:
                  "Ya. Pengolahan yang tepat dapat memulihkan air untuk dimanfaatkan ulang secara sesuai, sehingga mengurangi konsumsi air tawar dan mendukung inisiatif ekonomi sirkular di fasilitas layanan kesehatan.",
              },
              {
                question: "Mengapa limbah ini terkadang disebut “Emas Cair”?",
                answer:
                  "Limbah ini mengandung air dalam jumlah besar yang berpotensi dipulihkan setelah pengolahan. Memandangnya sebagai sumber daya mendukung tujuan konservasi air dan keberlanjutan.",
              },
            ],
          },
        ],
      },
    ],
    sources: [
      {
        label: "Vikaspedia — Biomedical waste and its segregation",
        href: "https://vikaspedia.in/energy/environment/waste-management/bio-medical-waste-management/bio-medical-waste-and-its-segregation",
      },
      {
        label: "Medical Journal of Dr. D.Y. Patil Vidyapeeth — Liquid biomedical waste management",
        href: "https://journals.lww.com/mjmr/fulltext/2013/04020/liquid_biomedical_waste_management__an_emerging.11.aspx",
      },
      {
        label: "Toxics Link — Biomedical waste: Concerns and management",
        href: "https://toxicslink.org/wp-content/uploads/2022/08/Factsheet_28_BMW%20Concerns%20and%20management%28English%29.pdf",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "biomedical-waste",
    title: "Limbah Biomedis",
    cardSummary: "Limbah yang dihasilkan selama diagnosis, pengobatan, imunisasi, atau penelitian biomedis.",
    intro:
      "Pahami apa itu limbah biomedis, bentuk-bentuknya, dan mengapa pengelolaan yang tepat itu penting.",
    category: "ALIRAN LIMBAH",
    simpleTerms:
      "Setiap limbah yang dihasilkan selama diagnosis, pengobatan, atau imunisasi manusia atau hewan, penelitian terkait, atau produksi maupun pengujian produk biologis. Limbah ini memerlukan penanganan, pemilahan, pengolahan, dan pembuangan khusus.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu limbah biomedis?",
        blocks: [
          {
            type: "definition",
            label: "DEFINISI CPCB",
            text: "“Limbah biomedis” berarti setiap limbah yang dihasilkan selama diagnosis, pengobatan, atau imunisasi manusia atau hewan, atau dalam kegiatan penelitian yang terkait dengannya, atau dalam produksi atau pengujian produk biologis, atau dalam kegiatan bakti kesehatan.",
            note: "Definisi dari pedoman Central Pollution Control Board (CPCB) India.",
          },
          {
            type: "p",
            text: "Limbah biomedis dihasilkan di mana pun layanan kesehatan diberikan, termasuk rumah sakit, klinik, laboratorium diagnostik, bank darah, fasilitas kedokteran hewan, lembaga penelitian, dan kegiatan bakti kesehatan. Karena sifatnya yang berpotensi infeksius, berbahaya, atau beracun, limbah ini memerlukan prosedur penanganan, pemilahan, pengolahan, dan pembuangan khusus untuk melindungi kesehatan masyarakat dan lingkungan.",
          },
          {
            type: "p",
            text: "Seiring terus berkembangnya sistem layanan kesehatan di seluruh dunia, pengelolaan limbah biomedis yang efektif telah menjadi komponen penting dalam pengendalian infeksi, perlindungan lingkungan, dan kepatuhan terhadap regulasi.",
          },
        ],
      },
      {
        id: "types",
        title: "Jenis limbah biomedis",
        navTitle: "Jenis limbah",
        blocks: [
          {
            type: "p",
            text: "Limbah biomedis mencakup beragam aliran limbah, yang masing-masing memerlukan metode pengolahan dan pembuangan tertentu.",
          },
          {
            type: "numbered",
            items: [
              {
                title: "Limbah infeksius",
                text: "Darah, produk darah, kultur, stok mikroorganisme, dan cairan tubuh lainnya yang mungkin terkontaminasi patogen penyebab penyakit.",
              },
              {
                title: "Benda tajam",
                text: "Jarum, spuit, pisau bedah, dan benda tajam lainnya. Cedera tusukan jarum masih menjadi salah satu bahaya kerja yang paling umum dihadapi tenaga kesehatan.",
              },
              {
                title: "Limbah patologis",
                text: "Limbah anatomi manusia, bangkai hewan, dan bagian tubuh, yang memerlukan penanganan khusus karena pertimbangan etika, hukum, dan pengendalian infeksi.",
              },
              {
                title: "Limbah kimia",
                text: "Pelarut, reagen, disinfektan, dan bahan kimia lain yang dibuang dari laboratorium dan lingkungan layanan kesehatan.",
              },
            ],
          },
        ],
      },
      {
        id: "why",
        title: "Mengapa pengelolaan yang tepat itu penting",
        navTitle: "Mengapa ini penting",
        blocks: [
          {
            type: "p",
            text: "Pengelolaan limbah biomedis yang efektif jauh melampaui sekadar kepatuhan terhadap regulasi. Pengelolaan ini berperan langsung dalam melindungi tenaga kesehatan, pasien, masyarakat, dan ekosistem alami. Limbah yang tidak dipilah, disimpan, diangkut, atau diolah dengan benar dapat menjadi sumber penularan penyakit dan pencemaran lingkungan.",
          },
          {
            type: "bullets",
            intro: "Pengelolaan limbah yang tepat membantu fasilitas layanan kesehatan:",
            items: [
              "Mengurangi risiko infeksi",
              "Melindungi staf dan pasien",
              "Mencegah pencemaran lingkungan",
              "Mendukung kepatuhan terhadap regulasi",
              "Meningkatkan efisiensi operasional",
              "Memperkuat inisiatif keberlanjutan",
            ],
          },
        ],
      },
      {
        id: "impact",
        title: "Dampak terhadap kesehatan dan lingkungan",
        navTitle: "Kesehatan & lingkungan",
        blocks: [
          { type: "h3", text: "Dampak terhadap kesehatan manusia" },
          {
            type: "p",
            text: "Limbah biomedis yang tidak diolah dapat menjadi tempat berkembangnya patogen penyebab infeksi serius seperti HIV, hepatitis B, dan hepatitis C. Paparan dapat terjadi melalui kontak langsung, permukaan yang terkontaminasi, cedera tidak sengaja, atau jalur lingkungan. Tenaga kesehatan, petugas penanganan limbah, petugas sanitasi, dan masyarakat sekitar sangat rentan.",
          },
          {
            type: "bullets",
            intro: "Penanganan benda tajam dan bahan infeksius yang tidak tepat meningkatkan risiko:",
            items: [
              "Cedera tusukan jarum",
              "Luka sayat dan luka tusuk",
              "Paparan [patogen yang ditularkan melalui darah](/glossary/bloodborne-pathogens)",
              "Infeksi di tempat kerja",
            ],
          },
          { type: "h3", text: "Dampak terhadap lingkungan" },
          {
            type: "p",
            text: "Limbah layanan kesehatan yang tidak diolah dapat memasukkan patogen, residu farmasi, bahan kimia, dan zat berbahaya ke dalam tanah dan air. Ketika masuk ke sistem drainase, tempat pembuangan akhir, atau badan air, kontaminan pada akhirnya dapat mencapai sumber air tanah dan mengancam kualitas air minum.",
          },
          {
            type: "p",
            text: "Salah satu kekhawatiran baru yang paling signifikan adalah [resistansi antimikroba](/glossary/antimicrobial-resistance). Limbah layanan kesehatan dapat mengandung residu antibiotik dan mikroorganisme resistan yang, jika dilepaskan tanpa diolah, dapat berkontribusi terhadap penyebarannya.",
          },
        ],
      },
      {
        id: "treatment",
        title: "Bagaimana limbah biomedis diolah",
        navTitle: "Metode pengolahan",
        blocks: [
          {
            type: "p",
            text: "Pengolahan melibatkan beberapa proses yang dirancang untuk menetralkan bahaya dan meminimalkan dampak lingkungan. Metode yang tepat bergantung pada jenis limbah yang dihasilkan dan persyaratan regulasi yang berlaku.",
          },
          {
            type: "numbered",
            items: [
              {
                title: "Pemilahan",
                text: "Memisahkan limbah infeksius, benda tajam, limbah kimia, dan limbah cair di sumbernya agar setiap aliran limbah mendapatkan pengolahan yang sesuai.",
              },
              {
                title: "Autoklaf",
                text: "Uap bertekanan tinggi menghancurkan mikroorganisme yang terdapat dalam limbah infeksius.",
              },
              {
                title: "Disinfeksi kimia",
                text: "Disinfektan membasmi patogen berbahaya dalam aliran limbah tertentu sebelum dibuang.",
              },
              {
                title: "Insinerasi",
                text: "Digunakan untuk kategori tertentu limbah biomedis berbahaya yang harus dimusnahkan sepenuhnya.",
              },
              {
                title: "Pencacahan dan pengurangan volume",
                text: "Mengurangi volume setelah pengolahan dan mencegah pemanfaatan ulang tanpa izin.",
              },
              {
                title: "Pengolahan limbah cair",
                text: "Limbah cair dari laboratorium, prosedur diagnostik, kamar operasi, dan penelitian sering kali memerlukan pengolahan khusus sebelum dibuang.",
              },
            ],
          },
          {
            type: "cta",
            title: "Mencari cara yang lebih sederhana untuk mengolah limbah cair biomedis?",
            text: "Pengolahan di sumbernya dapat membantu menyederhanakan kepatuhan, mengurangi risiko penanganan, dan mendukung praktik pengelolaan air limbah yang berkelanjutan.",
            label: "Pelajari caranya",
            href: BLW_SYSTEM,
          },
        ],
      },
      {
        id: "liquid-waste",
        title: "Tantangan limbah cair yang terus berkembang",
        navTitle: "Limbah cair",
        blocks: [
          {
            type: "p",
            text: "Meskipun limbah biomedis padat sering mendapat perhatian besar, [limbah cair biomedis](/glossary/biomedical-liquid-waste) tetap menjadi salah satu tantangan paling kompleks yang dihadapi fasilitas layanan kesehatan saat ini.",
          },
          {
            type: "bullets",
            intro: "Limbah ini dapat berasal dari:",
            items: [
              "Laboratorium klinik dan departemen patologi",
              "Pusat diagnostik dan bank darah",
              "Kamar operasi",
              "Fasilitas penelitian dan institusi layanan kesehatan",
            ],
          },
          {
            type: "p",
            text: "Solusi seperti ECOKlien membantu fasilitas layanan kesehatan mengatasi tantangan ini dengan memungkinkan pengolahan di sumbernya, mengurangi ketergantungan pada proses yang padat bahan kimia, dan menyederhanakan operasional pengolahan.",
          },
        ],
      },
      {
        id: "benefits",
        title: "Manfaat utama pengolahan yang efektif",
        navTitle: "Manfaat utama",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Pengendalian infeksi yang lebih baik",
                text: "Mengurangi paparan agen infeksius bagi pekerja, pasien, petugas penanganan limbah, dan masyarakat.",
              },
              {
                title: "Perlindungan lingkungan",
                text: "Membantu mencegah pencemaran badan air, cadangan air tanah, dan ekosistem.",
              },
              {
                title: "Kepatuhan terhadap regulasi",
                text: "Membantu organisasi memenuhi regulasi lingkungan dan limbah biomedis yang terus berkembang secara konsisten.",
              },
              {
                title: "Efisiensi operasional",
                text: "Mengurangi intervensi manual dan meningkatkan keandalan proses.",
              },
              {
                title: "Dukungan bagi tujuan keberlanjutan",
                text: "Mengurangi dampak lingkungan dan mendorong pengelolaan sumber daya yang bertanggung jawab.",
              },
            ],
          },
          {
            type: "p",
            text: "Pengelolaan limbah biomedis bukan sekadar kewajiban regulasi—melainkan tanggung jawab penting yang berdampak langsung pada kesehatan masyarakat, pengendalian infeksi, perlindungan lingkungan, dan keselamatan masyarakat.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "CPCB — Guidelines for management of healthcare waste",
        href: "https://cpcb.nic.in/uploads/projects/bio-medical-waste/guidelines_healthcare_june_2018.pdf",
      },
      {
        label: "World Health Organization — Health-care waste",
        href: "https://www.who.int/news-room/fact-sheets/detail/health-care-waste",
      },
      { label: "CDC NIOSH — Bloodborne infectious diseases", href: "https://www.cdc.gov/niosh/topics/bbp/" },
      { label: "UNEP — Healthcare waste management", href: "https://www.unep.org/resources/report/healthcare-waste-management" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bloodborne-pathogens",
    title: "Patogen yang Ditularkan melalui Darah",
    cardSummary: "Mikroorganisme infeksius yang terbawa dalam darah dan dapat menyebabkan penyakit pada manusia.",
    intro:
      "Pahami apa itu patogen yang ditularkan melalui darah, bagaimana penyebarannya, dan kaitannya dengan limbah cair biomedis.",
    category: "RISIKO KESEHATAN",
    simpleTerms:
      "Mikroorganisme seperti virus atau bakteri yang terbawa dalam darah dan dapat menyebabkan penyakit pada manusia — terutama hepatitis B, hepatitis C, dan HIV.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu patogen yang ditularkan melalui darah?",
        blocks: [
          {
            type: "definition",
            label: "DEFINISI",
            text: "Patogen adalah sesuatu yang menyebabkan penyakit. Kuman yang dapat bertahan lama di dalam darah manusia dan menyebabkan penyakit pada manusia disebut patogen yang ditularkan melalui darah.",
            note: "Definisi diadaptasi dari BCCDC dan MedlinePlus.",
          },
          {
            type: "p",
            text: "Terdapat banyak patogen yang ditularkan melalui darah, termasuk penyebab malaria, sifilis, dan bruselosis, dan yang paling utama adalah virus hepatitis B (HBV), virus hepatitis C (HCV), dan Human Immunodeficiency Virus (HIV).",
          },
          {
            type: "p",
            text: "Patogen yang ditularkan melalui darah seperti HBV dan HIV dapat menular melalui kontak dengan darah manusia yang terinfeksi dan cairan tubuh lain yang berpotensi infeksius.",
          },
        ],
      },
      {
        id: "liquid-waste",
        title: "Kaitannya dengan limbah cair biomedis",
        navTitle: "Kaitan dengan limbah cair",
        blocks: [
          {
            type: "p",
            text: "[Limbah cair biomedis](/glossary/biomedical-liquid-waste), yang mencakup darah, cairan tubuh, dan bahan lain yang berpotensi infeksius, dapat mengandung patogen yang ditularkan melalui darah. Penanganan dan pembuangan yang tidak tepat dapat menyebarkan patogen tersebut dan menimbulkan risiko besar bagi tenaga kesehatan, pasien, dan lingkungan.",
          },
          {
            type: "p",
            text: "Untuk mengurangi risiko tersebut, penanganan dan pembuangan yang tepat sangatlah penting. Pengolahan limbah cair biomedis yang efektif sebelum dibuang sangat krusial untuk menginaktivasi patogen dan mengurangi dampaknya terhadap lingkungan.",
          },
          {
            type: "cta",
            title: "Tinjau ulang pengelolaan limbah di fasilitas Anda.",
            text: "Hubungi kami hari ini untuk mengetahui bagaimana ECOKlien dapat merevolusi praktik pengelolaan limbah di fasilitas Anda.",
            label: "Hubungi kami",
            href: CONTACT,
          },
        ],
      },
      {
        id: "faq",
        title: "Pertanyaan yang sering diajukan",
        blocks: [
          {
            type: "faq",
            items: [
              {
                question: "Bagaimana patogen yang ditularkan melalui darah menular?",
                answer:
                  "Melalui cedera tusukan jarum, luka sayat atau tusukan dari benda tajam yang terkontaminasi, kontak dengan darah terinfeksi melalui luka terbuka atau selaput lendir (mata, hidung, mulut), serta penggunaan jarum secara bergantian. Kontak biasa seperti bersentuhan, berpelukan, atau berbagi makanan tidak menyebarkan patogen ini.",
              },
              {
                question: "Siapa yang berisiko terpapar?",
                answer:
                  "Tenaga kesehatan, teknisi laboratorium, petugas sanitasi dan pengelolaan limbah, serta petugas tanggap darurat.",
              },
              {
                question: "Apa yang dimaksud dengan “Kewaspadaan Universal”?",
                answer:
                  "Memperlakukan semua darah dan cairan tubuh tertentu sebagai bahan yang berpotensi infeksius, apa pun sumbernya. Hal ini mencakup penggunaan sarung tangan dan alat pelindung, pembuangan benda tajam yang tepat, serta pembersihan dan disinfeksi segera pada permukaan yang terkontaminasi.",
              },
              {
                question: "Dapatkah patogen yang ditularkan melalui darah bertahan hidup di luar tubuh?",
                answer:
                  "Sebagian dapat. Misalnya, virus hepatitis B dapat bertahan di permukaan hingga 7 hari dalam kondisi tertentu. Karena itulah disinfeksi permukaan sangat penting, bukan sekadar membersihkan kotoran yang terlihat.",
              },
              {
                question: "Bagaimana cara mendisinfeksi permukaan?",
                answer:
                  "Dengan menggunakan disinfektan kimia yang sesuai (misalnya larutan pemutih), memberikan waktu kontak yang cukup, dan memastikan seluruh area yang terkontaminasi tercakup. Apabila air limbah atau limpasan yang terkontaminasi menjadi perhatian, sistem pengolahan yang terstruktur seperti yang dirancang oleh ECOKlien dapat membantu mengelola kontaminan biologis sebelum dibuang.",
              },
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "BCCDC — Bloodborne diseases", href: "http://www.bccdc.ca/health-info/disease-types/bloodborne-diseases" },
      { label: "MedlinePlus — Bloodborne pathogens", href: "https://medlineplus.gov/ency/patientinstructions/000453.htm" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bod-biochemical-oxygen-demand",
    title: "BOD (Kebutuhan Oksigen Biokimia)",
    cardSummary: "Oksigen yang dibutuhkan mikroorganisme untuk menguraikan bahan organik di dalam air.",
    intro: "Pahami apa yang diukur oleh BOD dan mengapa hal ini penting dalam pengolahan air limbah.",
    category: "KUALITAS AIR",
    simpleTerms:
      "Jumlah oksigen yang dikonsumsi bakteri dan mikroorganisme lain saat menguraikan bahan organik dalam kondisi aerobik. Makin tinggi BOD, makin tercemar air tersebut oleh limbah organik.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu kebutuhan oksigen biokimia?",
        navTitle: "Apa itu BOD?",
        blocks: [
          {
            type: "p",
            text: "Ketika membahas kualitas air, salah satu istilah yang sering muncul adalah kebutuhan oksigen biologis, yang biasa disingkat BOD.",
          },
          {
            type: "definition",
            label: "DEFINISI",
            text: "Kebutuhan oksigen biokimia adalah jumlah oksigen yang dikonsumsi bakteri dan mikroorganisme lain saat menguraikan bahan organik dalam kondisi aerobik.",
            note: "Biasanya dinyatakan dalam mg/L (miligram oksigen per liter air).",
          },
        ],
      },
      {
        id: "simple-terms",
        title: "BOD secara sederhana",
        navTitle: "Secara sederhana",
        blocks: [
          {
            type: "p",
            text: "Danau atau sungai pada umumnya mengandung sedikit oksigen dalam bentuk oksigen terlarut — hingga sekitar sepuluh molekul oksigen per sejuta molekul air. Oksigen terlarut merupakan komponen penting badan air alami, yang sangat menentukan keberlangsungan kehidupan akuatik serta kualitas estetika sungai dan danau.",
          },
          {
            type: "p",
            text: "Tekanan lingkungan (suhu panas di musim kemarau) dan faktor akibat ulah manusia (pupuk berlebih) dapat menurunkan kadar oksigen terlarut sehingga menekan kehidupan akuatik setempat. BOD membantu kita memahami berapa banyak oksigen yang dikonsumsi mikroorganisme saat menguraikan bahan organik.",
          },
        ],
      },
      {
        id: "treatment",
        title: "BOD dalam pengolahan air limbah",
        navTitle: "BOD dalam pengolahan",
        blocks: [
          {
            type: "p",
            text: "BOD merupakan parameter penting untuk menilai seberapa efektif suatu proses pengolahan. Kadar BOD yang tinggi menunjukkan pengolahan yang belum memadai; kadar yang rendah menandakan bahwa polutan organik telah disisihkan, sehingga kualitas air dan kesehatan masyarakat tetap terjaga.",
          },
          {
            type: "numbered",
            items: [
              { title: "Sungai yang bersih dan tidak tercemar", text: "Nilai BOD seharusnya di bawah 1 PPM." },
              { title: "Air limbah domestik", text: "Biasanya lebih dari 200 PPM, sering kali mencapai 600 PPM." },
            ],
          },
          {
            type: "p",
            text: "Industri yang membuang air limbah ke saluran pembuangan kota atau badan air wajib mematuhi peraturan ketat mengenai kadar BOD. Bahan padat harus dikurangi melalui pengolahan sebelum dibuang; jika tidak, BOD akan meningkat.",
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Cara ECOKlien menangani keseimbangan BOD",
        navTitle: "Pendekatan ECOKlien",
        blocks: [
          {
            type: "p",
            text: "ECOKlien menyediakan sistem pengolahan hibrida canggih bagi fasilitas layanan kesehatan dan industri, yang disesuaikan untuk memenuhi seluruh peraturan. Sistem ini dilengkapi sensor untuk memastikan pemrosesan efluen biomedis berjalan lancar tanpa campur tangan manusia — memenuhi baku mutu BOD sekaligus memastikan penanganan zat beracun yang aman.",
          },
          {
            type: "cta",
            title: "Ketahui lebih lanjut tentang sistem kami.",
            text: "Lihat bagaimana ECOKlien menjawab tantangan pengolahan limbah cair biomedis.",
            label: "Selengkapnya",
            href: "/products",
          },
        ],
      },
    ],
    sources: [
      { label: "BioprocessH2O — Biological oxygen demand", href: "https://www.bioprocessh2o.com/blog/biological-oxygen-demand" },
      {
        label: "USGS — Dissolved oxygen and water",
        href: "https://www.usgs.gov/special-topic/water-science-school/science/dissolved-oxygen-and-water",
      },
      {
        label: "Atlas Scientific — What is BOD in wastewater?",
        href: "https://atlas-scientific.com/blog/what-is-bod-in-wastewater/",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "communicable-diseases",
    title: "Penyakit Menular",
    cardSummary: "Penyakit yang dapat menyebar antarmanusia, dari hewan, atau melalui lingkungan.",
    intro:
      "Pahami bagaimana penyakit menular menyebar dan apa kaitannya dengan limbah cair biomedis.",
    category: "RISIKO KESEHATAN",
    simpleTerms:
      "Penyakit yang menyebar dari satu orang ke orang lain, dari hewan ke manusia, atau dari permukaan maupun makanan.",
    sections: [
      {
        id: "transmission",
        title: "Bagaimana penyakit menular ditularkan?",
        navTitle: "Penularan",
        blocks: [
          {
            type: "numbered",
            items: [
              { title: "Kontak langsung dengan orang yang sakit" },
              { title: "Penyebaran melalui percikan pernapasan saat orang yang sakit bersin atau batuk" },
              { title: "Kontak dengan darah atau cairan tubuh lainnya" },
              { title: "Menghirup virus atau bakteri di udara" },
              { title: "Kontak dengan permukaan atau benda yang terkontaminasi" },
              { title: "Gigitan serangga atau hewan yang dapat menularkan penyakit" },
              { title: "Mengonsumsi makanan atau air yang terkontaminasi" },
            ],
          },
        ],
      },
      {
        id: "liquid-waste",
        title: "Penyakit menular dan limbah cair",
        navTitle: "Bacaan lanjutan",
        blocks: [
          {
            type: "p",
            text: "Kami telah membahas lebih lanjut tentang [penyakit menular yang menyebar melalui limbah cair biomedis](/blog/spread-communicable-diseases-biomedical-liquid-waste) dan bagaimana [masyarakat terdampak](/blog/biomedical-waste-and-communities-living-on-the-edge) olehnya.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "CDC NIOSH — Communicable diseases",
        href: "https://www.cdc.gov/niosh/topics/aircrew/communicablediseases.html",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "greywater",
    title: "Air Kelabu (Greywater)",
    cardSummary:
      "Air limbah dari kegiatan mencuci dan kegiatan serupa, tidak termasuk air limbah dari toilet.",
    intro: "Pahami apa itu air kelabu dan bagaimana pemanfaatan ulangnya mendukung konservasi air.",
    category: "PEMANFAATAN ULANG AIR",
    simpleTerms:
      "Air limbah yang relatif bersih dari kegiatan seperti mandi, mencuci tangan, dan mencuci pakaian. Berbeda dengan air hitam dari toilet, air kelabu dapat didaur ulang untuk keperluan non-potabel.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu air kelabu?",
        blocks: [
          {
            type: "p",
            text: "Air kelabu (greywater atau graywater) adalah air limbah yang relatif bersih dari kegiatan rumah tangga seperti mandi, mencuci tangan, dan mencuci pakaian. Berbeda dengan air hitam (blackwater), yang berasal dari toilet dan mengandung banyak kontaminan, air kelabu dapat didaur ulang dan dimanfaatkan kembali — meskipun mungkin masih mengandung sabun, kotoran, sisa makanan, dan bahan organik lainnya.",
          },
          {
            type: "bullets",
            intro:
              "Karena tidak tercemar tinja, air kelabu dapat didaur ulang dengan aman untuk keperluan non-potabel seperti:",
            items: ["Irigasi", "Penggelontoran toilet", "Pembersihan"],
          },
        ],
      },
      {
        id: "why-reuse",
        title: "Mengapa memanfaatkan ulang air kelabu?",
        navTitle: "Mengapa dimanfaatkan ulang",
        blocks: [
          {
            type: "definition",
            label: "DALAM ANGKA",
            text: "Hampir 80% penggunaan air rumah tangga berasal dari kegiatan yang menghasilkan air kelabu.",
            note: "Menurut Badan Perlindungan Lingkungan Amerika Serikat (EPA).",
          },
          {
            type: "p",
            text: "Dengan memanfaatkan ulang air kelabu, rumah tangga dapat secara signifikan mengurangi ketergantungan pada air tawar, sumber daya yang berharga dan terbatas. Mendaur ulang sebagian kecil saja dari air ini dapat menghasilkan penghematan yang besar — sarana penting untuk konservasi air, terutama di daerah rawan kekeringan.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Water Wise Group — What is greywater?",
        href: "https://waterwisegroup.com/blogs/greywater-education/what-is-greywater",
      },
      {
        label: "Ion Exchange — What is grey water and how is it recycled?",
        href: "https://us.ionexchangeglobal.com/what-is-grey-water-and-how-it-recycled/",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hospital-wastewater",
    title: "Air Limbah Rumah Sakit",
    cardSummary: "Air limbah yang dihasilkan oleh kegiatan klinis dan operasional sehari-hari rumah sakit.",
    intro: "Pahami apa saja kandungan air limbah rumah sakit dan mengapa air limbah ini perlu diolah.",
    category: "ALIRAN LIMBAH",
    simpleTerms:
      "Air limbah yang dibuang dari seluruh kegiatan rumah sakit, baik medis maupun nonmedis — mulai dari ruang operasi, laboratorium, dan radiologi hingga dapur dan binatu.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu air limbah rumah sakit?",
        blocks: [
          {
            type: "definition",
            label: "DEFINISI",
            text: "Air limbah rumah sakit (HWW) adalah air limbah yang dibuang dari seluruh kegiatan rumah sakit, baik medis maupun nonmedis, termasuk kegiatan di ruang operasi, ruang pemeriksaan, laboratorium, ruang bayi, ruang radiologi, dapur, dan binatu.",
            note: "Definisi dari bab tentang air limbah rumah sakit yang diterbitkan oleh Springer.",
          },
        ],
      },
      {
        id: "composition",
        title: "Apa saja kandungannya?",
        navTitle: "Komposisi",
        blocks: [
          {
            type: "p",
            text: "Disebut sebagai air limbah rumah sakit (Hospital Wastewater/HWW) atau efluen rumah sakit, air limbah ini dianggap memiliki kualitas yang serupa dengan air limbah perkotaan, tetapi juga dapat mengandung komponen yang berpotensi berbahaya.",
          },
          {
            type: "bullets",
            items: [
              "Senyawa kimia berbahaya",
              "Logam berat",
              "Disinfektan dan deterjen khusus dari kegiatan diagnosis, laboratorium, dan penelitian",
              "Konsentrasi senyawa farmasi (PhCs) yang lebih tinggi dibandingkan efluen perkotaan",
            ],
          },
        ],
      },
      {
        id: "why-treat",
        title: "Mengapa air limbah rumah sakit perlu diolah?",
        navTitle: "Mengapa perlu diolah",
        blocks: [
          {
            type: "p",
            text: "Air limbah rumah sakit mengandung daftar kontaminan yang seolah tak ada habisnya, yang tidak hanya merusak badan air, tetapi juga manusia dan lingkungan secara keseluruhan. Badan air yang tercemar adalah awal dari reaksi berantai: jika menyebar, kontaminan berdampak serius pada ekosistem dan menimbulkan penyakit bagi warga yang tinggal di sekitarnya.",
          },
          {
            type: "p",
            text: "Baca selengkapnya tentang [dampaknya terhadap lingkungan](/blog/biomedical-liquid-waste-and-hospital-effluent-effects-on-the-environment) dan [masyarakat yang hidup di tepi jurang](/blog/biomedical-waste-and-communities-living-on-the-edge).",
          },
        ],
      },
    ],
    sources: [
      { label: "Springer — Hospital wastewater", href: "https://link.springer.com/chapter/10.1007/698_2017_5" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pharmaceutical-waste",
    title: "Limbah Farmasi",
    cardSummary: "Obat-obatan yang dibuang, tidak terpakai, atau kedaluwarsa serta bahan farmasi lainnya.",
    intro: "Pahami apa saja yang termasuk limbah farmasi dan risiko pembuangan yang tidak tepat.",
    category: "ALIRAN LIMBAH",
    simpleTerms:
      "Produk sampingan dari pembuatan obat, penelitian, dan layanan kesehatan yang menimbulkan risiko besar bagi lingkungan dan kesehatan jika tidak dikelola dengan benar.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu limbah farmasi?",
        blocks: [
          {
            type: "definition",
            label: "DEFINISI",
            text: "Limbah ini mencakup produk farmasi yang dibuang, seperti obat resep dan obat bebas, serta lumpur kimia dan air limbah yang dihasilkan selama pembuatan produk farmasi. Limbah ini juga mencakup barang medis bekas, seperti sarung tangan bekas pakai dan benda tajam, yang bersentuhan dengan produk farmasi.",
            note: "Definisi dari VLS Environmental Solutions.",
          },
          {
            type: "p",
            text: "Karena bahaya kesehatan dan risiko ekologis yang ditimbulkannya, limbah ini memerlukan proses pembuangan khusus yang menjamin keamanan.",
          },
        ],
      },
      {
        id: "impact",
        title: "Dampak terhadap lingkungan",
        navTitle: "Dampak lingkungan",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Pencemaran air",
                text: "Ketika produk farmasi masuk ke badan air, zat tersebut dapat membahayakan kehidupan akuatik dan mengganggu ekosistem.",
              },
              {
                title: "Pencemaran tanah",
                text: "Tempat pembuangan akhir dapat melepaskan senyawa farmasi ke dalam tanah sehingga memengaruhi kualitas tanah dan air tanah.",
              },
              {
                title: "Resistansi antimikroba",
                text: "Penggunaan antibiotik yang berlebihan dan tidak tepat dapat berkontribusi terhadap munculnya bakteri yang resistan terhadap antibiotik. [Baca selengkapnya tentang AMR](/glossary/antimicrobial-resistance).",
              },
            ],
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Peran ECOKlien",
        navTitle: "Peran ECOKlien",
        blocks: [
          {
            type: "p",
            text: "Meskipun ECOKlien terutama dirancang untuk mengolah limbah cair biomedis, sistem ini juga dapat disesuaikan untuk menangani jenis limbah farmasi tertentu, khususnya limbah farmasi cair — sehingga membantu mengurangi risiko lingkungan dan kesehatan yang terkait dengan pencemaran farmasi.",
          },
          {
            type: "cta",
            title: "Olah limbah cair di sumbernya.",
            text: "Jelajahi sistem pengolahan limbah cair biomedis ECOKlien.",
            label: "Lihat sistem pengolahan",
            href: BLW_SYSTEM,
          },
        ],
      },
    ],
    sources: [
      {
        label: "VLS — Types of pharmaceutical waste",
        href: "https://www.vlses.com/2022/10/31/types-of-pharmaceutical-waste/",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sludge",
    title: "Lumpur",
    cardSummary: "Padatan sisa yang dipisahkan dari air selama pengolahan air limbah.",
    intro: "Pahami apa itu lumpur dan mengapa pembuangannya memerlukan kehati-hatian.",
    category: "PRODUK SAMPING PENGOLAHAN",
    simpleTerms:
      "Zat semipadat yang mengendap di dasar tangki atau kolam selama pengolahan air limbah, termasuk di fasilitas layanan kesehatan.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu lumpur?",
        blocks: [
          {
            type: "p",
            text: "Lumpur, produk sampingan dari berbagai proses pengolahan air limbah industri dan perkotaan, termasuk di fasilitas layanan kesehatan, dapat menimbulkan risiko besar bagi lingkungan dan kesehatan jika tidak dikelola dengan benar. Lumpur adalah zat semipadat yang mengendap di dasar tangki atau kolam selama pengolahan air limbah.",
          },
        ],
      },
      {
        id: "impact",
        title: "Dampak lumpur terhadap lingkungan",
        navTitle: "Dampak lingkungan",
        blocks: [
          { type: "p", text: "Pembuangan lumpur yang tidak tepat dapat menimbulkan berbagai masalah lingkungan:" },
          {
            type: "numbered",
            items: [
              {
                title: "Pencemaran air",
                text: "Lumpur yang tidak diolah dapat mengandung logam berat, senyawa organik, dan patogen yang menurunkan kualitas air dan membahayakan kehidupan akuatik.",
              },
              {
                title: "Pencemaran tanah",
                text: "Aplikasi lumpur yang tidak diolah ke lahan dapat mencemari tanah dan air tanah serta menimbulkan kerusakan lingkungan jangka panjang.",
              },
              {
                title: "Pencemaran udara",
                text: "Insinerasi lumpur, jika tidak dikendalikan dengan benar, dapat melepaskan polutan udara yang berbahaya.",
              },
            ],
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Peran ECOKlien dalam pengelolaan lumpur",
        navTitle: "Peran ECOKlien",
        blocks: [
          {
            type: "p",
            text: "Meskipun ECOKlien terutama dirancang untuk mengolah limbah cair, sistem ini secara tidak langsung berkontribusi pada pengurangan lumpur dengan mengolah limbah cair secara efisien di sumbernya, yaitu di fasilitas layanan kesehatan.",
          },
        ],
      },
    ],
    sources: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wastewater",
    title: "Air Limbah",
    // The English pronunciation guide does not apply to the Indonesian term; clear it explicitly
    // (an omitted field would fall back to the English value).
    pronunciation: undefined,
    cardSummary: "Air yang kualitasnya telah terpengaruh oleh penggunaan manusia dan memerlukan pengolahan.",
    intro:
      "Pahami apa itu air limbah, bagaimana penggolongannya, dan mengapa air limbah dari sumber nonhunian memerlukan perhatian lebih.",
    category: "KUALITAS AIR",
    simpleTerms:
      "Air bekas pakai yang telah terpengaruh oleh penggunaan rumah tangga, industri, dan komersial — bentuk air tercemar yang dihasilkan dari limpasan air hujan dan aktivitas manusia.",
    sections: [
      {
        id: "definitions",
        title: "Definisi",
        blocks: [
          { type: "definition", label: "MERRIAM-WEBSTER", text: "Air yang telah digunakan." },
          {
            type: "definition",
            label: "WASTEWATER DIGEST",
            text: "Air limbah adalah air bekas pakai yang telah terpengaruh oleh penggunaan rumah tangga, industri, dan komersial.",
          },
          {
            type: "definition",
            label: "KAMUS OXFORD",
            text: "Air yang telah digunakan di rumah, dalam kegiatan usaha, atau sebagai bagian dari proses industri.",
          },
        ],
      },
      {
        id: "types",
        title: "Jenis air limbah",
        blocks: [
          {
            type: "p",
            text: "Air limbah biasanya digolongkan berdasarkan cara terbentuknya — yaitu air limbah domestik, air limbah industri, atau limpasan air hujan (stormwater).",
          },
          {
            type: "numbered",
            items: [
              {
                title: "Air limbah domestik",
                text: "Berasal dari penggunaan air di rumah tinggal, tempat usaha, dan restoran.",
              },
              {
                title: "Air limbah industri",
                text: "Berasal dari pembuangan industri manufaktur dan industri kimia.",
              },
              {
                title: "Limpasan air hujan",
                text: "Air hujan di kawasan perkotaan dan pertanian membawa sampah, pasir, nutrien, dan berbagai bahan kimia, sehingga mencemari limpasan permukaan.",
              },
            ],
          },
        ],
      },
      {
        id: "non-residential",
        title: "Air limbah nonhunian",
        navTitle: "Sumber nonhunian",
        blocks: [
          {
            type: "p",
            text: "Air limbah dari sumber nonhunian umumnya memerlukan tahap pengolahan tambahan. Banyak industri — pabrik susu, fasilitas layanan kesehatan, dan pabrik bir adalah contoh yang tepat — menghasilkan air limbah dengan kandungan polutan kimia dan biologis yang tinggi, sehingga cenderung menyediakan pengolahan sendiri atau pengolahan pendahuluan untuk melindungi sistem air limbah utama.",
          },
          {
            type: "p",
            text: "Berdasarkan beratnya, air limbah sebagian besar terdiri atas air, tetapi bahan lain dapat terkandung dalam jumlah yang cukup besar untuk membahayakan kesehatan masyarakat dan lingkungan. Komponen yang paling dikhawatirkan adalah komponen yang berpotensi menyebabkan penyakit atau efek merugikan bagi lingkungan.",
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Peran ECOKlien",
        blocks: [
          {
            type: "p",
            text: "ECOKlien memegang peran penting dalam pengelolaan air limbah, khususnya dalam pengolahan limbah cair biomedis. Sistemnya, seperti [BML](/products/biomedical-liquid-waste-treatment-system), dirancang untuk mendisinfeksi dan mengolah secara efisien limbah cair berbahaya yang dihasilkan di fasilitas layanan kesehatan, sehingga memenuhi baku mutu yang ditetapkan regulasi serta berkontribusi pada perlindungan lingkungan dan kesehatan masyarakat.",
          },
        ],
      },
    ],
    sources: [
      { label: "Merriam-Webster — Wastewater", href: "https://www.merriam-webster.com/dictionary/wastewater" },
      {
        label: "Wastewater Digest — What is wastewater?",
        href: "https://www.wwdmag.com/wastewater-treatment/article/10938418/what-is-wastewater",
      },
      { label: "Britannica — Wastewater treatment", href: "https://www.britannica.com/technology/wastewater-treatment" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "waterborne-diseases",
    title: "Penyakit yang Ditularkan melalui Air",
    cardSummary: "Penyakit yang disebabkan oleh patogen yang ditularkan melalui air yang terkontaminasi.",
    intro:
      "Pahami apa itu penyakit yang ditularkan melalui air dan bagaimana pengolahan limbah cair yang aman membantu mencegahnya.",
    category: "RISIKO KESEHATAN",
    simpleTerms:
      "Penyakit yang disebabkan oleh mikroorganisme patogen — bakteri, virus, dan parasit — yang ditularkan melalui air yang terkontaminasi.",
    sections: [
      {
        id: "what-is",
        title: "Apa itu penyakit yang ditularkan melalui air?",
        blocks: [
          {
            type: "p",
            text: "Penyakit yang ditularkan melalui air merupakan ancaman besar bagi kesehatan masyarakat, terutama di daerah yang tidak memiliki akses ke sumber air bersih dan higienis. Penyakit ini disebabkan oleh berbagai patogen yang terdapat dalam air yang tidak diolah dan menimbulkan masalah kesehatan serius bila tertelan atau bersentuhan dengan tubuh.",
          },
          {
            type: "definition",
            label: "PENYAKIT UTAMA YANG DITULARKAN MELALUI AIR",
            text: "Penyakit penting yang ditularkan melalui air antara lain penyakit diare, kolera, shigelosis, tifoid, hepatitis A dan E, serta poliomielitis.",
            note: "WHO, 2012, melalui PreventionWeb.",
          },
        ],
      },
      {
        id: "ecoklien",
        title: "ECOKlien melawan penyakit yang ditularkan melalui air",
        navTitle: "Peran ECOKlien",
        blocks: [
          {
            type: "p",
            text: "ECOKlien memegang peran penting dalam memerangi penyakit yang ditularkan melalui air. Sistem Pengolahan Limbah Cair Biomedis ECOKlien menyediakan solusi menyeluruh bagi fasilitas layanan kesehatan, laboratorium, dan pusat penelitian, yang menjamin pengelolaan dan pembuangan limbah cair berbahaya secara aman serta menghasilkan air olahan yang higienis dan berkualitas tinggi.",
          },
          {
            type: "cta",
            title: "Air yang lebih aman dimulai dari sumbernya.",
            text: "Jelajahi sistem pengolahan limbah cair biomedis ECOKlien.",
            label: "Lihat sistem pengolahan",
            href: BLW_SYSTEM,
          },
        ],
      },
    ],
    sources: [
      {
        label: "PreventionWeb — Waterborne diseases",
        href: "https://www.preventionweb.net/understanding-disaster-risk/terminology/hips/bi0018",
      },
    ],
  },
];
