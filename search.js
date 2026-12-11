/* =========================================================
   SEARCH.JS — PANEL PENCARIAN GLOBAL LINTAS HALAMAN (RUANG BK)
   ========================================================= */

(function initGlobalSearch() {
    function esc(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    const SEARCH_INDEX = [
        // --- BERANDA: LAYANAN & FITUR ---
        {
            title: 'Cek Kondisi Perasaan & Latihan Napas 4-4-4',
            category: 'Beranda',
            badgeClass: 'bg-sage-soft text-forest-800',
            desc: 'Check-in singkat kondisi emosional dan latihan napas 4-4-4 untuk meredakan tegang.',
            url: 'index.html#cek-perasaan',
            keywords: 'mood perasaan lelah cemas overthinking bingung napas 4-4-4 relaksasi tenang'
        },
        {
            title: 'Konseling Individu',
            category: 'Layanan BK',
            badgeClass: 'bg-sage-soft text-forest-800',
            desc: 'Sesi tatap muka atau online 1-on-1 bersama konselor untuk persoalan pribadi, emosi, dan tekanan batin.',
            url: 'index.html#layanan',
            keywords: 'individu privat 1 on 1 pribadi emosi keluarga stres curhat rahasia'
        },
        {
            title: 'Konseling Akademik',
            category: 'Layanan BK',
            badgeClass: 'bg-warm-soft text-terracotta-dark',
            desc: 'Strategi belajar efektif, mengatasi prokrastinasi tugas/skripsi, manajemen waktu, dan kecemasan ujian.',
            url: 'index.html#layanan',
            keywords: 'akademik kuliah belajar skripsi prokrastinasi tugas ujian uts uas manajemen waktu'
        },
        {
            title: 'Bimbingan Karir',
            category: 'Layanan BK',
            badgeClass: 'bg-gold-soft text-gold-dark',
            desc: 'Pemetaan minat, bakat, kesiapan dunia kerja, magang, serta perencanaan studi lanjutan.',
            url: 'index.html#layanan',
            keywords: 'karir minat bakat kerja magang lulus masa depan jurusan cv'
        },
        {
            title: 'Konseling Kelompok',
            category: 'Layanan BK',
            badgeClass: 'bg-sage-soft text-forest-800',
            desc: 'Diskusi terarah bersama sesama mahasiswa untuk melatih percaya diri dan komunikasi asertif.',
            url: 'index.html#layanan',
            keywords: 'kelompok sebaya relasi sosial komunikasi asertif percaya diri teman'
        },
        {
            title: 'Alur Konseling: 3 Langkah Mudah',
            category: 'Beranda',
            badgeClass: 'bg-linen text-ink-700',
            desc: 'Isi formulir reservasi, konfirmasi via WhatsApp, dan jalani sesi dengan tenang.',
            url: 'index.html#alur',
            keywords: 'cara kerja alur langkah daftar prosedur konseling'
        },
        {
            title: 'Jadwal Pelayanan & Formulir Reservasi Janji Temu',
            category: 'Reservasi',
            badgeClass: 'bg-warm-soft text-terracotta-dark',
            desc: 'Jam buka Senin–Jumat, catatan darurat SEJIWA 119 ext. 8, dan formulir janji temu WhatsApp.',
            url: 'index.html#reservasi',
            keywords: 'jadwal jam buka reservasi booking janji temu whatsapp wa formulir daftar darurat 119'
        },
        {
            title: 'Ruang Baca: Stres Ujian, Pomodoro, & Minat Bakat',
            category: 'Ruang Baca',
            badgeClass: 'bg-gold-soft text-gold-dark',
            desc: 'Artikel panduan mandiri menghadapi stres ujian, teknik belajar Pomodoro, dan pemetaan karir.',
            url: 'index.html#edukasi',
            keywords: 'artikel bacaan stres ujian pomodoro fokus belajar minat bakat'
        },
        {
            title: 'Pertanyaan Umum (FAQ) Layanan BK',
            category: 'FAQ',
            badgeClass: 'bg-linen text-ink-700',
            desc: 'Informasi kerahasiaan sesi, syarat datang ke BK, dan biaya layanan (gratis untuk mahasiswa Unindra).',
            url: 'index.html#faq',
            keywords: 'faq tanya jawab gratis biaya rahasia kode etik syarat konseling'
        },

        // --- 8 MODUL KEILMUAN PRODI BK ---
        {
            title: 'Modul 01: Hakikat, Tujuan, dan 5 Fungsi Bimbingan & Konseling',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-sage-soft text-forest-800',
            desc: 'Perbedaan bimbingan & konseling, Permendikbud 111/2014, serta 5 fungsi utama BK.',
            url: 'materi.html?modul=konsep-dasar',
            keywords: 'modul 01 konsep dasar hakikat tujuan fungsi pemahaman pencegahan pengentasan pengembangan advokasi prayitno permendikbud 111'
        },
        {
            title: 'Modul 02: 12 Asas Bimbingan & Konseling',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-sage-soft text-forest-800',
            desc: 'Asas kerahasiaan, kesukarelaan, keterbukaan, kemandirian, hingga alih tangan kasus & tut wuri handayani.',
            url: 'materi.html?modul=asas-bk',
            keywords: 'modul 02 12 asas kerahasiaan kesukarelaan keterbukaan kegiatan kemandirian kekinian kedinamisan keterpaduan kenormatifan keahlian alih tangan kasus tut wuri handayani'
        },
        {
            title: 'Modul 03: Empat Bidang Layanan BK (Pribadi, Sosial, Belajar, Karir)',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-warm-soft text-terracotta-dark',
            desc: 'Ruang lingkup permasalahan dan contoh program pada 4 bidang layanan BK.',
            url: 'materi.html?modul=empat-bidang',
            keywords: 'modul 03 4 bidang pribadi sosial belajar akademik karir pop bk'
        },
        {
            title: 'Modul 04: Jenis Layanan BK & Struktur BK Komprehensif',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-warm-soft text-terracotta-dark',
            desc: 'Pola 17 Plus dan 4 komponen BK Komprehensif (Layanan Dasar, Responsif, Perencanaan Individual, Dukungan Sistem).',
            url: 'materi.html?modul=jenis-layanan',
            keywords: 'modul 04 jenis layanan pola 17 plus komprehensif dasar responsif perencanaan individual dukungan sistem mediasi konsultasi advokasi'
        },
        {
            title: 'Modul 05: Keterampilan Dasar Konseling (Microskills)',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-gold-soft text-gold-dark',
            desc: 'Attending, open questioning, paraphrasing, reflection of feeling, dan summarizing.',
            url: 'materi.html?modul=microskills',
            keywords: 'modul 05 teknik microskills attending empati paraphrasing reflection of feeling questioning summarizing ivey'
        },
        {
            title: 'Modul 06: 3 Pendekatan Utama (Person-Centered, CBT, Behavioral)',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-gold-soft text-gold-dark',
            desc: 'Perbandingan teori konseling Carl Rogers, Aaron Beck/Albert Ellis, dan Skinner/Bandura.',
            url: 'materi.html?modul=pendekatan-konseling',
            keywords: 'modul 06 pendekatan teori konseling person centered carl rogers cbt kognitif behavioral skinner corey'
        },
        {
            title: 'Modul 07: Kode Etik Profesi Konselor (ABKIN) & Batas Kerahasiaan',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-plum-soft text-plum',
            desc: 'Informed consent, pengecualian kerahasiaan saat krisis, dual relationship, dan batas kompetensi.',
            url: 'materi.html?modul=kode-etik',
            keywords: 'modul 07 kode etik abkin profesi konselor informed consent batas kerahasiaan dual relationship referral'
        },
        {
            title: 'Modul 08: Asesmen Kebutuhan Konseli (Instrumen Tes & Non-Tes)',
            category: 'Materi Prodi BK',
            badgeClass: 'bg-plum-soft text-plum',
            desc: 'Observasi, wawancara, AKPD, AUM, sosiometri, dan tes psikologis sebagai dasar program BK.',
            url: 'materi.html?modul=asesmen-bk',
            keywords: 'modul 08 asesmen tes non tes observasi wawancara akpd aum sosiometri rpl instrumen'
        },

        // --- GLOSARIUM BK ---
        {
            title: 'Glosarium Istilah BK (Rapport, Referral, RPL, AUM, ITP)',
            category: 'Glosarium',
            badgeClass: 'bg-linen text-ink-700',
            desc: 'Definisi cepat istilah penting perkuliahan dan praktik lapangan Bimbingan & Konseling.',
            url: 'materi.html#glosarium',
            keywords: 'glosarium kamus istilah rapport alih tangan kasus referral rpl aum itp unconditional positive regard asesmen non tes'
        },

        // --- TENTANG KAMI ---
        {
            title: 'Tentang Kami — Profil Tim Cerita BK',
            category: 'Tentang Kami',
            badgeClass: 'bg-sage-soft text-forest-800',
            desc: 'Kenali 3 anggota tim pengelola Cerita BK: Shakila Putri Arwanti, Aulia Syarifah, dan Andi Rasni Matapasa.',
            url: 'tentang-kami.html#tim-kami',
            keywords: 'tentang kami tim profil anggota shakila putri arwanti aulia syarifah andi rasni matapasa unindra visi misi'
        }
    ];

    const QUICK_SUGGESTIONS = [
        '12 Asas BK',
        'Jadwal Reservasi',
        'Microskills',
        'Kode Etik ABKIN',
        'Latihan Napas',
        'Tentang Kami'
    ];

    // 1. Suntikkan Modal Panel Pencarian ke <body>
    const overlay = document.createElement('div');
    overlay.id = 'global-search-modal';
    overlay.className = 'search-modal fixed inset-0 z-50 bg-forest-900/55 backdrop-blur-sm flex items-start justify-center p-5 pt-14';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-label', 'Panel Pencarian Website');

    overlay.innerHTML = `
        <div class="search-dialog bg-canvas border border-line rounded-3xl max-w-2xl w-full shadow-soft overflow-hidden">
            <div class="p-4 sm:p-5 bg-white border-b border-line flex items-center gap-3">
                <svg class="w-5 h-5 text-forest-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                </svg>
                <label for="global-search-input" class="hidden">Cari di seluruh website Ruang BK</label>
                <input type="search" id="global-search-input" autocomplete="off" placeholder="Cari layanan, modul BK, glosarium, jadwal, atau tim..." class="w-full bg-transparent text-sm sm:text-base text-ink-900 outline-none">
                <button type="button" id="global-search-close" class="px-3 py-1.5 rounded-lg border border-line-strong bg-canvas hover:bg-linen text-xs font-semibold text-ink-700 cursor-pointer shrink-0 transition-colors" aria-label="Tutup pencarian">
                    Esc
                </button>
            </div>

            <div id="global-search-suggestions" class="px-4 sm:px-5 py-3 bg-linen border-b border-line flex flex-wrap items-center gap-2">
                <span class="text-xs font-semibold text-ink-500">Populer:</span>
                ${QUICK_SUGGESTIONS.map((term) => `
                    <button type="button" data-quick-term="${esc(term)}" class="quick-search-chip px-3 py-1 rounded-full bg-white border border-line-strong hover:border-forest-800 hover:bg-sage-soft text-xs font-semibold text-ink-700 cursor-pointer transition-colors">
                        ${esc(term)}
                    </button>
                `).join('')}
            </div>

            <div id="global-search-results" class="max-h-70vh overflow-y-auto p-3 sm:p-4 space-y-2" role="listbox" aria-label="Hasil pencarian">
            </div>

            <div class="px-4 sm:px-5 py-3 bg-white border-t border-line flex items-center justify-between gap-3 text-xs text-ink-500">
                <span id="global-search-status">Ketik kata kunci untuk mencari di seluruh halaman</span>
                <span class="hidden sm:inline-block">Navigasi: &uarr;&darr; &bull; Enter buka &bull; Esc tutup</span>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const searchInput = document.getElementById('global-search-input');
    const searchClose = document.getElementById('global-search-close');
    const searchResults = document.getElementById('global-search-results');
    const searchStatus = document.getElementById('global-search-status');
    const suggestionsBar = document.getElementById('global-search-suggestions');

    let currentMatches = [];
    let selectedIndex = -1;

    function getCurrentFileName() {
        const path = window.location.pathname;
        const last = path.substring(path.lastIndexOf('/') + 1);
        return last || 'index.html';
    }

    function filterIndex(query) {
        const q = query.trim().toLowerCase();
        if (!q) return SEARCH_INDEX.slice(0, 6);

        const words = q.split(/\s+/).filter(Boolean);
        return SEARCH_INDEX.filter((item) => {
            const haystack = `${item.title} ${item.category} ${item.desc} ${item.keywords}`.toLowerCase();
            return words.every((w) => haystack.includes(w));
        });
    }

    function renderResults(query) {
        currentMatches = filterIndex(query);
        selectedIndex = currentMatches.length > 0 ? 0 : -1;

        const isEmptyQuery = !query.trim();
        if (isEmptyQuery) {
            suggestionsBar.classList.remove('hidden');
            searchStatus.textContent = `Menampilkan pintasan utama (${SEARCH_INDEX.length} konten terindeks)`;
        } else {
            suggestionsBar.classList.add('hidden');
            searchStatus.textContent = currentMatches.length > 0
                ? `Ditemukan ${currentMatches.length} hasil untuk "${query.trim()}"`
                : `Tidak ada hasil untuk "${query.trim()}"`;
        }

        if (currentMatches.length === 0) {
            searchResults.innerHTML = `
                <div class="p-6 text-center bg-white border border-line rounded-2xl">
                    <strong class="block font-serif text-base font-bold text-ink-900 mb-1">Hasil tidak ditemukan</strong>
                    <p class="text-xs text-ink-500">Coba kata kunci lain seperti "asas", "konseling", "jadwal", "ABKIN", atau "glosarium".</p>
                </div>
            `;
            return;
        }

        searchResults.innerHTML = currentMatches.map((item, idx) => `
            <a href="${esc(item.url)}" data-result-idx="${idx}" role="option" aria-selected="${idx === selectedIndex}" class="search-result-item block p-3.5 rounded-2xl border transition-colors ${idx === selectedIndex ? 'bg-sage-soft border-forest-800' : 'bg-white border-line hover:bg-linen hover:border-forest-700'}">
                <div class="flex items-center justify-between gap-2 mb-1">
                    <strong class="text-sm font-bold text-ink-900">${esc(item.title)}</strong>
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 ${esc(item.badgeClass)}">${esc(item.category)}</span>
                </div>
                <p class="text-xs text-ink-700 leading-relaxed">${esc(item.desc)}</p>
            </a>
        `).join('');
    }

    function updateSelectionUI() {
        const items = searchResults.querySelectorAll('.search-result-item');
        items.forEach((el, idx) => {
            const active = idx === selectedIndex;
            el.setAttribute('aria-selected', String(active));
            if (active) {
                el.classList.add('bg-sage-soft', 'border-forest-800');
                el.classList.remove('bg-white', 'border-line');
                el.scrollIntoView({ block: 'nearest' });
            } else {
                el.classList.remove('bg-sage-soft', 'border-forest-800');
                el.classList.add('bg-white', 'border-line');
            }
        });
    }

    function openSearch() {
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');
        renderResults(searchInput.value);
        setTimeout(() => searchInput.focus(), 60);
    }

    function closeSearch() {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
    }

    // Hubungkan semua tombol pemicu pencarian di halaman
    document.querySelectorAll('[data-open-search]').forEach((btn) => {
        btn.addEventListener('click', openSearch);
    });

    searchClose.addEventListener('click', closeSearch);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeSearch();
    });

    searchInput.addEventListener('input', () => {
        renderResults(searchInput.value);
    });

    suggestionsBar.addEventListener('click', (e) => {
        const chip = e.target.closest('.quick-search-chip');
        if (!chip) return;
        searchInput.value = chip.getAttribute('data-quick-term') || '';
        renderResults(searchInput.value);
        searchInput.focus();
    });

    // Jika link mengarah ke anchor pada halaman yang sama, tutup modal agar smooth scroll terlihat
    searchResults.addEventListener('click', (e) => {
        const link = e.target.closest('.search-result-item');
        if (!link) return;
        const href = link.getAttribute('href') || '';
        const currentFile = getCurrentFileName();
        if (href.startsWith(`${currentFile}#`)) {
            closeSearch();
        }
    });

    // Navigasi keyboard global & dalam panel
    document.addEventListener('keydown', (e) => {
        const isOpen = overlay.classList.contains('is-open');

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (isOpen) {
                closeSearch();
            } else {
                openSearch();
            }
            return;
        }

        if (!isOpen) return;

        if (e.key === 'Escape') {
            closeSearch();
            return;
        }

        if (e.key === 'ArrowDown' && currentMatches.length > 0) {
            e.preventDefault();
            selectedIndex = (selectedIndex + 1) % currentMatches.length;
            updateSelectionUI();
        } else if (e.key === 'ArrowUp' && currentMatches.length > 0) {
            e.preventDefault();
            selectedIndex = (selectedIndex - 1 + currentMatches.length) % currentMatches.length;
            updateSelectionUI();
        } else if (e.key === 'Enter' && selectedIndex >= 0 && currentMatches[selectedIndex]) {
            e.preventDefault();
            const target = searchResults.querySelector(`[data-result-idx="${selectedIndex}"]`);
            if (target) target.click();
        }
    });
})();
