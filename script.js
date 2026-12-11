/* =========================================================
   SCRIPT.JS — LOGIKA INTERAKTIF RUANG BK (TAILWIND LOKAL)
   ========================================================= */

// GANTI dengan nomor WhatsApp Konselor BK (format 62 tanpa + atau 0 di depan)
const NOMOR_WA_BK = '628561035910';

// TEMPEL URL Web App Google Apps Script di sini (berakhiran /exec)
// Panduan cara membuat URL ada di file google-apps-script.gs
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzEL8VJUBd6Zyj4Ms-A07Sqg4Ami7BlgArZGHfreTu7mfi-nCPBjaCR-UKI8_BddoB9pg/exec';

// Helper Keamanan: Escape HTML untuk mencegah XSS pada output dinamis
function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 1. Mobile Navigation Drawer
const siteHeader = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const drawerLinks = document.querySelectorAll('.drawer-link');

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

// 2. Indikator Jam Layanan Realtime di Hero
(function updateLiveStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = Minggu, 6 = Sabtu
    const minutes = now.getHours() * 60 + now.getMinutes();
    const statusDot = document.getElementById('live-status-dot');
    const statusText = document.getElementById('live-status-text');

    const isMonThuOpen = day >= 1 && day <= 4 && minutes >= 450 && minutes <= 900; // 07:30 - 15:00
    const isFriOpen = day === 5 && minutes >= 450 && minutes <= 690; // 07:30 - 11:30

    if (isMonThuOpen || isFriOpen) {
        statusDot.classList.remove('bg-sand-gold');
        statusDot.classList.add('bg-emerald-600');
        statusText.textContent = 'Ruang BK Sedang Buka • Kerahasiaan Terjaga';
    } else {
        statusDot.classList.remove('bg-emerald-600');
        statusDot.classList.add('bg-sand-gold');
        statusText.textContent = 'Reservasi Online 24 Jam • Kerahasiaan Terjaga';
    }
})();

// 3. Helper: Isi Form Otomatis & Scroll ke Reservasi
const layananSelect = document.getElementById('layanan-select');
const metodeSelect = document.getElementById('metode-sesi');
const jamSelect = document.getElementById('jam-sesi');
const catatanField = document.getElementById('catatan');

function prefillBooking(serviceName, noteText) {
    if (serviceName) {
        layananSelect.value = serviceName;
    }
    if (noteText && !catatanField.value.trim()) {
        catatanField.value = noteText;
    }
    document.getElementById('reservasi').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('nama').focus(), 450);
}

document.querySelectorAll('[data-service]').forEach((el) => {
    el.addEventListener('click', () => {
        prefillBooking(el.getAttribute('data-service'), el.getAttribute('data-note') || '');
    });
});

// 3b. Prefill Otomatis dari Query Parameter (mis. dari halaman materi.html)
(function applyBookingFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const noteParam = params.get('note');
    if (!serviceParam && !noteParam) return;

    if (serviceParam) {
        const hasOption = Array.from(layananSelect.options).some((opt) => opt.value === serviceParam);
        if (hasOption) layananSelect.value = serviceParam;
    }
    if (noteParam) {
        catatanField.value = noteParam;
    }
})();

// 4. Fitur Interaktif Check-in Perasaan
const moodConfig = {
    lelah: {
        title: 'Tidak apa-apa merasa lelah. Kita urai pelan-pelan.',
        desc: 'Rekomendasi: Konseling Akademik untuk menata ulang prioritas kuliah tanpa bikin kamu makin tertekan.',
        service: 'Konseling Akademik',
        note: 'Akhir-akhir ini saya merasa kewalahan dengan tugas kuliah dan butuh bantuan mengatur ritme belajar.'
    },
    cemas: {
        title: 'Tarik napas dulu. Kamu tidak harus memikul semuanya sendirian.',
        desc: 'Rekomendasi: Konseling Individu bersama konselor dalam ruang privat yang aman dan tenang.',
        service: 'Konseling Individu',
        note: 'Saya sering merasa cemas / overthinking dan ingin berdiskusi secara privat.'
    },
    bingung: {
        title: 'Wajar banget kalau masih ragu soal langkah selanjutnya.',
        desc: 'Rekomendasi: Bimbingan Karir untuk memetakan minat, bakat, dan opsi masa depan yang realistis.',
        service: 'Bimbingan Karir',
        note: 'Saya ingin berkonsultasi mengenai minat, bakat, dan arah karir saya setelah lulus.'
    },
    cerita: {
        title: 'Kami siap mendengarkan tanpa menghakimi.',
        desc: 'Rekomendasi: Konseling Individu atau Kelompok agar kamu punya ruang aman untuk berbagi cerita.',
        service: 'Konseling Individu',
        note: 'Saya sedang butuh teman cerita dan ruang aman untuk berbagi.'
    }
};

const moodButtons = document.querySelectorAll('.mood-btn');
const moodResult = document.getElementById('mood-result');
const moodResultTitle = document.getElementById('mood-result-title');
const moodResultDesc = document.getElementById('mood-result-desc');
const moodApplyBtn = document.getElementById('mood-apply-btn');
let selectedMoodData = null;

moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        moodButtons.forEach((b) => {
            b.classList.remove('bg-sage-soft', 'border-forest-800', 'shadow-card');
            b.classList.add('bg-white', 'border-line');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.remove('bg-white', 'border-line');
        btn.classList.add('bg-sage-soft', 'border-forest-800', 'shadow-card');
        btn.setAttribute('aria-pressed', 'true');

        const key = btn.getAttribute('data-mood');
        selectedMoodData = moodConfig[key];
        if (!selectedMoodData) return;

        moodResultTitle.textContent = selectedMoodData.title;
        moodResultDesc.textContent = selectedMoodData.desc;
        moodResult.classList.remove('hidden');
    });
});

moodApplyBtn.addEventListener('click', () => {
    if (!selectedMoodData) return;
    catatanField.value = selectedMoodData.note;
    prefillBooking(selectedMoodData.service, selectedMoodData.note);
});

// 5. Widget Interaktif: Latihan Napas 4-4-4
const breathingToggle = document.getElementById('breathing-toggle');
const breathingOrb = document.getElementById('breathing-orb');
const breathingPhase = document.getElementById('breathing-phase');
const breathingHint = document.getElementById('breathing-hint');

const breathingSteps = [
    { label: 'Tarik napas perlahan...', orbClass: 'scale-125', color: 'bg-forest-700' },
    { label: 'Tahan napas sebentar...', orbClass: 'scale-125', color: 'bg-sand-gold' },
    { label: 'Embuskan perlahan...', orbClass: 'scale-100', color: 'bg-forest-800' }
];

let breathingTimer = null;
let breathingStepIdx = 0;
let breathingSeconds = 4;
let breathingCycles = 0;

function resetBreathingUI() {
    clearInterval(breathingTimer);
    breathingTimer = null;
    breathingStepIdx = 0;
    breathingSeconds = 4;
    breathingCycles = 0;
    breathingOrb.classList.remove('scale-125', 'bg-forest-700', 'bg-sand-gold');
    breathingOrb.classList.add('scale-100', 'bg-forest-800');
    breathingPhase.textContent = 'Jeda Tenang: Latihan Napas 4-4-4';
    breathingHint.textContent = 'Tarik 4 detik, tahan 4 detik, embuskan 4 detik untuk meredakan tegang sejenak.';
    breathingToggle.textContent = 'Mulai Latihan Napas';
}

function renderBreathingTick() {
    const step = breathingSteps[breathingStepIdx];
    breathingOrb.classList.remove('scale-125', 'scale-100', 'bg-forest-700', 'bg-sand-gold', 'bg-forest-800');
    breathingOrb.classList.add(step.orbClass, step.color);
    breathingPhase.textContent = `${step.label} (${breathingSeconds} dtk)`;
    breathingHint.textContent = breathingCycles > 0
        ? `Siklus selesai: ${breathingCycles}. Ikuti ritme dengan santai.`
        : 'Posisikan bahu rileks, ikuti hitungan pelan-pelan.';
}

breathingToggle.addEventListener('click', () => {
    if (breathingTimer) {
        resetBreathingUI();
        return;
    }
    breathingToggle.textContent = 'Hentikan Latihan';
    renderBreathingTick();

    breathingTimer = setInterval(() => {
        breathingSeconds -= 1;
        if (breathingSeconds <= 0) {
            breathingStepIdx += 1;
            if (breathingStepIdx >= breathingSteps.length) {
                breathingStepIdx = 0;
                breathingCycles += 1;
            }
            breathingSeconds = 4;
        }
        renderBreathingTick();
    }, 1000);
});

// 6. Default Tanggal ke Hari Kerja Berikutnya + Validasi Akhir Pekan & Slot Hari Jumat
const dateInput = document.getElementById('tanggal');
const dateHint = document.getElementById('date-hint');
const slotHint = document.getElementById('slot-hint');

function getNextWeekdayDate() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    while (d.getDay() === 0 || d.getDay() === 6) {
        d.setDate(d.getDate() + 1);
    }
    return d;
}

function formatDateISO(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function getDayOfWeek(dateStr) {
    if (!dateStr) return -1;
    return new Date(dateStr + 'T00:00:00').getDay();
}

function isWeekend(dateStr) {
    const day = getDayOfWeek(dateStr);
    return day === 0 || day === 6;
}

function syncDateAndSlotUI() {
    const day = getDayOfWeek(dateInput.value);
    const siangOption = jamSelect.options[1];

    if (day === 0 || day === 6) {
        dateHint.textContent = 'Ruang BK tutup di hari Sabtu & Minggu. Mohon pilih Senin–Jumat.';
        dateHint.classList.remove('text-ink-500');
        dateHint.classList.add('text-terracotta-dark', 'font-semibold');
    } else {
        dateHint.textContent = 'Hari kerja tersedia (Senin–Jumat).';
        dateHint.classList.remove('text-terracotta-dark', 'font-semibold');
        dateHint.classList.add('text-ink-500');
    }

    if (day === 5) {
        siangOption.disabled = true;
        if (jamSelect.selectedIndex === 1) {
            jamSelect.selectedIndex = 0;
        }
        slotHint.textContent = 'Hari Jumat layanan buka 07.30–11.30 WIB (khusus slot Pagi).';
        slotHint.classList.remove('text-ink-500');
        slotHint.classList.add('text-forest-800', 'font-semibold');
    } else {
        siangOption.disabled = false;
        slotHint.textContent = 'Senin–Kamis tersedia Pagi & Siang; Jumat khusus Pagi.';
        slotHint.classList.remove('text-forest-800', 'font-semibold');
        slotHint.classList.add('text-ink-500');
    }
}

dateInput.value = formatDateISO(getNextWeekdayDate());
dateInput.min = formatDateISO(new Date());
syncDateAndSlotUI();
dateInput.addEventListener('change', syncDateAndSlotUI);

// 7. Riwayat Janji Temu Terakhir (localStorage)
const bookingHistoryBox = document.getElementById('booking-history');

function buildWaUrl(data) {
    const pesan =
`Halo Konselor BK Universitas Indraprasta PGRI, saya ingin membuat janji temu konseling.

DATA JANJI TEMU
------------------------------
Nama: ${data.nama}
Prodi & Semester: ${data.kelas}
Jenis Layanan: ${data.layanan}
Metode Sesi: ${data.metode}
Rencana Tanggal: ${data.tanggalIndonesia}
Slot Waktu: ${data.jam}
No. WhatsApp: ${data.whatsapp}
Catatan: ${data.catatan || '-'}

Mohon konfirmasi ketersediaan jadwal tersebut. Terima kasih.`;

    return `https://wa.me/${NOMOR_WA_BK}?text=${encodeURIComponent(pesan)}`;
}

function renderBookingHistory() {
    let saved = null;
    try {
        const raw = localStorage.getItem('bookingBK');
        if (raw) saved = JSON.parse(raw);
    } catch {
        saved = null;
    }

    if (!saved || !saved.nama || !saved.tanggal) {
        bookingHistoryBox.classList.add('hidden');
        bookingHistoryBox.innerHTML = '';
        return;
    }

    const tanggalIndonesia = saved.tanggalIndonesia || saved.tanggal;
    const waUrl = buildWaUrl({
        nama: saved.nama,
        kelas: saved.kelas || '-',
        layanan: saved.layanan || '-',
        metode: saved.metode || 'Tatap Muka di Ruang BK',
        jam: saved.jam || 'Pagi (08.00 – 11.00 WIB)',
        tanggalIndonesia,
        whatsapp: saved.whatsapp || '-',
        catatan: saved.catatan || ''
    });

    bookingHistoryBox.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
                <span class="block text-xs font-bold uppercase tracking-wider text-forest-800 mb-1">Riwayat Janji Temu Terakhir</span>
                <p class="text-xs text-ink-700 leading-relaxed">
                    <strong>Data Klien</strong> &bull; ${escapeHTML(saved.layanan)} (${escapeHTML(saved.metode || 'Tatap Muka di Ruang BK')})<br>
                    ${escapeHTML(tanggalIndonesia)} &bull; ${escapeHTML(saved.jam || 'Pagi (08.00 – 11.00 WIB)')}
                </p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-3.5 py-2 rounded-full bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold transition-colors">
                    Kirim Ulang WA &rarr;
                </a>
                <button type="button" id="clear-history-btn" class="px-3 py-2 rounded-full border border-line-strong bg-white hover:bg-linen text-ink-700 text-xs font-semibold cursor-pointer transition-colors">
                    Hapus
                </button>
            </div>
        </div>
    `;
    bookingHistoryBox.classList.remove('hidden');

    const clearBtn = document.getElementById('clear-history-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            localStorage.removeItem('bookingBK');
            renderBookingHistory();
        });
    }
}

renderBookingHistory();

// 8. Submit Form Janji Temu -> Kirim ke Google Sheets + Opsi WhatsApp
const bookingForm = document.getElementById('booking-form');
const submitBookingBtn = document.getElementById('submit-booking-btn');
const formError = document.getElementById('form-error');
const alertSuccess = document.getElementById('alert-success');

function isValidIndonesianWA(raw) {
    const cleaned = raw.replace(/[\s\-()]/g, '');
    return /^(08|628|\+628)[0-9]{8,12}$/.test(cleaned);
}

async function sendBookingToGoogleSheet(data) {
    if (!GOOGLE_SHEET_URL || !GOOGLE_SHEET_URL.trim()) {
        return { sent: false, reason: 'unconfigured' };
    }

    const payload = new URLSearchParams({
        nama: data.nama,
        kelas: data.kelas,
        layanan: data.layanan,
        metode: data.metode,
        tanggal: data.tanggal,
        tanggalIndonesia: data.tanggalIndonesia,
        jam: data.jam,
        whatsapp: data.whatsapp,
        catatan: data.catatan || '-'
    });

    try {
        await fetch(GOOGLE_SHEET_URL.trim(), {
            method: 'POST',
            mode: 'no-cors',
            body: payload
        });
        return { sent: true };
    } catch {
        return { sent: false, reason: 'network' };
    }
}

bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    formError.classList.add('hidden');

    const nama = document.getElementById('nama').value.trim();
    const kelas = document.getElementById('kelas').value.trim();
    const layanan = layananSelect.value;
    const metode = metodeSelect.value;
    const jam = jamSelect.value;
    const tanggal = dateInput.value;
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const catatan = catatanField.value.trim();

    if (!nama || !kelas || !layanan || !metode || !jam || !tanggal || !whatsapp) {
        formError.textContent = 'Mohon lengkapi semua kolom yang bertanda bintang (*).';
        formError.classList.remove('hidden');
        return;
    }

    const todayISO = formatDateISO(new Date());
    if (tanggal < todayISO) {
        formError.textContent = 'Tanggal tidak boleh sebelum hari ini. Silakan pilih tanggal yang masih tersedia.';
        formError.classList.remove('hidden');
        dateInput.focus();
        return;
    }

    if (isWeekend(tanggal)) {
        formError.textContent = 'Tanggal yang dipilih jatuh pada akhir pekan. Silakan pilih hari Senin sampai Jumat.';
        formError.classList.remove('hidden');
        dateInput.focus();
        return;
    }

    if (!isValidIndonesianWA(whatsapp)) {
        formError.textContent = 'Nomor WhatsApp tidak valid. Gunakan format Indonesia, misalnya 081234567890.';
        formError.classList.remove('hidden');
        document.getElementById('whatsapp').focus();
        return;
    }

    const tanggalObj = new Date(tanggal + 'T00:00:00');
    const tanggalIndonesia = tanggalObj.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const bookingData = {
        nama,
        kelas,
        layanan,
        metode,
        jam,
        tanggal,
        tanggalIndonesia,
        whatsapp,
        catatan
    };

    const originalBtnText = submitBookingBtn ? submitBookingBtn.textContent : 'Kirim Janji Temu';
    if (submitBookingBtn) {
        submitBookingBtn.disabled = true;
        submitBookingBtn.textContent = 'Mengirim data janji temu...';
    }

    const sheetResult = await sendBookingToGoogleSheet(bookingData);

    if (submitBookingBtn) {
        submitBookingBtn.disabled = false;
        submitBookingBtn.textContent = originalBtnText;
    }

    const waUrl = buildWaUrl(bookingData);

    let statusTitle = 'Janji Temu Berhasil Tercatat di Ruang BK';
    let statusDesc = `Data janji temu untuk <strong>${escapeHTML(nama)}</strong> pada <strong>${escapeHTML(tanggalIndonesia)}</strong> &bull; <strong>${escapeHTML(jam)}</strong> (${escapeHTML(layanan)} &mdash; ${escapeHTML(metode)}) sudah tersimpan ke Google Sheets Ruang BK. Jika ingin konfirmasi lebih cepat, klik tombol WhatsApp di bawah.`;

    if (!sheetResult.sent && sheetResult.reason === 'unconfigured') {
        statusTitle = 'Ringkasan Janji Temu Siap (URL Google Sheet Belum Diisi)';
        statusDesc = `Admin belum menempelkan <code>GOOGLE_SHEET_URL</code> di <code>script.js</code>. Sementara ini kamu tetap bisa mengirim jadwal <strong>${escapeHTML(tanggalIndonesia)}</strong> &bull; <strong>${escapeHTML(jam)}</strong> langsung ke WhatsApp Konselor BK di bawah.`;
    } else if (!sheetResult.sent && sheetResult.reason === 'network') {
        statusTitle = 'Gagal Menghubungi Google Sheets (Koneksi Terputus)';
        statusDesc = `Periksa koneksi internetmu. Kamu tetap bisa mengirim ringkasan jadwal <strong>${escapeHTML(tanggalIndonesia)}</strong> &bull; <strong>${escapeHTML(jam)}</strong> lewat tombol WhatsApp di bawah.`;
    }

    alertSuccess.classList.remove('hidden');
    alertSuccess.innerHTML = `
        <h4 class="font-serif text-lg font-bold text-forest-900 mb-1">${statusTitle}</h4>
        <p class="text-sm text-ink-700 mb-4">${statusDesc}</p>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-forest-800 hover:bg-forest-900 text-white text-sm font-semibold transition-colors">
            Konfirmasi via WhatsApp Konselor BK &rarr;
        </a>
    `;

    alertSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

    localStorage.setItem('bookingBK', JSON.stringify(bookingData));
    renderBookingHistory();
});

// 9. Modal Bacaan Artikel
const articles = {
    stres: {
        category: 'Kesehatan Mental',
        title: 'Cara Mengatasi Stres dan Kecemasan Menjelang Ujian',
        service: 'Konseling Individu',
        note: 'Saya ingin berkonsultasi mengenai stres dan kecemasan menjelang ujian.',
        body: [
            'Merasa tegang menjelang UTS/UAS adalah reaksi alami tubuh, tetapi jika dibiarkan menumpuk justru membuat daya ingat menurun.',
            '1. Pecah materi besar menjadi target 30 menit per topik agar otak tidak merasa kewalahan sebelum mulai.',
            '2. Latih napas 4-4-4 saat dada terasa sesak: tarik napas 4 detik, tahan 4 detik, lalu embuskan perlahan 4 detik.',
            '3. Prioritaskan tidur cukup minimal 7 jam. Proses pemindahan informasi ke memori jangka panjang terjadi saat tidur lelap.',
            'Jika rasa cemas terus mengganggu tidur atau aktivitas kuliahmu, jadwalkan sesi konseling individu bersama tim BK.'
        ]
    },
    pomodoro: {
        category: 'Tips Belajar',
        title: 'Teknik Pomodoro: Belajar Fokus 25 Menit Tanpa Cepat Lelah',
        service: 'Konseling Akademik',
        note: 'Saya butuh bantuan menyusun strategi belajar efektif dan mengatasi prokrastinasi.',
        body: [
            'Belajar 3 jam tanpa jeda sering membuat kita hanya membaca ulang baris yang sama tanpa benar-benar paham.',
            'Coba pola Pomodoro: pilih satu tugas saja, jauhkan notifikasi HP selama 25 menit penuh, lalu ambil jeda 5 menit untuk berdiri, minum air, atau peregangan ringan.',
            'Setelah 4 putaran selesai, istirahatlah 15–30 menit. Pola singkat ini menjaga otak tetap segar lebih lama.'
        ]
    },
    karir: {
        category: 'Pengembangan Karir',
        title: 'Membedakan Minat & Bakat Sebelum Memilih Jalur Karir',
        service: 'Bimbingan Karir',
        note: 'Saya ingin memetakan minat, bakat, dan rencana karir bersama konselor BK.',
        body: [
            'Minat adalah hal yang membuatmu bersemangat melakukannya, sedangkan bakat adalah kemampuan yang relatif lebih cepat kamu kuasai dibanding hal lain.',
            'Tulis tiga kegiatan yang membuatmu lupa waktu dan tiga hal yang sering membuat orang lain meminta bantuanmu. Irisan dari keduanya biasanya menjadi petunjuk arah karir terbaik.',
            'Kamu bisa memanfaatkan layanan Bimbingan Karir di Ruang BK untuk memetakan pilihan magang, studi lanjutan, dan karir secara lebih objektif.'
        ]
    }
};

const modal = document.getElementById('article-modal');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const modalBookBtn = document.getElementById('modal-book-btn');
let activeArticleData = null;

function openArticleModal(data) {
    activeArticleData = data;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body.map((p) => `<p>${escapeHTML(p)}</p>`).join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
}

function closeArticleModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
}

document.querySelectorAll('.read-more-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        const data = articles[btn.getAttribute('data-article')];
        if (!data) return;
        openArticleModal(data);
    });
});

modalBookBtn.addEventListener('click', () => {
    const data = activeArticleData;
    closeArticleModal();
    if (data) {
        prefillBooking(data.service, data.note);
    }
});

modalClose.addEventListener('click', closeArticleModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeArticleModal(); });

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal.classList.contains('is-open')) closeArticleModal();
        if (mobileDrawer.classList.contains('is-open')) closeDrawer();
    }
});

// 10. Scrollspy Navbar & Tombol Kembali ke Atas
const backToTopBtn = document.getElementById('back-to-top');
const navLinks = document.querySelectorAll('.nav-link');
const trackedSections = Array.from(navLinks)
    .map((link) => link.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'))
    .map((href) => document.querySelector(href))
    .filter(Boolean);

function handleScroll() {
    const scrollY = window.scrollY;

    // Back-to-top visibility
    if (scrollY > 400) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.add('opacity-100');
    } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        backToTopBtn.classList.remove('opacity-100');
    }

    // Active nav highlight
    let currentId = '';
    const offset = scrollY + 130;
    trackedSections.forEach((sec) => {
        if (sec.offsetTop <= offset) {
            currentId = '#' + sec.id;
        }
    });

    navLinks.forEach((link) => {
        if (link.getAttribute('href') === currentId) {
            link.classList.add('text-forest-800', 'font-bold');
            link.classList.remove('text-ink-700', 'font-medium');
        } else {
            link.classList.remove('text-forest-800', 'font-bold');
            link.classList.add('text-ink-700', 'font-medium');
        }
    });
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
