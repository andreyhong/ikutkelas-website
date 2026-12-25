(function () {
  // 1. Mobile nav menu
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Functional Header Quick Search
  const searchInput = document.getElementById('quick-search');
  const searchResults = document.getElementById('search-results');
  const searchIndex = [
    { title: 'Jalur A: Siswa & Mahasiswa', desc: 'Canva AI, Video Hook, CV ATS, Web Portofolio', target: '#program', modal: 'jalur-a' },
    { title: 'Jalur B: Guru, Staf & Agency', desc: 'Rapikan File, Rumus Spreadsheet, Poster PPDB', target: '#program', modal: 'jalur-b' },
    { title: 'Skema Biaya Kolektif B2B', desc: 'Rp 400rb hingga Rp 200rb/peserta (30+ org)', target: '#biaya', sc: 'biaya' },
    { title: 'Testimoni & Contoh Karya STAB', desc: 'Ulasan Reti, Samidi, Dita, Sendi, Nefin & Karya ATM', target: '#karya' },
    { title: 'Alur Pelaksanaan 2x2 Jam', desc: 'Diskusi, 75 file latihan, Zoom / Tatap Muka', target: '#biaya', sc: 'alur' },
    { title: 'Kontak & Jadwalkan Kelas', desc: 'WhatsApp +62 882-9925-8629 · Proposal PDF', target: '#kontak' }
  ];

  function renderSearch(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? searchIndex.filter((item) => (item.title + ' ' + item.desc).toLowerCase().includes(q))
      : searchIndex.slice(0, 4);

    if (!matches.length) {
      searchResults.innerHTML = '<div class="search-item"><strong>Tidak ditemukan</strong><span>Coba kata: Canva, biaya, jalur, karya</span></div>';
      searchResults.hidden = false;
      return;
    }

    searchResults.innerHTML = matches
      .map((m, idx) => `<button type="button" class="search-item" data-idx="${idx}"><strong>${m.title}</strong><span>${m.desc}</span></button>`)
      .join('');
    searchResults.hidden = false;

    searchResults.querySelectorAll('button.search-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = matches[Number(btn.dataset.idx)];
        searchResults.hidden = true;
        searchInput.value = '';
        if (picked.sc) activateShowcase(picked.sc);
        const el = document.querySelector(picked.target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        if (picked.modal) openModal(picked.modal);
      });
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener('focus', () => renderSearch(searchInput.value));
    searchInput.addEventListener('input', () => renderSearch(searchInput.value));
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.hidden = true;
      }
    });
  }

  // 3. About Section Pill Switcher (Canva AI / Otomasi / Karier)
  const aboutCopy = {
    canva: 'Dirancang agar siswa, mahasiswa, guru, staf yayasan, dan tim agency langsung menguasai desain Canva berbasis riset kompetitor (ATM), produksi video pendek cepat, hingga copy siap tayang tanpa software mahal.',
    otomasi: 'Membantu staf admin, guru, dan tim operasional merapikan ratusan file folder secara otomatis, membersihkan data kotor spreadsheet lengkap dengan rumus SUMIFS/COUNTIFS/UNIQUE, serta menyusun draf surat lebih presisi.',
    karier: 'Membekali siswa kelas XI/XII dan mahasiswa dengan audit CV lama menjadi CV ATS 1 halaman formula Google XYZ, latihan 8 pertanyaan interview STAR, website portofolio online, dan penyaringan lowongan kerja aman.'
  };
  const aboutDescEl = document.getElementById('about-desc');
  const aboutPills = Array.from(document.querySelectorAll('.pill-tag[data-about]'));

  aboutPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      aboutPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      if (aboutDescEl && aboutCopy[pill.dataset.about]) {
        aboutDescEl.textContent = aboutCopy[pill.dataset.about];
      }
    });
  });

  // 4. Services Pager (< and > buttons)
  let svcPage = 0;
  const svcPages = [document.getElementById('svc-page-0'), document.getElementById('svc-page-1')];
  const svcPrev = document.getElementById('svc-prev');
  const svcNext = document.getElementById('svc-next');

  function showSvcPage(idx) {
    svcPage = (idx + svcPages.length) % svcPages.length;
    svcPages.forEach((el, i) => {
      if (!el) return;
      el.hidden = i !== svcPage;
      el.classList.toggle('is-active', i === svcPage);
    });
  }

  if (svcPrev) svcPrev.addEventListener('click', () => showSvcPage(svcPage - 1));
  if (svcNext) svcNext.addEventListener('click', () => showSvcPage(svcPage + 1));

  // 5. Showcase Vertical Tabs (Karya Praktik / Skema Biaya / Alur & FAQ)
  const scContent = {
    karya: {
      title: 'Bagaimana AI & Canva Mempercepat Karya Nyata',
      desc: 'Dalam 2 pertemuan intensif bersama 31 mahasiswa STAB Kertarajasa, peserta langsung menghasilkan poster berbasis riset ATM kompetitor, papan analisis visual, hingga materi siap pakai tanpa latar belakang coding.',
      linkText: 'Lihat Contoh Karya',
      linkHref: '#karya',
      footLeft: '22-23 Desember 2026',
      footRight: 'Andrey Hong'
    },
    biaya: {
      title: 'Tarif Berjenjang Lebih Hemat untuk Rombongan',
      desc: 'Tarif reguler Rp 400.000/peserta turun otomatis menjadi Rp 300rb (10-19 org), Rp 250rb (20-29 org), hingga Rp 200rb/peserta untuk 30+ peserta. Tanpa DP wajib, cukup pelunasan H-1 dengan invoice resmi.',
      linkText: 'Unduh Proposal PDF',
      linkHref: 'assets/Proposal_B2B_ikutkelas.pdf',
      footLeft: 'Durasi 2x2 Jam Intensif',
      footRight: 'Tanpa DP Wajib'
    },
    alur: {
      title: 'Empat Tahap Praktis dari Diskusi hingga E-Certificate',
      desc: 'Mulai dari penyesuaian jalur materi, pembagian 75 file bahan praktik sebelum hari-H, sesi interaktif via Zoom atau tatap muka, hingga rekap karya peserta dan 1x sesi konsultasi tindak lanjut untuk PIC.',
      linkText: 'Tanya Jadwal via WA',
      linkHref: 'https://wa.me/6288299258629?text=Halo%20Andrey%2C%20saya%20mau%20diskusi%20alur%20dan%20jadwal%20kelas%20di%20https%3A%2F%2Fkelas.andreydigital.site%2F',
      footLeft: 'Online Zoom / Tatap Muka',
      footRight: 'Jakarta & Tangerang'
    }
  };

  const scTabs = Array.from(document.querySelectorAll('.sc-tab[data-sc]'));
  const scMediaPanels = {
    karya: document.getElementById('sc-media-karya'),
    biaya: document.getElementById('sc-media-biaya'),
    alur: document.getElementById('sc-media-alur')
  };
  const scTitle = document.getElementById('sc-title');
  const scDesc = document.getElementById('sc-desc');
  const scLink = document.getElementById('sc-link');
  const scFootLeft = document.getElementById('sc-foot-left');
  const scFootRight = document.getElementById('sc-foot-right');

  function activateShowcase(key) {
    const data = scContent[key];
    if (!data) return;
    scTabs.forEach((t) => {
      const active = t.dataset.sc === key;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    Object.keys(scMediaPanels).forEach((k) => {
      const p = scMediaPanels[k];
      if (p) {
        p.hidden = k !== key;
        p.classList.toggle('is-active', k === key);
      }
    });
    scTitle.textContent = data.title;
    scDesc.textContent = data.desc;
    scLink.textContent = data.linkText;
    scLink.setAttribute('href', data.linkHref);
    if (data.linkHref.startsWith('http') || data.linkHref.endsWith('.pdf')) {
      scLink.setAttribute('target', '_blank');
      scLink.setAttribute('rel', 'noopener');
    } else {
      scLink.removeAttribute('target');
      scLink.removeAttribute('rel');
    }
    scFootLeft.textContent = data.footLeft;
    scFootRight.textContent = data.footRight;
  }

  scTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateShowcase(tab.dataset.sc));
  });

  // 6. Live Cost Simulator inside Skema Biaya tab
  const simRange = document.getElementById('sim-range');
  const simQty = document.getElementById('sim-qty');
  const simTotal = document.getElementById('sim-total');
  const simSave = document.getElementById('sim-save');

  function fmtRp(n) {
    return 'Rp ' + n.toLocaleString('id-ID');
  }

  function updateSim() {
    if (!simRange) return;
    const qty = Number(simRange.value);
    let rate = 400000;
    if (qty >= 30) rate = 200000;
    else if (qty >= 20) rate = 250000;
    else if (qty >= 10) rate = 300000;
    const total = qty * rate;
    const save = qty * 400000 - total;
    simQty.textContent = qty + ' peserta (' + fmtRp(rate) + '/org)';
    simTotal.textContent = fmtRp(total);
    simSave.textContent = save > 0 ? 'Hemat ' + fmtRp(save) : 'Tarif standar';
  }

  if (simRange) {
    simRange.addEventListener('input', updateSim);
    updateSim();
  }

  // 7. Accessible Detail Modal for Service Cards
  const modal = document.getElementById('detail-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  let lastTrigger = null;

  const modalData = {
    'jalur-a': {
      kicker: 'JALUR A · CAREER & CREATIVE READINESS',
      title: 'Siswa SMA/SMK & Mahasiswa',
      html: '<ul>' +
        '<li><strong>01. Canva &amp; Riset Kompetitor Otomatis</strong>Audit 4 referensi kompetitor, susun carousel 5 slide &amp; poster acara, plus 15 variasi copy siap tayang.</li>' +
        '<li><strong>02. Video Konten &amp; Analisa Hook</strong>Membaca retention drop, membuat 3 hook kuat, dan edit cepat subtitle + musik latar dengan AI &amp; FFmpeg.</li>' +
        '<li><strong>03. CV ATS 1 Halaman &amp; Simulasi Interview</strong>Rombak CV memakai formula Google XYZ (PDF/DOCX) dan latihan 8 pertanyaan metode STAR.</li>' +
        '<li><strong>04. Website Portofolio &amp; Triage Lowongan</strong>Bangun web portofolio online siap kirim HR + sistem penyaringan lowongan aman.</li>' +
        '</ul>'
    },
    'jalur-b': {
      kicker: 'JALUR B · PRODUCTIVITY & CONTENT AUTOMATION',
      title: 'Guru, Staf Yayasan &amp; Tim Agency',
      html: '<ul>' +
        '<li><strong>01. Asisten Admin &amp; Rapikan File Otomatis</strong>Audit folder berantakan, deteksi duplikat otomatis, dan standar penamaan arsip rapi.</li>' +
        '<li><strong>02. Pembersihan Data &amp; Rumus Spreadsheet</strong>Ubah data transaksi/absensi kotor menjadi rekap otomatis (SUMIFS, COUNTIFS, UNIQUE).</li>' +
        '<li><strong>03. Produksi Cepat Materi Publikasi</strong>Buat poster kegiatan, pengumuman PPDB, carousel edukasi, hingga video pendek tanpa menunggu lama.</li>' +
        '<li><strong>04. Draf Surat Resmi &amp; Penyaringan Pesan</strong>Susun surat resmi dan notulensi lebih presisi. Keputusan akhir tetap di tangan staf.</li>' +
        '</ul>'
    },
    harga: {
      kicker: 'INVESTASI KOLEKTIF B2B (2x2 JAM)',
      title: 'Skema Harga Berjenjang &amp; Fasilitas',
      html: '<ul>' +
        '<li><strong>Tarif Reguler (1-9 peserta)</strong>Rp 400.000 / peserta</li>' +
        '<li><strong>Kolektif Kecil (10-19 peserta · Hemat 25%)</strong>Rp 300.000 / peserta (contoh: 15 org = Rp 4,5 jt)</li>' +
        '<li><strong>Kolektif Menengah (20-29 peserta · Hemat 37,5%)</strong>Rp 250.000 / peserta (contoh: 25 org = Rp 6,25 jt)</li>' +
        '<li><strong>Rombongan Besar (30+ peserta · Hemat 50%)</strong>Rp 200.000 / peserta (contoh: 30 org = Rp 6,0 jt). Sudah termasuk 75 file praktik, e-certificate, rekap karya, dan 1x sesi konsultasi PIC. Tanpa DP wajib, pelunasan H-1.</li>' +
        '</ul>'
    }
  };

  function openModal(key, triggerEl) {
    const d = modalData[key];
    if (!d || !modal) return;
    lastTrigger = triggerEl || document.activeElement;
    modalKicker.textContent = d.kicker;
    modalTitle.innerHTML = d.title;
    modalBody.innerHTML = d.html;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  document.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal, btn));
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      if (searchResults) searchResults.hidden = true;
      if (siteNav && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
})();
