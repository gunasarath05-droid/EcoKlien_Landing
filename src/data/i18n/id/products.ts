import type { ProductTranslation } from "../../products";

/**
 * Indonesian product translations: text fields only, keyed by `slug` (see src/i18n/README.md).
 * Lists (stages, steps, streams, facilities) follow the English order item by item.
 */
export const products: ProductTranslation[] = [
  {
    slug: "biomedical-liquid-waste-treatment-system",
    productname: "Sistem Pengolahan Limbah Cair Biomedis",
    eyebrow: "PENGOLAHAN LIMBAH CAIR BIOMEDIS CANGGIH",
    hero: {
      eyebrow: "PENGOLAHAN LIMBAH CAIR BIOMEDIS CANGGIH",
      title: "Sistem Pengolahan Limbah Cair Biomedis",
      subtitle: "Olah limbah cair biomedis. Langsung di sumbernya.",
      description:
        "Sistem pengolahan elektrokimia yang dirancang untuk menangani limbah cair biomedis yang mengandung darah, cairan tubuh, urine, sputum, dan aliran lain yang berpotensi terkontaminasi, dalam satu sistem pengolahan yang ringkas dan otomatis.",
      ctaText: "Ajukan Pertanyaan",
      secondaryCtaText: "Lihat Brosur + Lembar Data",
    },
    sourcesSection: {
      eyebrow: "Permasalahannya",
      heading: "Limbah cair biomedis tidak berasal dari satu tempat.",
      subtitle: "Dirancang khusus untuk tempat-tempat di mana layanan kesehatan dan ilmu pengetahuan berlangsung.",
      sources: ["Laboratorium", "Area Diagnostik", "Ruang Tindakan", "Fasilitas Klinis"],
      description: [
        "Rumah sakit dan fasilitas layanan kesehatan menghasilkan limbah cair di laboratorium, area diagnostik, ruang operasi, pusat dialisis, dan lingkungan klinis lainnya. Aliran limbah ini dapat mengandung kontaminan biologis, polutan organik, dan zat lain yang memerlukan pengolahan yang tepat sebelum dibuang atau digunakan kembali.",
        "Tantangannya bukan sekadar mengumpulkan limbah.",
        "Melainkan mengolahnya secara aman, efektif, dan praktis.",
      ],
    },
    technologySection: {
      eyebrow: "Teknologinya",
      heading: "Kenali BML dari ECOKlien — Satu sistem. Beragam tahap pengolahan.",
      description:
        "ECOKlien menggunakan teknologi elektrokimia canggih untuk mengolah dan mendisinfeksi limbah cair yang berpotensi terkontaminasi di lokasi, dengan sistem ringkas dan modular yang dirancang untuk mengurangi ketergantungan pada pengolahan kimia konvensional serta infrastruktur yang besar dan rumit.",
      ctaText: "Lihat Konfigurasi",
      imageBadge: "ECOKlien / SISTEM HIBRIDA DI LOKASI",
      stages: [
        {
          title: "Reaktor Primer",
          description:
            "Kontaminan didestabilisasi dan digumpalkan menjadi flok yang lebih besar sehingga lebih mudah dipisahkan dari cairan.",
        },
        {
          title: "Disinfeksi",
          description:
            "Disinfeksi elektrokimia bekerja pada mikroorganisme dan menurunkan beban patogen tanpa perlu penanganan bahan kimia berbahaya.",
        },
        {
          title: "Reaktor Sekunder",
          description:
            "Oksidasi elektrokimia menguraikan kontaminan organik yang sulit terurai dan senyawa kimia yang terdapat dalam aliran limbah biomedis.",
        },
        {
          title: "Pengurangan residu",
          description:
            "Pemrosesan multitahap yang canggih secara signifikan mengurangi residu kimia dan dampak lingkungan sebelum pembuangan.",
        },
      ],
    },
    closerSection: {
      eyebrow: "PENDEKATANNYA",
      headingLeft: "Dekatkan pengolahan ke tempat limbah dihasilkan.",
      headingRight:
        "Pengolahan air limbah konvensional dapat mengharuskan limbah cair terkontaminasi dikumpulkan dan dialirkan melalui proses pengolahan terpusat. ECOKlien menawarkan pendekatan yang berbeda.",
      steps: [
        {
          tag: "LANGKAH 1",
          title: "Dihasilkan",
          subtitle: "Titik sumber",
          description: "Limbah cair biomedis dihasilkan di seluruh area fasilitas.",
        },
        {
          tag: "LANGKAH 2",
          title: "Diolah",
          subtitle: "Masuk di lokasi",
          description: "Limbah masuk ke sistem pengolahan ECOKlien.",
        },
        {
          tag: "LANGKAH 3",
          title: "Dipisahkan & didisinfeksi",
          subtitle: "Tahap elektrokimia",
          description: "Pengolahan elektrokimia menangani polutan dan kontaminasi mikroba.",
        },
        {
          tag: "LANGKAH 4",
          title: "Digunakan kembali / dibuang / diolah lebih lanjut",
          subtitle: "Keluaran Eco Safe",
          description: "Hasil olahan diteruskan sesuai aplikasi dan persyaratan yang berlaku.",
        },
      ],
      footerNote: "Jalur pengolahan ringkas yang dirancang sesuai kenyataan di fasilitas layanan kesehatan.",
    },
    fluidsSection: {
      eyebrow: "YANG DIOLAH ECOKLIEN",
      heading: "Dari darah hingga cairan tubuh.",
      footerText:
        "Pengolahan dapat dikonfigurasi sesuai karakteristik air limbah yang masuk dan persyaratan aplikasi.",
      streams: [
        { title: "Proses laboratorium" },
        { title: "Limbah dialisis" },
        { title: "Sputum" },
        { title: "Urine" },
        { title: "Cairan tubuh" },
        { title: "Darah" },
      ],
    },
    applicationsSection: {
      eyebrow: "Aplikasi",
      heading: "Untuk lingkungan yang tidak boleh berhenti.",
      subtitle: "Dirancang untuk fasilitas layanan kesehatan dan laboratorium yang menghasilkan limbah cair biomedis.",
      image1Title: "Fasilitas layanan kesehatan",
      image2Title: "Laboratorium medis",
      facilities: [
        { title: "Rumah Sakit & Klinik", subtitle: "Limbah cair biomedis dari layanan klinis." },
        { title: "Laboratorium medis", subtitle: "Limbah cair yang dihasilkan oleh proses laboratorium." },
        { title: "Pusat diagnostik", subtitle: "Untuk fasilitas yang melakukan pemeriksaan diagnostik." },
        { title: "Fasilitas bedah", subtitle: "Limbah cair dari lingkungan layanan bedah." },
        { title: "Laboratorium riset", subtitle: "Untuk kegiatan riset biomedis dan laboratorium." },
        { title: "Klinik gawat darurat", subtitle: "Lingkungan layanan di titik perawatan" },
        { title: "Pusat layanan spesialis", subtitle: "Alur kerja klinis khusus" },
        { title: "Pusat bedah rawat jalan", subtitle: "Untuk area tindakan rawat jalan" },
        { title: "Panti wreda", subtitle: "Untuk fasilitas dengan dukungan medis 24/7" },
      ],
    },
    configurationsSection: {
      eyebrow: "KONFIGURASI SISTEM",
      heading: "Pilih sistem sesuai aplikasi Anda.",
      subtitle:
        "Setiap fasilitas layanan kesehatan memiliki volume, karakteristik, dan kebutuhan pengolahan air limbah yang berbeda. ECOKlien tersedia dalam beragam konfigurasi yang dirancang untuk berbagai aplikasi.",
      ctaCard: { buttonText: "Unduh Brosur" },
      footerNote:
        "Minta brosur dan diskusikan instalasi, utilitas, komposisi limbah, serta kebutuhan operasional bersama tim teknis kami.",
    },
  },
  {
    slug: "hospital-effluent-treatment-systems",
    productname: "Sistem Pengolahan Efluen Rumah Sakit",
    eyebrow: "PENGOLAHAN TERDESENTRALISASI DI FASILITAS",
    hero: {
      eyebrow: "PENGOLAHAN TERDESENTRALISASI DI FASILITAS",
      title: "Sistem Pengolahan Efluen Rumah Sakit",
      subtitle: "Pengolahan air limbah rumah sakit bervolume besar secara kontinu",
      description:
        "Untuk fasilitas layanan kesehatan yang menghasilkan limbah cair biomedis dalam volume lebih besar dan lebih kontinu. Sistem pengolahan ringkas yang dirancang untuk terintegrasi dengan infrastruktur fasilitas yang ada, sekaligus memberikan pengolahan terkendali sebelum pembuangan atau penanganan lebih lanjut.",
      ctaText: "Jelajahi",
    },
    sourcesSection: {
      eyebrow: "Tantangannya",
      heading: "Mengolah air limbah kontinu dari berbagai departemen.",
      subtitle: "Direkayasa untuk aliran air limbah rumah sakit yang kompleks.",
      sources: ["Ruang Rawat Inap", "ICU & IGD", "Laboratorium Sentral", "Pusat Dialisis"],
      description: [
        "Efluen rumah sakit mengandung campuran bahan organik, bahan aktif farmasi, dan agen mikrobiologis.",
        "Sistem STP biologis konvensional kesulitan menangani disinfektan beracun dan antibiotik.",
        "Sistem elektrokimia hibrida ECOKlien memastikan destabilisasi dan penghancuran kontaminan resisten secara cepat.",
      ],
    },
    technologySection: {
      eyebrow: "Teknologinya",
      heading: "Pengolahan Hibrida Berkapasitas Tinggi secara Kontinu",
      description:
        "Menggabungkan Reaktor Primer dan Reaktor Sekunder untuk mengolah efluen rumah sakit yang kompleks dari berbagai departemen secara andal.",
      ctaText: "Lihat Konfigurasi",
      imageBadge: "ECOKlien / SISTEM PENGOLAHAN FASILITAS",
      stages: [
        {
          title: "Reaktor Primer",
          description:
            "Mendestabilisasi padatan tersuspensi, residu obat, dan kontaminan organik menjadi flok yang dapat dipisahkan.",
        },
        {
          title: "Penghancuran Patogen",
          description:
            "Pembentukan oksidan di lokasi membasmi bakteri rumah sakit yang resisten terhadap berbagai obat tanpa bahan kimia berbahaya.",
        },
        {
          title: "Reaktor Sekunder",
          description: "Menguraikan antibiotik yang sulit terurai, pengganggu endokrin, dan residu kimia.",
        },
        {
          title: "Minimalisasi Lumpur",
          description:
            "Menghasilkan lumpur hingga 70% lebih sedikit dibandingkan pengolahan koagulasi kimia konvensional.",
        },
      ],
    },
    closerSection: {
      eyebrow: "SISTEM TERINTEGRASI",
      headingLeft: "Integrasi mulus ke dalam infrastruktur utilitas rumah sakit.",
      headingRight: "Tapak modular memungkinkan pemasangan di ruang bawah tanah atau ruang utilitas yang sudah ada.",
      steps: [
        {
          tag: "ALIRAN MASUK",
          title: "Aliran Limbah Rumah Sakit",
          subtitle: "Efluen Gabungan",
          description: "Efluen yang dikumpulkan dari area klinis dan nonklinis rumah sakit.",
        },
        {
          tag: "PENYANGGA",
          title: "Unit Ekualisasi",
          subtitle: "Pengaturan Aliran",
          description: "Menyeragamkan pH dan beban organik sebelum masuk ke reaktor elektrokimia.",
        },
        {
          tag: "INTI",
          title: "Sel Elektrokimia Hibrida",
          subtitle: "Pemrosesan Kontinu",
          description: "Reaktor modular berkapasitas tinggi yang mengolah efluen secara kontinu.",
        },
        {
          tag: "ALIRAN KELUAR",
          title: "Penggunaan Kembali atau Pembuangan yang Aman",
          subtitle: "Standar Regulasi",
          description: "Air hasil olahan layak untuk penggelontoran toilet, pertamanan, atau pembuangan ke saluran.",
        },
      ],
      footerNote:
        "Konfigurasi khusus yang direkayasa untuk memenuhi standar PCB (Pollution Control Board, Badan Pengendalian Pencemaran).",
    },
    fluidsSection: {
      eyebrow: "SPEKTRUM EFLUEN",
      heading: "Pengolahan air limbah rumah sakit yang menyeluruh.",
      footerText: "Mampu menetralkan beragam agen kimia, biologis, dan farmasi.",
      streams: [
        { title: "Limbah Dialisis" },
        { title: "Limbah Kimia Laboratorium" },
        { title: "Air Bilasan Disinfektan" },
        { title: "Efluen Patologi" },
        { title: "Residu Cair Kamar Operasi" },
        { title: "Bio-efluen Umum" },
      ],
    },
    applicationsSection: {
      eyebrow: "Fasilitas Sasaran",
      heading: "Direkayasa untuk skala besar dan operasi kontinu.",
      subtitle: "Ideal untuk rumah sakit menengah hingga besar, jaringan layanan kesehatan, dan kampus medis.",
      image1Title: "Rumah Sakit Multispesialis",
      image2Title: "Kampus Riset Medis",
      facilities: [
        { title: "Rumah Sakit Umum", subtitle: "Fasilitas dengan 100+ hingga 1000+ tempat tidur" },
        { title: "Klinik Multispesialis", subtitle: "Unit bedah dan rawat inap" },
        { title: "Fakultas Kedokteran", subtitle: "Laboratorium rumah sakit dan akademik" },
        { title: "Pusat Pengobatan Kanker", subtitle: "Efluen kemoterapi & radiasi" },
        { title: "Pusat Trauma", subtitle: "Limbah tindakan berbeban tinggi secara kontinu" },
        { title: "Jaringan Klinik Dialisis", subtitle: "Aliran cairan salin dan asam bervolume tinggi" },
      ],
    },
    configurationsSection: {
      eyebrow: "KAPASITAS",
      heading: "Kapasitas yang dapat ditingkatkan sesuai kebutuhan fasilitas.",
      subtitle: "Disesuaikan dengan volume efluen yang dihasilkan per hari.",
      ctaCard: { buttonText: "Unduh Brosur" },
      footerNote: "*Paket turnkey lengkap untuk pekerjaan sipil, kelistrikan, dan otomasi tersedia atas permintaan.",
    },
  },
  {
    slug: "biomedical-liquid-waste-disinfection-system",
    productname: "Sistem Disinfeksi Limbah Cair Biomedis",
    eyebrow: "SISTEM DI TITIK SUMBER",
    hero: {
      eyebrow: "SISTEM DI TITIK SUMBER",
      title: "Sistem Disinfeksi Limbah Cair Biomedis",
      subtitle: "Disinfeksi mikroba yang cepat tanpa bahan kimia berbahaya",
      description:
        "Sistem disinfeksi elektrokimia untuk kontaminasi mikroba pada limbah cair biomedis. Ringkas dan mudah disesuaikan, dapat digunakan sebagai pengolahan khusus yang terintegrasi dalam proses pengolahan air limbah yang lebih luas bila diperlukan.",
      ctaText: "Jelajahi",
    },
    sourcesSection: {
      eyebrow: "Risiko mikroba",
      heading: "Menetralkan beban patogen di titik asalnya.",
      subtitle: "Menghilangkan bahaya biosafety sebelum masuk ke saluran pembuangan.",
      sources: [
        "Laboratorium Mikrobiologi",
        "Ruang Rawat Penyakit Infeksi",
        "Bank Darah",
        "Area Preparasi Sampel",
      ],
      description: [
        "Mikroorganisme patogen menimbulkan bahaya infeksi serius bagi jaringan perpipaan dan petugas sanitasi.",
        "Pemberian dosis klorin atau hipoklorit secara manual menghasilkan senyawa organoklorin beracun dan uap berbahaya.",
        "Sistem disinfeksi ECOKlien menggunakan radikal elektrokimia yang dibentuk di lokasi untuk menetralkan patogen secara seketika.",
      ],
    },
    technologySection: {
      eyebrow: "Teknologinya",
      heading: "Disinfeksi Mikroba Elektrokimia",
      description:
        "Memanfaatkan generator oksidan campuran untuk membasmi bakteri, virus, dan jamur dengan waktu kontak yang singkat.",
      ctaText: "Lihat Konfigurasi",
      imageBadge: "ECOKlien / UNIT DISINFEKSI",
      stages: [
        {
          title: "Pra-klarifikasi",
          description: "Menstabilkan beban biologis tersuspensi untuk mengoptimalkan penetrasi UV dan elektrokimia.",
        },
        {
          title: "Elektroklorinasi",
          description: "Membentuk klorin aktif dan radikal hidroksil dari garam alami yang terdapat dalam cairan.",
        },
        {
          title: "Lisis Membran",
          description: "Sel elektrokimia merusak dinding sel mikroba sehingga mencegah terbentuknya resistansi.",
        },
        {
          title: "Tanpa Jejak Kimia",
          description: "Tidak meninggalkan residu kimia beracun yang persisten dalam aliran efluen hasil olahan.",
        },
      ],
    },
    closerSection: {
      eyebrow: "BIOSAFETY",
      headingLeft: "Disinfeksi di titik sumber untuk zona berisiko tinggi.",
      headingRight: "Terhubung langsung ke wastafel laboratorium dan unit pembuangan klinis.",
      steps: [
        {
          tag: "PENAMPUNGAN",
          title: "Antarmuka Wastafel / Saluran",
          subtitle: "Aliran Masuk Seketika",
          description: "Sambungan pipa langsung ke wastafel biosafety laboratorium.",
        },
        {
          tag: "DETEKSI",
          title: "Sensor Level Otomatis",
          subtitle: "Pemicu Instan",
          description: "Sistem aktif secara otomatis saat cairan masuk.",
        },
        {
          tag: "DISINFEKSI",
          title: "Sel Kontak Cepat",
          subtitle: "Tingkat Pembasmian 99.99%",
          description: "Pembentukan radikal elektrokimia membasmi beban mikroba dalam hitungan detik.",
        },
        {
          tag: "PEMBUANGAN AMAN",
          title: "Aliran Keluar Saluran yang Tersanitasi",
          subtitle: "Efluen Ternetralisasi",
          description: "Cairan yang tidak berbahaya mengalir dengan aman ke jaringan saluran pembuangan standar.",
        },
      ],
      footerNote: "Sesuai dengan pedoman disinfeksi penanganan limbah biomedis dari WHO dan CPCB.",
    },
    fluidsSection: {
      eyebrow: "TARGET MIKROBA",
      heading: "Pembasmian patogen berspektrum luas.",
      footerText: "Efektif terhadap bakteri, organisme pembentuk spora, serta virus berlipid dan tidak berlipid.",
      streams: [
        { title: "Kultur Bakteri" },
        { title: "Media Virus" },
        { title: "Sputum Klinis" },
        { title: "Spesimen Darah" },
        { title: "Limbah Sentrifus" },
        { title: "Cairan Serologis" },
      ],
    },
    applicationsSection: {
      eyebrow: "Aplikasi Khusus",
      heading: "Dirancang untuk lingkungan yang sensitif terhadap biosafety.",
      subtitle: "Ketika penetralan mikroba secara seketika menjadi yang utama.",
      image1Title: "Departemen Patologi",
      image2Title: "Laboratorium Mikrobiologi",
      facilities: [
        { title: "Laboratorium Mikrobiologi", subtitle: "Wastafel preparasi kultur & pembuangan" },
        { title: "Ruang Cuci Bank Darah", subtitle: "Pemisahan & pencucian komponen" },
        { title: "Unit Uji Virologi", subtitle: "Biokontainmen dan pembuangan sampel" },
        { title: "Wastafel Ruang Isolasi", subtitle: "Air limbah dengan patogen menular" },
      ],
    },
    configurationsSection: {
      eyebrow: "KAPASITAS",
      heading: "Unit disinfeksi plug-and-play yang ringkas.",
      subtitle: "Tersedia model pemasangan di dinding dan di bawah meja.",
      ctaCard: { buttonText: "Unduh Brosur" },
      footerNote: "*Tersedia dalam enklosur baja tahan karat kelas medis tahan percikan IP65.",
    },
  },
];
