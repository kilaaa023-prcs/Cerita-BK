/* =========================================================
   MOTION.JS — SISTEM ANIMASI & MICRO-INTERACTIONS GLOBAL
   ========================================================= */

(function initFluidMotion() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.getElementById('site-header');

    // 1. Garis Progres Baca (Scroll Progress Bar) + Elevasi Header
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressBar);

    function updateScrollChrome() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;

        if (header) {
            if (scrollTop > 12) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        }
    }

    window.addEventListener('scroll', updateScrollChrome, { passive: true });
    window.addEventListener('resize', updateScrollChrome, { passive: true });
    updateScrollChrome();

    // 2. Efek Pulse Halus pada Live Status Dot di Hero (jika ada)
    const liveDot = document.getElementById('live-status-dot');
    if (liveDot) {
        liveDot.classList.add('live-pulse');
    }

    if (prefersReduced || !('IntersectionObserver' in window)) {
        return;
    }

    // 3. Scroll-Reveal Halus dengan Stagger untuk Seluruh Seksi & Kartu
    const revealTargets = [];
    const sections = document.querySelectorAll('main > section');

    sections.forEach((sec, secIdx) => {
        // Kumpulkan elemen anak penting di dalam setiap seksi
        const candidates = sec.querySelectorAll(
            'article, details, aside, #booking-form, .mood-btn, .rounded-3xl, .rounded-2xl'
        );

        const picked = [];
        candidates.forEach((el) => {
            // Hindari menganimasikan elemen di dalam modal atau yang tersembunyi permanen
            if (el.closest('[role="dialog"]')) return;
            if (el.id === 'mood-result' || el.id === 'alert-success' || el.id === 'booking-history' || el.id === 'materi-empty') return;
            // Hindari menganimasikan pembungkus yang sudah punya parent yang masuk daftar reveal
            if (picked.some((p) => p.contains(el))) return;
            picked.push(el);
        });

        // Tambahkan juga blok judul seksi / hero kiri
        const heroLeft = sec.querySelector('.lg\\:col-span-7');
        if (heroLeft && !picked.some((p) => p.contains(heroLeft))) {
            picked.unshift(heroLeft);
        }

        picked.forEach((el, idx) => {
            el.classList.add('reveal-item');
            const delay = secIdx === 0 ? Math.min(idx * 90, 220) : Math.min(idx * 55, 220);
            el.style.setProperty('--reveal-delay', `${delay}ms`);
            revealTargets.push(el);
        });
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08,
            rootMargin: '0px 0px -36px 0px'
        }
    );

    revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
            requestAnimationFrame(() => el.classList.add('is-visible'));
        } else {
            observer.observe(el);
        }
    });

    // 4. Animasi Ringan untuk Kartu Dinamis di Katalog Materi (saat filter/search berubah)
    const materiGrid = document.getElementById('materi-grid');
    if (materiGrid && 'MutationObserver' in window) {
        const gridObserver = new MutationObserver(() => {
            const cards = materiGrid.querySelectorAll('article');
            cards.forEach((card, idx) => {
                card.classList.remove('reveal-item', 'is-visible');
                card.classList.add('card-pop-in');
                card.style.animationDelay = `${Math.min(idx * 40, 200)}ms`;
            });
        });
        gridObserver.observe(materiGrid, { childList: true });
    }
})();
