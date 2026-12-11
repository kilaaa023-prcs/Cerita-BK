/* =========================================================
   MATERI.JS — PUSAT MATERI KEILMUAN PRODI BK (UNINDRA)
   ========================================================= */

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Data 8 Modul Keilmuan Prodi Bimbingan & Konseling
const MATERI_BK = [
    {
        id: 'konsep-dasar',
        code: 'Modul 01',
        category: 'konsep',
        categoryLabel: 'Konsep & Landasan',
        badgeClass: 'bg-sage-soft text-forest-800',
        readTime: '6 Menit Baca',
        title: 'Hakikat, Tujuan, dan 5 Fungsi Bimbingan & Konseling',
        summary: 'Memahami perbedaan bimbingan dan konseling, tujuan perkembangan konseli secara optimal, serta 5 fungsi utama BK di satuan pendidikan.',
        tags: ['hakikat bk', 'fungsi bk', 'permendikbud 111', 'prayitno', 'dasar bk'],
        pengertian: 'Bimbingan dan Konseling (BK) adalah upaya sistematis, objektif, logis, berkelanjutan, dan terprogram yang dilakukan oleh konselor untuk memfasilitasi perkembangan konseli agar mencapai kemandirian dalam kehidupannya (Permendikbud No. 111 Tahun 2014).',
        poinInti: [
            {
                judul: 'Fungsi Pemahaman',
                isi: 'Membantu konseli dan pihak terkait memahami potensi diri, lingkungan pendidikan, pekerjaan, serta norma yang berlaku.'
            },
            {
                judul: 'Fungsi Pencegahan (Preventif)',
                isi: 'Mencegah munculnya berbagai permasalahan yang dapat menghambat perkembangan pribadi, sosial, belajar, maupun karir konseli.'
            },
            {
                judul: 'Fungsi Pengentasan (Kuratif)',
                isi: 'Membantu konseli mengurai dan menyelesaikan masalah yang sedang dialami melalui layanan konseling yang tepat.'
            },
            {
                judul: 'Fungsi Pemeliharaan & Pengembangan',
                isi: 'Menjaga kondisi positif yang sudah dimiliki konseli sekaligus mendorong pengembangan potensi dan bakatnya secara berkelanjutan.'
            },
            {
                judul: 'Fungsi Advokasi',
                isi: 'Membela dan melindungi hak-hak konseli apabila mengalami perlakuan yang tidak adil atau hambatan sistemik di lingkungannya.'
            }
        ],
        contohPenerapan: 'Saat mahasiswa baru mengalami kesulitan adaptasi kampus, konselor menjalankan fungsi preventif melalui layanan orientasi kampus, sekaligus fungsi pengembangan lewat pelatihan manajemen waktu.',
        referensi: 'Prayitno & Amti, E. (2015). Dasar-Dasar Bimbingan dan Konseling; Permendikbud RI No. 111 Tahun 2014 tentang BK pada Pendidikan Dasar dan Menengah.',
        checklist: [
            'Saya dapat membedakan peran bimbingan (lebih preventif/edukatif) dan konseling (lebih mendalam/pengentasan).',
            'Saya mampu menyebutkan dan memberi contoh nyata dari 5 fungsi utama BK.',
            'Saya memahami bahwa tujuan akhir BK adalah kemandirian konseli, bukan ketergantungan pada konselor.'
        ],
        service: 'Konseling Akademik',
        note: 'Saya mahasiswa Prodi BK dan ingin berdiskusi tentang konsep dasar & fungsi layanan BK.'
    },
    {
        id: 'asas-bk',
        code: 'Modul 02',
        category: 'konsep',
        categoryLabel: 'Konsep & Landasan',
        badgeClass: 'bg-sage-soft text-forest-800',
        readTime: '7 Menit Baca',
        title: '12 Asas Bimbingan & Konseling bagi Calon Konselor',
        summary: 'Pedoman penyelenggaraan layanan BK mulai dari asas kerahasiaan, kesukarelaan, keterbukaan, hingga alih tangan kasus dan tut wuri handayani.',
        tags: ['12 asas bk', 'kerahasiaan', 'kesukarelaan', 'keterbukaan', 'alih tangan kasus'],
        pengertian: 'Asas-asas BK merupakan ketentuan dan prinsip dasar yang wajib dipegang teguh oleh konselor dalam menyelenggarakan setiap layanan agar proses konseling berjalan efektif, etis, dan bermartabat.',
        poinInti: [
            {
                judul: 'Asas Kerahasiaan (Kunci Utama)',
                isi: 'Segala data dan keterangan konseli dijaga kerahasiaannya. Ini adalah fondasi kepercayaan yang menentukan keberhasilan seluruh layanan BK.'
            },
            {
                judul: 'Asas Kesukarelaan & Keterbukaan',
                isi: 'Konseli datang tanpa paksaan (sukarela) dan didorong untuk jujur serta terbuka, sementara konselor juga terbuka menerima konseli tanpa prasangka.'
            },
            {
                judul: 'Asas Kegiatan, Kemandirian & Kekinian',
                isi: 'Konseli berpartisipasi aktif dalam sesi, diarahkan mampu mengambil keputusan sendiri, serta fokus pada persoalan yang sedang dihadapi saat ini.'
            },
            {
                judul: 'Asas Kedinamisan, Keterpaduan & Kenormatifan',
                isi: 'Layanan selalu bergerak maju mengikuti perubahan konseli, selaras antar berbagai aspek kepribadian, serta tidak bertentangan dengan norma agama, hukum, dan budaya.'
            },
            {
                judul: 'Asas Keahlian, Alih Tangan Kasus & Tut Wuri Handayani',
                isi: 'Layanan dilakukan secara profesional oleh ahli BK; jika di luar kewenangan dilakukan referral (alih tangan kasus); dan layanan selalu memberi dorongan positif dari belakang.'
            }
        ],
        contohPenerapan: 'Ketika seorang siswa dipaksa wali kelas menghadap guru BK, konselor terlebih dahulu membangun rasa aman agar keterlibatan siswa berubah dari terpaksa menjadi sukarela sebelum masuk ke inti persoalan.',
        referensi: 'Prayitno (2017). Konseling Profesional yang Berhasil; Yusuf, S. & Nurihsan, J. (2014). Landasan Bimbingan & Konseling.',
        checklist: [
            'Saya memahami mengapa asas kerahasiaan disebut sebagai asas kunci dalam BK.',
            'Saya dapat menjelaskan kapan asas alih tangan kasus (referral) harus diterapkan.',
            'Saya mampu membedakan asas kesukarelaan, keterbukaan, dan kemandirian dalam praktik sesi.'
        ],
        service: 'Konseling Individu',
        note: 'Saya ingin berdiskusi mengenai penerapan 12 asas BK dalam praktik konseling.'
    },
    {
        id: 'empat-bidang',
        code: 'Modul 03',
        category: 'layanan',
        categoryLabel: 'Bidang & Layanan',
        badgeClass: 'bg-warm-soft text-terracotta-dark',
        readTime: '6 Menit Baca',
        title: 'Empat Bidang Layanan BK: Pribadi, Sosial, Belajar, dan Karir',
        summary: 'Ruang lingkup permasalahan dan pengembangan konseli dalam empat bidang layanan utama BK beserta contoh programnya di sekolah dan kampus.',
        tags: ['bidang pribadi', 'bidang sosial', 'bidang belajar', 'bidang karir', '4 bidang bk'],
        pengertian: 'Seluruh program dan layanan Bimbingan & Konseling dikelompokkan ke dalam empat bidang layanan agar kebutuhan perkembangan konseli tertangani secara utuh dan seimbang.',
        poinInti: [
            {
                judul: '1. Bidang Pribadi',
                isi: 'Memfasilitasi konseli memahami diri, menerima kelebihan/kekurangan, mengelola emosi dan stres, serta membangun konsep diri dan nilai spiritual yang sehat.'
            },
            {
                judul: '2. Bidang Sosial',
                isi: 'Membantu konseli membangun relasi interpersonal yang harmonis, komunikasi asertif, empati, penyelesaian konflik, serta penyesuaian diri di lingkungan kelompok.'
            },
            {
                judul: '3. Bidang Belajar (Akademik)',
                isi: 'Mendampingi konseli mengenali gaya belajar, menyusun strategi belajar efektif, mengatur waktu, mengatasi prokrastinasi, dan menyelesaikan hambatan studi.'
            },
            {
                judul: '4. Bidang Karir',
                isi: 'Memfasilitasi eksplorasi minat, bakat, informasi dunia kerja/studi lanjut, pengambilan keputusan karir, dan perencanaan masa depan secara realistis.'
            }
        ],
        contohPenerapan: 'Seorang mahasiswa semester akhir yang stres menyusun skripsi sekaligus bingung melamar kerja dapat dibantu melalui integrasi bidang belajar (strategi pengerjaan skripsi) dan bidang karir (pemetaan portofolio & peluang kerja).',
        referensi: 'Ditjen GTK Kemendikbud (2016). Panduan Operasional Penyelenggaraan (POP) Bimbingan dan Konseling.',
        checklist: [
            'Saya mampu mengelompokkan kasus konseli ke dalam bidang pribadi, sosial, belajar, atau karir.',
            'Saya memahami bahwa satu kasus nyata sering kali melibatkan lebih dari satu bidang layanan.',
            'Saya bisa merancang minimal satu contoh topik layanan klasikal untuk masing-masing bidang.'
        ],
        service: 'Bimbingan Karir',
        note: 'Saya ingin berdiskusi tentang perancangan program pada 4 bidang layanan BK.'
    },
    {
        id: 'jenis-layanan',
        code: 'Modul 04',
        category: 'layanan',
        categoryLabel: 'Bidang & Layanan',
        badgeClass: 'bg-warm-soft text-terracotta-dark',
        readTime: '7 Menit Baca',
        title: 'Jenis Layanan BK & Struktur BK Komprehensif',
        summary: 'Memahami ragam jenis layanan (orientasi, informasi, konseling individu/kelompok, mediasi, advokasi) serta 4 komponen BK Komprehensif.',
        tags: ['pola 17 plus', 'bk komprehensif', 'layanan dasar', 'layanan responsif', 'konseling kelompok'],
        pengertian: 'Dalam praktiknya di Indonesia, pelaksanaan BK mengenal pendekatan Pola 17 Plus (jenis-jenis layanan dan kegiatan pendukung) serta model BK Komprehensif yang terdiri dari empat komponen program.',
        poinInti: [
            {
                judul: 'Layanan Dasar (BK Komprehensif)',
                isi: 'Layanan bersifat preventif dan pengembangan untuk seluruh konseli melalui bimbingan klasikal, bimbingan kelompok, dan media informasi (poster/web).'
            },
            {
                judul: 'Layanan Responsif',
                isi: 'Bantuan segera bagi konseli yang menghadapi masalah mendesak melalui konseling individual, konseling kelompok, konsultasi, mediasi, atau alih tangan kasus.'
            },
            {
                judul: 'Perencanaan Individual & Peminatan',
                isi: 'Membantu konseli merumuskan dan memantau rencana studi, peminatan jurusan, magang, hingga arah karir berdasarkan data asesmen dirinya.'
            },
            {
                judul: 'Dukungan Sistem',
                isi: 'Kegiatan manajemen program BK, pengembangan profesi konselor, kolaborasi dengan dosen/orang tua, serta riset dan evaluasi program.'
            }
        ],
        contohPenerapan: 'Saat terjadi konflik antar anggota organisasi mahasiswa, konselor menjalankan layanan responsif berupa layanan mediasi untuk mempertemukan kedua pihak secara netral dan konstruktif.',
        referensi: 'Gysbers, N. C. & Henderson, P. (2012). Developing & Managing Your School Guidance & Counseling Program; POP BK Kemendikbud.',
        checklist: [
            'Saya dapat menjelaskan perbedaan layanan dasar dan layanan responsif dalam BK Komprehensif.',
            'Saya mengetahui peran layanan konsultasi, mediasi, dan advokasi.',
            'Saya memahami pentingnya dukungan sistem agar program BK berjalan terukur.'
        ],
        service: 'Konseling Kelompok',
        note: 'Saya ingin berdiskusi tentang penerapan komponen BK Komprehensif dan layanan kelompok.'
    },
    {
        id: 'microskills',
        code: 'Modul 05',
        category: 'teknik',
        categoryLabel: 'Teknik Konseling',
        badgeClass: 'bg-gold-soft text-gold-dark',
        readTime: '6 Menit Baca',
        title: 'Keterampilan Dasar Konseling (Microskills)',
        summary: 'Latihan keterampilan komunikasi terapeutik: attending, empati, paraphrasing, reflection of feeling, open questioning, hingga summarizing.',
        tags: ['microskills', 'attending', 'empati', 'paraphrasing', 'reflection of feeling', 'ivey'],
        pengertian: 'Microskills adalah keterampilan komunikasi spesifik yang digunakan konselor untuk membangun rapport, mengeksplorasi cerita konseli secara mendalam, dan membantu konseli menemukan wawasan baru (Allen Ivey).',
        poinInti: [
            {
                judul: 'Attending (Perilaku Menghampiri)',
                isi: 'Hadir penuh secara fisik dan psikologis: kontak mata yang wajar, postur tubuh terbuka, ekspresi hangat, dan mendengarkan aktif tanpa memotong.'
            },
            {
                judul: 'Open & Closed Questioning',
                isi: 'Pertanyaan terbuka ("Bagaimana perasaanmu saat...") mendorong eksplorasi luas, sedangkan pertanyaan tertutup dipakai seperlunya untuk klarifikasi fakta.'
            },
            {
                judul: 'Paraphrasing (Parafrase Isi)',
                isi: 'Menyampaikan kembali inti cerita konseli dengan kalimat konselor sendiri untuk memastikan pemahaman yang akurat.'
            },
            {
                judul: 'Reflection of Feeling (Refleksi Perasaan)',
                isi: 'Menangkap dan memantulkan emosi di balik kata-kata konseli, misalnya: "Kamu tampak merasa lelah sekaligus kecewa karena usahamu belum dihargai."'
            },
            {
                judul: 'Summarizing (Menyimpulkan)',
                isi: 'Merangkum poin-poin utama pembicaraan di tengah atau akhir sesi agar alur konseling tetap terarah dan rencana tindak lanjut menjadi jelas.'
            }
        ],
        contohPenerapan: 'Alih-alih langsung memberi nasihat ("Seharusnya kamu jangan malas"), konselor memakai refleksi perasaan: "Kelihatannya tekanan tugas akhir ini membuatmu merasa kewalahan sampai bingung harus mulai dari mana."',
        referensi: 'Ivey, A. E., Ivey, M. B., & Zalaquett, C. P. (2018). Intentional Interviewing and Counseling; Willis, S. S. (2014). Konseling Individual: Teori dan Praktek.',
        checklist: [
            'Saya bisa membedakan paraphrasing (fokus isi/fakta) dengan reflection of feeling (fokus emosi).',
            'Saya memahami mengapa konselor menghindari memberi nasihat secara terburu-buru di awal sesi.',
            'Saya mampu menyusun kalimat pertanyaan terbuka yang tidak terkesan menginterogasi.'
        ],
        service: 'Konseling Individu',
        note: 'Saya ingin berlatih atau berdiskusi tentang microskills konseling (attending & refleksi).'
    },
    {
        id: 'pendekatan-konseling',
        code: 'Modul 06',
        category: 'teknik',
        categoryLabel: 'Teknik Konseling',
        badgeClass: 'bg-gold-soft text-gold-dark',
        readTime: '8 Menit Baca',
        title: '3 Pendekatan Utama: Person-Centered, CBT, & Behavioral',
        summary: 'Perbandingan tokoh, asumsi dasar manusia, tujuan konseling, dan teknik inti dari pendekatan Humanistik (Rogers), Kognitif (CBT), dan Behavioral.',
        tags: ['carl rogers', 'person centered', 'cbt', 'behavioral', 'corey', 'teori konseling'],
        pengertian: 'Pemahaman teori dan pendekatan konseling membantu konselor memilih strategi intervensi yang sesuai dengan karakteristik masalah dan kebutuhan unik setiap konseli.',
        poinInti: [
            {
                judul: 'Person-Centered Therapy (Carl Rogers)',
                isi: 'Meyakini setiap individu memiliki potensi aktualisasi diri. Konselor menyediakan 3 kondisi inti: Congruence (keaslian), Unconditional Positive Regard (penerimaan tanpa syarat), dan Accurate Empathy.'
            },
            {
                judul: 'Cognitive Behavioral Therapy / CBT (Aaron Beck & Albert Ellis)',
                isi: 'Berfokus pada keterkaitan antara pikiran (kognisi), emosi, dan perilaku. Teknik utamanya meliputi identifikasi distorsi kognitif, restrukturisasi kognitif, dan latihan pekerjaan rumah (homework).'
            },
            {
                judul: 'Konseling Behavioral (Skinner, Wolpe, Bandura)',
                isi: 'Memandang perilaku bermasalah sebagai hasil belajar yang dapat diubah. Teknik populernya antara lain reinforcement (penguatan), modeling, desensitisasi sistematis, dan kontrak perilaku.'
            }
        ],
        contohPenerapan: 'Untuk mahasiswa yang cemas berlebihan saat presentasi karena berpikir "pasti semua orang menertawakan saya", pendekatan CBT membantu menguji bukti pikiran tersebut dan menggantinya dengan pikiran yang lebih realistis.',
        referensi: 'Corey, G. (2017). Theory and Practice of Counseling and Psychotherapy (10th Ed.). Cengage Learning.',
        checklist: [
            'Saya dapat menyebutkan 3 kondisi inti (core conditions) dalam pendekatan Person-Centered Carl Rogers.',
            'Saya memahami cara kerja hubungan Pikiran -> Perasaan -> Perilaku dalam CBT.',
            'Saya mengenal minimal 2 teknik intervensi dari pendekatan Behavioral.'
        ],
        service: 'Konseling Individu',
        note: 'Saya ingin berdiskusi tentang penerapan teori konseling (Person-Centered, CBT, Behavioral).'
    },
    {
        id: 'kode-etik',
        code: 'Modul 07',
        category: 'etik',
        categoryLabel: 'Kode Etik & Asesmen',
        badgeClass: 'bg-plum-soft text-plum',
        readTime: '6 Menit Baca',
        title: 'Kode Etik Profesi Konselor (ABKIN) & Batas Kerahasiaan',
        summary: 'Memahami tanggung jawab etis konselor terhadap konseli, sejawat, dan masyarakat, termasuk kondisi pengecualian kerahasiaan saat krisis.',
        tags: ['kode etik', 'abkin', 'kerahasiaan', 'informed consent', 'dual relationship', 'profesi bk'],
        pengertian: 'Kode Etik Bimbingan dan Konseling Indonesia (ABKIN) adalah standar moral dan profesional yang melindungi kesejahteraan konseli sekaligus menjaga kehormatan profesi konselor.',
        poinInti: [
            {
                judul: 'Informed Consent (Persetujuan Sadar)',
                isi: 'Konseli berhak mengetahui sejak awal mengenai tujuan sesi, prosedur, hak kerahasiaan, batasan layanan, serta kebebasan untuk melanjutkan atau menghentikan sesi.'
            },
            {
                judul: 'Batasan Asas Kerahasiaan',
                isi: 'Kerahasiaan wajib dijaga penuh, KECUALI bila terdapat ancaman bahaya serius yang mengancam keselamatan jiwa konseli sendiri (mis. risiko bunuh diri), keselamatan orang lain, atau kewajiban hukum tertentu.'
            },
            {
                judul: 'Menghindari Hubungan Ganda (Dual Relationship)',
                isi: 'Konselor menjaga batas profesional dan menghindari relasi pribadi/bisnis yang dapat mengganggu objektivitas atau merugikan konseli.'
            },
            {
                judul: 'Batas Kompetensi & Alih Tangan',
                isi: 'Konselor hanya menangani kasus sesuai kompetensi keilmuannya dan wajib melakukan referral apabila konseli membutuhkan intervensi medis atau psikologis klinis.'
            }
        ],
        contohPenerapan: 'Sebelum sesi dimulai, konselor menjelaskan secara singkat: "Semua ceritamu bersifat rahasia dan tidak akan dibagikan ke siapa pun, kecuali jika ada hal yang membahayakan keselamatan dirimu atau orang lain."',
        referensi: 'Pengurus Besar ABKIN (2018). Kode Etik Bimbingan dan Konseling Indonesia.',
        checklist: [
            'Saya memahami tujuan informed consent di awal pertemuan konseling.',
            'Saya tahu kondisi darurat apa saja yang menjadi pengecualian asas kerahasiaan.',
            'Saya memahami pentingnya menjaga batas profesional dan menghindari dual relationship.'
        ],
        service: 'Konseling Individu',
        note: 'Saya ingin berdiskusi mengenai dilema etis dan Kode Etik Profesi BK (ABKIN).'
    },
    {
        id: 'asesmen-bk',
        code: 'Modul 08',
        category: 'etik',
        categoryLabel: 'Kode Etik & Asesmen',
        badgeClass: 'bg-plum-soft text-plum',
        readTime: '7 Menit Baca',
        title: 'Asesmen Kebutuhan Konseli: Instrumen Tes & Non-Tes',
        summary: 'Cara mengidentifikasi kebutuhan nyata konseli menggunakan observasi, wawancara, AUM, AKPD, dan sosiometri sebagai dasar penyusunan program BK.',
        tags: ['asesmen', 'non tes', 'aum', 'akpd', 'sosiometri', 'observasi', 'wawancara'],
        pengertian: 'Asesmen dalam BK adalah proses pengumpulan, analisis, dan interpretasi data mengenai kondisi, kebutuhan, potensi, dan masalah konseli sebagai dasar penyusunan program layanan dan RPL.',
        poinInti: [
            {
                judul: 'Observasi & Wawancara',
                isi: 'Observasi mengamati perilaku konseli secara langsung (bisa menggunakan daftar cek atau catatan anekdot), sedangkan wawancara menggali data secara mendalam lewat tanya-jawab terarah.'
            },
            {
                judul: 'Angket Kebutuhan (AKPD) & AUM',
                isi: 'AKPD (Angket Kebutuhan Peserta Didik) dan AUM (Alat Ungkap Masalah) membantu memetakan profil kebutuhan kelompok secara cepat agar program BK tepat sasaran.'
            },
            {
                judul: 'Sosiometri',
                isi: 'Teknik untuk memetakan pola hubungan sosial dalam kelompok/kelas, sehingga konselor dapat mengenali konseli yang populer maupun yang terisolasi secara sosial.'
            },
            {
                judul: 'Instrumen Tes Psikologis',
                isi: 'Meliputi tes inteligensi, bakat, minat, dan kepribadian. Penggunaan dan interpretasi tes terstandar menuntut sertifikasi/kewenangan khusus sesuai aturan profesi.'
            }
        ],
        contohPenerapan: 'Setelah menyebarkan AKPD di awal semester dan menemukan 65% peserta didik mengalami kesulitan manajemen waktu, konselor memprioritaskan materi manajemen waktu dalam layanan klasikal dan RPL.',
        referensi: 'Komalasari, G., Wahyuni, E., & Karsih (2016). Asesmen Teknik Nontes dalam Perspektif BK Komprehensif.',
        checklist: [
            'Saya bisa membedakan asesmen teknik tes dan teknik non-tes dalam BK.',
            'Saya memahami fungsi AKPD, AUM, dan sosiometri dalam memetakan kebutuhan konseli.',
            'Saya mengerti mengapa penyusunan program BK harus berbasis hasil asesmen, bukan asumsi.'
        ],
        service: 'Konseling Akademik',
        note: 'Saya ingin berdiskusi mengenai instrumen asesmen non-tes (AUM/AKPD/Sosiometri) dalam BK.'
    }
];

// State & LocalStorage Keys
const BOOKMARK_KEY = 'bookmarkMateriBK';
const CHECKLIST_KEY = 'checklistMateriBK';

let activeFilter = 'semua';
let searchQuery = '';
let activeModalId = null;

function loadStorageJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

let bookmarkedIds = loadStorageJSON(BOOKMARK_KEY, []);
if (!Array.isArray(bookmarkedIds)) bookmarkedIds = [];

let checklistState = loadStorageJSON(CHECKLIST_KEY, {});
if (typeof checklistState !== 'object' || checklistState === null) checklistState = {};

function saveBookmarks() {
    try {
        localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarkedIds));
    } catch {
        // Abaikan jika storage tidak tersedia
    }
}

function saveChecklist() {
    try {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklistState));
    } catch {
        // Abaikan jika storage tidak tersedia
    }
}

function isBookmarked(id) {
    return bookmarkedIds.includes(id);
}

function toggleBookmark(id) {
    if (isBookmarked(id)) {
        bookmarkedIds = bookmarkedIds.filter((item) => item !== id);
    } else {
        bookmarkedIds.push(id);
    }
    saveBookmarks();
    updateBookmarkCounters();
    renderMateriGrid();
    if (activeModalId === id) {
        updateModalBookmarkUI(id);
    }
}

function getChecklistProgress(materi) {
    const saved = Array.isArray(checklistState[materi.id]) ? checklistState[materi.id] : [];
    const checkedCount = materi.checklist.filter((_, idx) => saved.includes(idx)).length;
    return { checkedCount, total: materi.checklist.length };
}

// Referensi Elemen DOM
const siteHeader = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const drawerLinks = document.querySelectorAll('.drawer-link');
const backToTopBtn = document.getElementById('back-to-top');

const searchInput = document.getElementById('search-materi');
const resetFilterBtn = document.getElementById('reset-filter-btn');
const filterTabs = document.querySelectorAll('.filter-tab');
const materiGrid = document.getElementById('materi-grid');
const materiEmpty = document.getElementById('materi-empty');
const materiEmptyDesc = document.getElementById('materi-empty-desc');
const emptyResetBtn = document.getElementById('empty-reset-btn');
const materiCounter = document.getElementById('materi-counter');
const statBookmarked = document.getElementById('stat-bookmarked');
const bookmarkTabCount = document.getElementById('bookmark-tab-count');

// Elemen Modal
const modal = document.getElementById('materi-modal');
const modalCode = document.getElementById('modal-code');
const modalCategory = document.getElementById('modal-category');
const modalReadtime = document.getElementById('modal-readtime');
const modalTitle = document.getElementById('modal-title');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
const modalBookmarkBtn = document.getElementById('modal-bookmark-btn');
const modalConsultLink = document.getElementById('modal-consult-link');

// 1. Mobile Navigation Drawer
function closeDrawer() {
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('is-open');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

document.addEventListener('click', (e) => {
    if (mobileDrawer.classList.contains('is-open') && !siteHeader.contains(e.target)) {
        closeDrawer();
    }
});

// 2. Filter & Pencarian
function updateBookmarkCounters() {
    const count = bookmarkedIds.length;
    statBookmarked.textContent = String(count);
    bookmarkTabCount.textContent = String(count);
}

function getFilteredMateri() {
    const q = searchQuery.trim().toLowerCase();

    return MATERI_BK.filter((item) => {
        if (activeFilter === 'bookmark' && !isBookmarked(item.id)) {
            return false;
        }
        if (activeFilter !== 'semua' && activeFilter !== 'bookmark' && item.category !== activeFilter) {
            return false;
        }
        if (!q) return true;

        const searchable = [
            item.code,
            item.title,
            item.summary,
            item.categoryLabel,
            item.pengertian,
            item.referensi,
            ...(item.tags || []),
            ...item.poinInti.map((p) => `${p.judul} ${p.isi}`)
        ].join(' ').toLowerCase();

        return searchable.includes(q);
    });
}

function renderMateriGrid() {
    const list = getFilteredMateri();
    materiCounter.textContent = `Menampilkan ${list.length} dari ${MATERI_BK.length} modul`;

    if (searchQuery.trim() || activeFilter !== 'semua') {
        resetFilterBtn.classList.remove('hidden');
    } else {
        resetFilterBtn.classList.add('hidden');
    }

    if (list.length === 0) {
        materiGrid.innerHTML = '';
        materiGrid.classList.add('hidden');
        materiEmpty.classList.remove('hidden');
        if (activeFilter === 'bookmark' && !searchQuery.trim()) {
            materiEmptyDesc.textContent = 'Belum ada modul yang kamu simpan. Klik tombol "Simpan" pada kartu materi agar mudah ditemukan kembali.';
        } else {
            materiEmptyDesc.textContent = 'Tidak ada modul yang cocok dengan pencarian atau filter saat ini. Coba kata kunci lain atau tampilkan semua materi.';
        }
        return;
    }

    materiEmpty.classList.add('hidden');
    materiGrid.classList.remove('hidden');

    materiGrid.innerHTML = list.map((item) => {
        const saved = isBookmarked(item.id);
        const progress = getChecklistProgress(item);
        const progressLabel = progress.checkedCount > 0
            ? `${progress.checkedCount}/${progress.total} paham`
            : `${progress.total} poin cek`;

        return `
            <article class="bg-white border border-line rounded-3xl p-6 flex flex-col justify-between gap-5 transition-all hover:-translate-y-1 hover:shadow-soft">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="px-3 py-1 rounded-full ${escapeHTML(item.badgeClass)} text-xs font-bold">${escapeHTML(item.categoryLabel)}</span>
                        <button type="button" data-bookmark="${escapeHTML(item.id)}" aria-pressed="${saved}" class="bookmark-card-btn px-3 py-1 rounded-full border ${saved ? 'bg-forest-800 text-white border-forest-800' : 'bg-canvas text-ink-700 border-line-strong hover:border-forest-800'} text-xs font-semibold cursor-pointer transition-colors">
                            ${saved ? 'Tersimpan' : 'Simpan'}
                        </button>
                    </div>

                    <span class="block text-xs font-bold uppercase tracking-wider text-ink-500 mb-1.5">${escapeHTML(item.code)} &bull; ${escapeHTML(item.readTime)}</span>
                    <h3 class="font-serif text-xl font-bold text-ink-900 leading-snug mb-2.5">
                        ${escapeHTML(item.title)}
                    </h3>
                    <p class="text-sm text-ink-700 leading-relaxed">
                        ${escapeHTML(item.summary)}
                    </p>
                </div>

                <div class="pt-4 border-t border-line flex items-center justify-between gap-3">
                    <span class="text-xs font-semibold ${progress.checkedCount === progress.total ? 'text-forest-800' : 'text-ink-500'}">
                        ${escapeHTML(progressLabel)}
                    </span>
                    <button type="button" data-open-materi="${escapeHTML(item.id)}" class="open-materi-btn font-bold text-sm text-forest-800 hover:text-terracotta transition-colors cursor-pointer bg-transparent border-0">
                        Baca Modul &rarr;
                    </button>
                </div>
            </article>
        `;
    }).join('');
}

function setActiveTabUI(filterKey) {
    activeFilter = filterKey;
    filterTabs.forEach((tab) => {
        const isCurrent = tab.getAttribute('data-filter') === filterKey;
        tab.setAttribute('aria-selected', String(isCurrent));
        if (isCurrent) {
            tab.classList.remove('bg-canvas', 'text-ink-700', 'border-line-strong');
            tab.classList.add('bg-forest-800', 'text-white', 'border-forest-800');
        } else {
            tab.classList.remove('bg-forest-800', 'text-white', 'border-forest-800');
            tab.classList.add('bg-canvas', 'text-ink-700', 'border-line-strong');
        }
    });
    renderMateriGrid();
}

filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        setActiveTabUI(tab.getAttribute('data-filter'));
    });
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMateriGrid();
});

function resetFilters() {
    searchQuery = '';
    searchInput.value = '';
    setActiveTabUI('semua');
}

resetFilterBtn.addEventListener('click', resetFilters);
emptyResetBtn.addEventListener('click', resetFilters);

// Delegasi klik pada kartu materi
materiGrid.addEventListener('click', (e) => {
    const bookmarkBtn = e.target.closest('.bookmark-card-btn');
    if (bookmarkBtn) {
        toggleBookmark(bookmarkBtn.getAttribute('data-bookmark'));
        return;
    }
    const openBtn = e.target.closest('.open-materi-btn');
    if (openBtn) {
        openMateriModal(openBtn.getAttribute('data-open-materi'));
    }
});

// 3. Modal Pembaca Modul + Mini Checklist Pemahaman
function updateModalBookmarkUI(id) {
    const saved = isBookmarked(id);
    modalBookmarkBtn.textContent = saved ? 'Tersimpan' : 'Simpan';
    modalBookmarkBtn.setAttribute('aria-pressed', String(saved));
    if (saved) {
        modalBookmarkBtn.classList.remove('bg-white', 'text-ink-700', 'border-line-strong');
        modalBookmarkBtn.classList.add('bg-forest-800', 'text-white', 'border-forest-800');
    } else {
        modalBookmarkBtn.classList.remove('bg-forest-800', 'text-white', 'border-forest-800');
        modalBookmarkBtn.classList.add('bg-white', 'text-ink-700', 'border-line-strong');
    }
}

function buildConsultUrl(materi) {
    const params = new URLSearchParams();
    if (materi.service) params.set('service', materi.service);
    if (materi.note) params.set('note', materi.note);
    return `index.html?${params.toString()}#reservasi`;
}

function openMateriModal(id) {
    const materi = MATERI_BK.find((m) => m.id === id);
    if (!materi) return;

    activeModalId = id;
    modalCode.textContent = materi.code;
    modalCategory.className = `px-3 py-1 rounded-full text-xs font-bold ${materi.badgeClass}`;
    modalCategory.textContent = materi.categoryLabel;
    modalReadtime.textContent = materi.readTime;
    modalTitle.textContent = materi.title;
    modalConsultLink.href = buildConsultUrl(materi);
    updateModalBookmarkUI(id);

    const savedChecks = Array.isArray(checklistState[id]) ? checklistState[id] : [];

    const poinHTML = materi.poinInti.map((p) => `
        <li class="bg-white border border-line rounded-2xl p-4">
            <strong class="block text-sm font-bold text-forest-900 mb-1">${escapeHTML(p.judul)}</strong>
            <p class="text-sm text-ink-700 leading-relaxed">${escapeHTML(p.isi)}</p>
        </li>
    `).join('');

    const checklistHTML = materi.checklist.map((text, idx) => {
        const checked = savedChecks.includes(idx);
        return `
            <label class="flex items-start gap-3 p-3 rounded-xl bg-white border border-line cursor-pointer hover:border-forest-700 transition-colors">
                <input type="checkbox" data-check-idx="${idx}" ${checked ? 'checked' : ''} class="materi-check mt-1 w-4 h-4 accent-forest-800 shrink-0 cursor-pointer">
                <span class="text-xs sm:text-sm ${checked ? 'line-through text-ink-500' : 'text-ink-700'} leading-relaxed">${escapeHTML(text)}</span>
            </label>
        `;
    }).join('');

    modalContent.innerHTML = `
        <div class="bg-linen border border-line rounded-2xl p-4">
            <span class="block text-xs font-bold uppercase tracking-wider text-terracotta mb-1">Pengertian &amp; Konteks</span>
            <p class="text-sm text-ink-900 leading-relaxed">${escapeHTML(materi.pengertian)}</p>
        </div>

        <div>
            <h4 class="font-serif text-lg font-bold text-ink-900 mb-3">Poin Inti Materi</h4>
            <ul class="space-y-2.5">${poinHTML}</ul>
        </div>

        <div class="bg-sage-soft border border-forest-700/30 rounded-2xl p-4">
            <span class="block text-xs font-bold uppercase tracking-wider text-forest-800 mb-1">Contoh Penerapan di Lapangan</span>
            <p class="text-sm text-ink-900 leading-relaxed">${escapeHTML(materi.contohPenerapan)}</p>
        </div>

        <div>
            <h4 class="font-serif text-lg font-bold text-ink-900 mb-1.5">Cek Pemahaman Mandiri</h4>
            <p class="text-xs text-ink-500 mb-3">Centang poin yang sudah kamu kuasai (otomatis tersimpan di perangkat ini).</p>
            <div class="space-y-2">${checklistHTML}</div>
        </div>

        <div class="pt-3 border-t border-line">
            <span class="block text-xs font-bold uppercase tracking-wider text-ink-500 mb-1">Referensi Kajian</span>
            <p class="text-xs text-ink-700 leading-relaxed">${escapeHTML(materi.referensi)}</p>
        </div>
    `;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
}

function closeMateriModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
    activeModalId = null;
}

modalContent.addEventListener('change', (e) => {
    const checkbox = e.target.closest('.materi-check');
    if (!checkbox || !activeModalId) return;

    const idx = Number(checkbox.getAttribute('data-check-idx'));
    const current = Array.isArray(checklistState[activeModalId]) ? [...checklistState[activeModalId]] : [];
    const labelSpan = checkbox.nextElementSibling;

    if (checkbox.checked) {
        if (!current.includes(idx)) current.push(idx);
        if (labelSpan) {
            labelSpan.classList.add('line-through', 'text-ink-500');
            labelSpan.classList.remove('text-ink-700');
        }
    } else {
        const filtered = current.filter((item) => item !== idx);
        current.length = 0;
        current.push(...filtered);
        if (labelSpan) {
            labelSpan.classList.remove('line-through', 'text-ink-500');
            labelSpan.classList.add('text-ink-700');
        }
    }

    checklistState[activeModalId] = current;
    saveChecklist();
    renderMateriGrid();
});

modalBookmarkBtn.addEventListener('click', () => {
    if (activeModalId) {
        toggleBookmark(activeModalId);
    }
});

modalClose.addEventListener('click', closeMateriModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeMateriModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal.classList.contains('is-open')) closeMateriModal();
        if (mobileDrawer.classList.contains('is-open')) closeDrawer();
    }
});

// 4. Tombol Kembali ke Atas
function handleScroll() {
    if (window.scrollY > 360) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.add('opacity-100');
    } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.remove('opacity-100');
    }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Inisialisasi Awal
updateBookmarkCounters();
renderMateriGrid();

// Deep-link dari Panel Pencarian Global (?modul=<id>)
(function openModuleFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const modulId = params.get('modul');
    if (!modulId) return;
    const exists = MATERI_BK.some((m) => m.id === modulId);
    if (exists) {
        openMateriModal(modulId);
    }
})();
