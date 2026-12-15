(() => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-list a');
  const sections = document.querySelectorAll('section[id]');

  /* 1. Navbar scroll state (transparan -> frosted glass + tampilkan teks logo) */
  function updateNavbarState() {
    if (!navbar) return;
    if (window.scrollY > 36) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }

  updateNavbarState();
  window.addEventListener('scroll', updateNavbarState, { passive: true });

  /* 2. Mobile responsive menu */
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.hidden = true;
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. Active nav highlight saat scroll */
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((a) => {
            a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* 4. Parallax glow blobs di Hero */
  const blobs = document.querySelectorAll('[data-parallax]');
  if (blobs.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (y > window.innerHeight * 1.2) return;
        blobs.forEach((blob) => {
          const factor = parseFloat(blob.dataset.parallax || '0');
          blob.style.transform = `translate3d(0, ${y * factor}px, 0)`;
        });
      },
      { passive: true }
    );
  }

  /* 5. Scroll-reveal animation */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 6. Tab Modul Arsitektur Layar High-Fidelity (Live Figma Embed Switcher) */
  const moduleTabs = document.querySelectorAll('.module-tab');
  const moduleIframe = document.getElementById('module-figma-iframe');
  const moduleStatus = document.getElementById('module-embed-status');
  const moduleLink = document.getElementById('module-embed-link');
  const FIGMA_BASE = 'https://www.figma.com/design/SmAAa0VlcbUgCIHMtt28eD/UI-KIt-Ilham-Ridhofi';

  moduleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const node = tab.dataset.node;
      const label = tab.dataset.label || tab.textContent.trim();
      if (!node || !moduleIframe) return;

      moduleTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      const targetUrl = `${FIGMA_BASE}?node-id=${encodeURIComponent(node)}`;
      moduleIframe.src = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(targetUrl)}`;

      if (moduleStatus) {
        moduleStatus.innerHTML = `Menampilkan modul: <strong>${label}</strong> (node ${node})`;
      }
      if (moduleLink) {
        moduleLink.href = targetUrl;
      }
    });
  });

  /* 7. Interactive Prototype Walkthrough (4 Langkah Skenario Utama) */
  const walkthroughSteps = [
    {
      badge: 'Langkah 01 · Autentikasi Peran',
      title: 'Pilih Peran Kasir & Verifikasi PIN 6 Digit',
      desc: 'Setelah akun toko terhubung, kasir memilih tab peran Kasir lalu memasukkan PIN pribadi 6 digit pada keypad numerik khusus. Jika PIN salah, indikator titik berubah merah dan muncul pesan umpan balik yang jelas tanpa keluar dari layar.',
      rationale: 'Pemisahan peran melalui PIN 6 digit mencegah karyawan membuka laporan laba maupun mengubah pengaturan toko, sekaligus mempercepat pergantian shift karena kasir tidak perlu mengetik ulang email dan kata sandi toko.',
      screens: 'Masuk Akun Toko → Pilih Peran → PIN Kasir (6 Digit)',
      goal: 'Masuk ke mode kasir dalam < 5 detik'
    },
    {
      badge: 'Langkah 02 · Input Barang & Keranjang',
      title: 'Cari Barang atau Scan Barcode Langsung ke Keranjang',
      desc: 'Kasir dapat mengetik nama barang atau menekan tombol Amber Scan untuk memindai barcode produk. Barang langsung masuk ke daftar keranjang dengan kontrol jumlah (- / +), Edit item, Hapus konfirmasi, atau Tambah Barang Manual.',
      rationale: 'Tombol Scan diberi warna kontras Amber (#F59E0B) agar mata kasir langsung menemukannya di tengah antrean ramai. Kontrol +/- besar mengurangi kesalahan sentuh di layar smartphone.',
      screens: 'Layar Kasir → Scan / Cari → Keranjang Aktif → Edit/Hapus Barang',
      goal: 'Input 3 barang belanja selesai < 12 detik'
    },
    {
      badge: 'Langkah 03 · Pembayaran & Kembalian',
      title: 'Pilih Tunai / QRIS / Transfer & Hitung Kembalian Otomatis',
      desc: 'Kasir memilih metode bayar (Tunai, QRIS, Transfer), lalu mengetuk chip nominal cepat (Uang pas, 100.000, 150.000, 200.000) atau input manual. Sistem otomatis menghitung kembalian atau memberi peringatan merah jika nominal kurang, lalu menampilkan bukti TRX.',
      rationale: 'Chip nominal cepat memangkas waktu mengetik angka nol berulang kali. Validasi kurang bayar secara real-time mencegah kasir menyimpan transaksi sebelum uang diterima penuh.',
      screens: 'Metode Bayar → Nominal Cepat / Validasi Kurang → Simpan → Struk TRX',
      goal: 'Nol kesalahan hitung kembalian & pemotongan stok otomatis'
    },
    {
      badge: 'Langkah 04 · Rekonsiliasi Akhir Shift',
      title: 'Tutup Kasir, Cek Selisih Fisik & Simpan Rekap Sesi',
      desc: 'Di akhir shift, kasir membuka Tutup Kasir, menghitung uang tunai fisik di laci, lalu memasukkannya ke kolom nominal. Sistem langsung membandingkan uang fisik vs catatan sistem dan menampilkan status Kas Cocok atau Selisih sebelum sesi dikunci.',
      rationale: 'Menampilkan perbandingan uang laci dan catatan sistem sebelum sesi ditutup memastikan setiap perbedaan kas langsung tercatat beserta alasannya, menghilangkan kecurigaan antara kasir dan pemilik.',
      screens: 'Riwayat Kas (Sesi 1–3) → Tutup Kasir → Konfirmasi → Kasir Ditutup',
      goal: 'Rekap shift transparan & tersimpan permanen di Riwayat Kas'
    }
  ];

  const stepTabs = document.querySelectorAll('.step-tab');
  const stepBadge = document.getElementById('step-badge');
  const stepTitle = document.getElementById('step-title');
  const stepDesc = document.getElementById('step-desc');
  const stepRationale = document.getElementById('step-rationale');
  const stepScreens = document.getElementById('step-screens');
  const stepGoal = document.getElementById('step-goal');
  const stepPrev = document.getElementById('step-prev');
  const stepNext = document.getElementById('step-next');
  let activeStepIndex = 0;

  function renderStep(index) {
    const total = walkthroughSteps.length;
    activeStepIndex = (index + total) % total;
    const item = walkthroughSteps[activeStepIndex];

    stepTabs.forEach((btn, i) => {
      const isCurrent = i === activeStepIndex;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });

    if (stepBadge) stepBadge.textContent = item.badge;
    if (stepTitle) stepTitle.textContent = item.title;
    if (stepDesc) stepDesc.textContent = item.desc;
    if (stepRationale) stepRationale.textContent = item.rationale;
    if (stepScreens) stepScreens.textContent = item.screens;
    if (stepGoal) stepGoal.textContent = item.goal;
  }

  stepTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      renderStep(parseInt(tab.dataset.step || '0', 10));
    });
  });

  if (stepPrev) {
    stepPrev.addEventListener('click', () => renderStep(activeStepIndex - 1));
  }
  if (stepNext) {
    stepNext.addEventListener('click', () => renderStep(activeStepIndex + 1));
  }

  /* 8. Lightbox Zoom Modal (Zoom In / Out / Reset / ESC) */
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lbPct = document.getElementById('lb-pct');
  const lbZoomIn = document.getElementById('lb-zoom-in');
  const lbZoomOut = document.getElementById('lb-zoom-out');
  const lbReset = document.getElementById('lb-reset');
  const lbClose = document.getElementById('lb-close');
  let zoomLevel = 1;

  function applyZoom() {
    if (!lightboxImg || !lbPct) return;
    lightboxImg.style.transform = `scale(${zoomLevel})`;
    lbPct.textContent = `${Math.round(zoomLevel * 100)}%`;
  }

  function openLightbox(src, caption, alt) {
    if (!lightbox || !lightboxImg) return;
    zoomLevel = 1;
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || 'Pratinjau gambar';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    applyZoom();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.src = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-lightbox');
      const caption = trigger.getAttribute('data-caption') || '';
      const img = trigger.querySelector('img');
      if (src) openLightbox(src, caption, img ? img.alt : '');
    });
  });

  if (lbZoomIn) {
    lbZoomIn.addEventListener('click', () => {
      zoomLevel = Math.min(3, +(zoomLevel + 0.25).toFixed(2));
      applyZoom();
    });
  }

  if (lbZoomOut) {
    lbZoomOut.addEventListener('click', () => {
      zoomLevel = Math.max(0.5, +(zoomLevel - 0.25).toFixed(2));
      applyZoom();
    });
  }

  if (lbReset) {
    lbReset.addEventListener('click', () => {
      zoomLevel = 1;
      applyZoom();
    });
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
