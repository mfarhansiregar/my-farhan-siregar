document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. MODE GELAP & TERANG
  ========================================================= */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggle');

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    htmlEl.setAttribute('data-theme', 'dark');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', nextTheme);
      localStorage.setItem('portfolio-theme', nextTheme);
    });
  }

  /* =========================================================
     2. TRANSLATE INDONESIA <-> INGGRIS (ID / EN)
  ========================================================= */
  const translations = {
    id: {
      pageTitle: 'Portofolio — Farhan',
      navProjects: 'Proyek',
      navAwards: 'Penghargaan',
      navAbout: 'Tentang',
      navSkills: 'Keahlian IT',
      navContact: 'Kontak',
      availability: 'Terbuka untuk kolaborasi & PKL',
      heroEyebrow: 'Siswa SMK · Rekayasa Perangkat Lunak (RPL)',
      heroTitle: 'Merancang dan membangun web yang <em>rapi</em> dan <em>fungsional</em>.',
      heroDesc: 'Saya Farhan, siswa kelas X jurusan Rekayasa Perangkat Lunak di SMK Madinatulquran. Fokus utama saya adalah pengembangan antarmuka web menggunakan HTML, CSS, dan JavaScript dll.',
      btnProjects: 'Lihat Proyek',
      btnContact: 'Hubungi Saya',
      metaSchoolLabel: 'Sekolah',
      metaFocusLabel: 'Fokus',
      metaBatchLabel: 'Angkatan',
      cardOrgTag: 'KARTU PELAJAR',
      cardRole: 'X - REKAYASA PERANGKAT LUNAK',
      cardYearLabel: 'TAHUN AJARAN',
      lanyardHint: 'Tarik kartu untuk mengayunkannya',
      sec1Kicker: '01 / Hasil Proyek',
      sec1Title: 'Karya yang pernah dikerjakan',
      sec1Sub: 'Kumpulan tugas praktik kejuruan dan latihan mandiri. Klik gambar untuk melihat pratinjau penuh.',
      filterAll: 'Semua',
      filterWeb: 'Website',
      filterApp: 'Aplikasi JS',
      filterUi: 'UI Desain',
      proj1Meta: 'Jam Masjid · 2024',
      proj1Title: 'Informasi Waktu & Sholat',
      proj1Desc: 'Situs informasi jam dan waktu sholat secara real-time di Indonesia.',
      proj2Meta: 'AgriSmart · 2026',
      proj2Title: 'Indikator & Kebun Pintar',
      proj2Desc: 'Aplikasi web untuk mencatat hasil, jadwal penyiraman taman, panen, serta kalkulator tanaman pintar.',
      proj3Meta: 'Proyek Kelas · 2025',
      proj3Title: 'Katalog Top Up Online',
      proj3Desc: 'Antarmuka pencarian mata uang game favoritmu dengan tampilan yang rapi.',
      proj4Meta: 'Coming Soon',
      proj4Title: 'Coming Soon',
      proj4Desc: 'Proyek berikutnya sedang dalam tahap pengembangan.',
      projDetail: 'Detail proyek',
      sec2Kicker: '02 / Penghargaan & Sertifikat',
      sec2Title: 'Pencapaian & sertifikasi',
      sec2Sub: 'Dokumentasi piagam penghargaan serta sertifikat kelulusan kelas pemrograman.',
      award1Pill: 'Sertifikat',
      award1Title: 'Belajar Dasar Pemrograman Web',
      award1Issuer: 'Dicoding Indonesia',
      award1Desc: 'Menyelesaikan kelas dan proyek akhir penyusunan halaman web semantik menggunakan HTML, CSS, dan Flexbox.',
      award2Pill: 'Sertifikasi',
      award2Title: 'Belajar Merancang Tampilan Halaman Aplikasi',
      award2Desc: 'Menyelesaikan program sertifikasi Google Play Store Listing Certificate dari Google Play Academy, dengan fokus pada optimasi halaman aplikasi untuk meningkatkan visibilitas dan konversi unduhan di Google Play Store.',
      award3Pill: 'Sertifikat',
      award3Title: 'Belajar Dasar Pemrograman JavaScript',
      award3Issuer: 'Dicoding Indonesia',
      award3Desc: 'Menyelesaikan kelas dan submission pemrograman JavaScript.',
      sec3Kicker: '03 / Tentang Saya',
      sec3Title: 'Menyusun kode yang bersih dengan tata letak yang nyaman dibaca.',
      aboutP1: 'Ketertarikan saya pada pengembangan web dimulai sejak kelas X saat pertama kali membuat halaman profil statis. Sejak itu, saya mendalami struktur HTML semantik, tata letak responsif dengan CSS, serta logika pemrograman untuk membangun aplikasi web dan basis data.',
      aboutP2: 'Saat ini saya bersiap mengikuti Praktik Kerja Lapangan (PKL) dan terbuka untuk kolaborasi proyek perangkat lunak bersama rekan maupun mentor.',
      toolsHeading: 'Alat & Lingkungan Kerja',
      sec4Kicker: '04 / Bahasa & Teknologi IT',
      lvlAdvanced: 'Mahir',
      lvlIntermediate: 'Menengah',
      lvlBasic: 'Dasar',
      lang1Note: 'Struktur semantik, Flexbox, CSS Grid, animasi, dan desain responsif lintas perangkat.',
      lang2Note: 'Manipulasi DOM, manajemen event, Fetch API, dan penyimpanan lokal browser.',
      lang3Note: 'Pemrosesan formulir, autentikasi sesi, dan logika backend aplikasi web.',
      lang4Note: 'Perancangan relasi tabel, kueri CRUD, dan integrasi basis data dengan web.',
      lang5Note: 'Algoritma dasar, struktur data, dan pemrograman berorientasi objek (PBO).',
      sec5Kicker: '05 / Kontak',
      contactTitle: 'Diskusi proyek atau kesempatan PKL?',
      contactDesc: 'Klik kartu di bawah untuk membalik dan melihat info kontak cepat, atau kirim pesan lewat formulir di samping.',
      cardFlipFront: 'Klik untuk balik &#8635;',
      cardFlipBack: 'Balik &#8634;',
      cardBackRole: 'Siswa RPL · SMK Madinatulquran',
      copyEmailPrefix: 'Salin Email · ',
      copyEmailSuccess: 'Email tersalin!',
      formNameLabel: 'Nama',
      formNamePlaceholder: 'Nama pengirim',
      formMsgLabel: 'Pesan',
      formMsgPlaceholder: 'Tulis pesan...',
      formSubmit: 'Kirim Pesan',
      footerCopy: 'Farhan · Portofolio Siswa'
    },
    en: {
      pageTitle: 'Portfolio — Farhan',
      navProjects: 'Projects',
      navAwards: 'Awards',
      navAbout: 'About',
      navSkills: 'IT Skills',
      navContact: 'Contact',
      availability: 'Open for collaboration & internship',
      heroEyebrow: 'Vocational High School · Software Engineering (RPL)',
      heroTitle: 'Designing and building <em>clean</em> and <em>functional</em> websites.',
      heroDesc: 'I am Farhan, a 10th-grade Software Engineering student at SMK Madinatulquran. My main focus is web interface development using HTML, CSS, JavaScript, and more.',
      btnProjects: 'View Projects',
      btnContact: 'Contact Me',
      metaSchoolLabel: 'School',
      metaFocusLabel: 'Focus',
      metaBatchLabel: 'Batch',
      cardOrgTag: 'STUDENT ID CARD',
      cardRole: 'X - SOFTWARE ENGINEERING',
      cardYearLabel: 'ACADEMIC YEAR',
      lanyardHint: 'Drag the card to swing it',
      sec1Kicker: '01 / Selected Projects',
      sec1Title: 'Works I have built',
      sec1Sub: 'A collection of vocational practical assignments and self-paced exercises. Click any image for full preview.',
      filterAll: 'All',
      filterWeb: 'Website',
      filterApp: 'JS Apps',
      filterUi: 'UI Design',
      proj1Meta: 'Mosque Clock · 2024',
      proj1Title: 'Time & Prayer Schedule Info',
      proj1Desc: 'A real-time clock and Islamic prayer schedule information website across Indonesia.',
      proj2Meta: 'AgriSmart · 2026',
      proj2Title: 'Smart Garden & Indicators',
      proj2Desc: 'A web application to log harvest yields, garden watering schedules, and a smart plant calculator.',
      proj3Meta: 'Class Project · 2025',
      proj3Title: 'Online Top-Up Catalog',
      proj3Desc: 'A clean search interface for your favorite in-game currencies.',
      proj4Meta: 'Coming Soon',
      proj4Title: 'Coming Soon',
      proj4Desc: 'The next project is currently under development.',
      projDetail: 'Project details',
      sec2Kicker: '02 / Awards & Certificates',
      sec2Title: 'Achievements & certifications',
      sec2Sub: 'Documentation of honors and programming course completion certificates.',
      award1Pill: 'Certificate',
      award1Title: 'Learn Basic Web Programming',
      award1Issuer: 'Dicoding Indonesia',
      award1Desc: 'Completed coursework and final project building semantic web pages using HTML, CSS, and Flexbox.',
      award2Pill: 'Certification',
      award2Title: 'Google Play Store Listing Certificate',
      award2Desc: 'Completed the Google Play Store Listing Certificate program by Google Play Academy, focusing on app store page optimization to boost visibility and download conversions.',
      award3Pill: 'Certificate',
      award3Title: 'Learn Basic JavaScript Programming',
      award3Issuer: 'Dicoding Indonesia',
      award3Desc: 'Completed coursework and final submission in JavaScript programming.',
      sec3Kicker: '03 / About Me',
      sec3Title: 'Writing clean code with readable and thoughtful layouts.',
      aboutP1: 'My interest in web development began in 10th grade when I built my first static profile page. Since then, I have explored semantic HTML structures, responsive CSS layouts, and programming logic to build web apps and databases.',
      aboutP2: 'Currently, I am preparing for my Industrial Internship (PKL) and am open to collaborating on software projects with peers and mentors.',
      toolsHeading: 'Tools & Environment',
      sec4Kicker: '04 / IT Languages & Technologies',
      lvlAdvanced: 'Proficient',
      lvlIntermediate: 'Intermediate',
      lvlBasic: 'Basic',
      lang1Note: 'Semantic structure, Flexbox, CSS Grid, animations, and cross-device responsive design.',
      lang2Note: 'DOM manipulation, event handling, Fetch API, and browser local storage.',
      lang3Note: 'Form processing, session authentication, and web application backend logic.',
      lang4Note: 'Table relationship design, CRUD queries, and database integration with the web.',
      lang5Note: 'Core algorithms, data structures, and object-oriented programming (OOP).',
      sec5Kicker: '05 / Contact',
      contactTitle: 'Discuss a project or internship opportunity?',
      contactDesc: 'Click the card below to flip it for quick contact info, or send a message using the form beside it.',
      cardFlipFront: 'Click to flip &#8635;',
      cardFlipBack: 'Flip &#8634;',
      cardBackRole: 'Software Eng. Student · SMK Madinatulquran',
      copyEmailPrefix: 'Copy Email · ',
      copyEmailSuccess: 'Email copied!',
      formNameLabel: 'Name',
      formNamePlaceholder: 'Your name',
      formMsgLabel: 'Message',
      formMsgPlaceholder: 'Write your message...',
      formSubmit: 'Send Message',
      footerCopy: 'Farhan · Student Portfolio'
    }
  };

  let currentLang = localStorage.getItem('portfolio-lang') || 'id';
  const langToggleBtn = document.getElementById('langToggle');
  const langLabelEl = document.getElementById('langLabel');
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');
  const targetEmail = copyBtn ? copyBtn.getAttribute('data-email') : 'farhan.siswa@email.com';

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.id;
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    document.title = dict.pageTitle;
    if (langLabelEl) langLabelEl.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    if (copyText) {
      copyText.textContent = `${dict.copyEmailPrefix}${targetEmail}`;
    }

    localStorage.setItem('portfolio-lang', lang);
  }

  applyLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'id' ? 'en' : 'id';
      applyLanguage(nextLang);
    });
  }

  /* =========================================================
     3. FILTER KATEGORI PROYEK
  ========================================================= */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* =========================================================
     4. LIGHTBOX MODAL (PERBESAR GAMBAR)
  ========================================================= */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');

  const closeLightbox = () => {
    if (lightboxModal) lightboxModal.hidden = true;
  };

  document.querySelectorAll('.zoomable-img').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightboxModal || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = img.alt;
      lightboxModal.hidden = false;
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* =========================================================
     5. FOOTER, SALIN EMAIL & FORMULIR KONTAK
  ========================================================= */
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', async () => {
      const dict = translations[currentLang] || translations.id;
      try {
        await navigator.clipboard.writeText(targetEmail);
        copyText.textContent = dict.copyEmailSuccess;
        setTimeout(() => {
          const latestDict = translations[currentLang] || translations.id;
          copyText.textContent = `${latestDict.copyEmailPrefix}${targetEmail}`;
        }, 2400);
      } catch {
        window.location.href = `mailto:${targetEmail}`;
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const message = document.getElementById('senderMessage').value.trim();
      const subject = encodeURIComponent(`Pesan untuk Farhan dari ${name}`);
      const body = encodeURIComponent(`Halo Farhan,\n\n${message}\n\nSalam,\n${name}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    });
  }

  /* =========================================================
     6. KARTU MEMBER BOLAK-BALIK (3D FLIP CARD)
  ========================================================= */
  const memberFlipCard = document.getElementById('memberFlipCard');
  if (memberFlipCard) {
    const toggleFlip = () => {
      const flipped = memberFlipCard.classList.toggle('is-flipped');
      memberFlipCard.setAttribute('aria-pressed', String(flipped));
    };

    memberFlipCard.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      toggleFlip();
    });

    memberFlipCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });

    memberFlipCard.addEventListener('pointermove', (e) => {
      const rect = memberFlipCard.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      memberFlipCard.style.setProperty('--m-glare-x', `${x.toFixed(1)}%`);
      memberFlipCard.style.setProperty('--m-glare-y', `${y.toFixed(1)}%`);
    });
  }

  /* =========================================================
     7. EFEK CAHAYA & FISIKA KARTU PELAJAR
  ========================================================= */
  let targetMouseX = window.innerWidth * 0.5;
  let targetMouseY = window.innerHeight * 0.3;
  let currentMouseX = targetMouseX;
  let currentMouseY = targetMouseY;

  window.addEventListener('pointermove', (e) => {
    targetMouseX = e.clientX;
    targetMouseY = e.clientY;
  }, { passive: true });

  const stage = document.getElementById('lanyardStage');
  const badgeRig = document.getElementById('badgeRig');
  const idCard = document.getElementById('idCard');
  const cardGlare = document.getElementById('cardGlare');
  const strapFront = document.getElementById('strapFront');
  const strapBack = document.getElementById('strapBack');
  const strapShadow = document.getElementById('strapShadow');
  const strapStitch = document.getElementById('strapStitch');

  const restX = 0;
  const restY = 112;
  let posX = 0;
  let posY = restY;
  let velX = 14;
  let velY = 0;

  let tiltX = 0;
  let tiltY = 0;
  let targetTiltX = 0;
  let targetTiltY = 0;

  let isDragging = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;

  const stiffness = 0.085;
  const damping = 0.88;

  if (stage && badgeRig && idCard) {
    const onPointerDown = (e) => {
      isDragging = true;
      idCard.setPointerCapture(e.pointerId);

      const rect = stage.getBoundingClientRect();
      const pointerX = e.clientX - rect.left - rect.width / 2;
      const pointerY = e.clientY - rect.top;

      dragOffsetX = pointerX - posX;
      dragOffsetY = pointerY - posY;
      lastPointerX = pointerX;
      lastPointerY = pointerY;
      velX = 0;
      velY = 0;
    };

    const onPointerMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const pointerX = e.clientX - rect.left - rect.width / 2;
      const pointerY = e.clientY - rect.top;

      if (isDragging) {
        const nextX = Math.max(-145, Math.min(145, pointerX - dragOffsetX));
        const nextY = Math.max(58, Math.min(225, pointerY - dragOffsetY));

        velX = (pointerX - lastPointerX) * 0.65;
        velY = (pointerY - lastPointerY) * 0.65;

        posX = nextX;
        posY = nextY;
        lastPointerX = pointerX;
        lastPointerY = pointerY;
      }

      const cardRect = idCard.getBoundingClientRect();
      const relX = (e.clientX - cardRect.left) / cardRect.width - 0.5;
      const relY = (e.clientY - cardRect.top) / cardRect.height - 0.5;

      if (Math.abs(relX) <= 0.75 && Math.abs(relY) <= 0.75) {
        targetTiltY = relX * 16;
        targetTiltX = -relY * 14;
        if (cardGlare) {
          cardGlare.style.setProperty('--glare-x', `${(relX + 0.5) * 100}%`);
          cardGlare.style.setProperty('--glare-y', `${(relY + 0.5) * 100}%`);
        }
      } else {
        targetTiltX = 0;
        targetTiltY = 0;
      }
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        idCard.releasePointerCapture(e.pointerId);
      } catch {}
    };

    idCard.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    stage.addEventListener('pointerleave', () => {
      if (!isDragging) {
        targetTiltX = 0;
        targetTiltY = 0;
      }
    });

    idCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        velX += (Math.random() > 0.5 ? 1 : -1) * 18;
        velY -= 6;
      }
    });
  }

  function animate() {
    currentMouseX += (targetMouseX - currentMouseX) * 0.12;
    currentMouseY += (targetMouseY - currentMouseY) * 0.12;
    htmlEl.style.setProperty('--mouse-x', `${currentMouseX.toFixed(1)}px`);
    htmlEl.style.setProperty('--mouse-y', `${currentMouseY.toFixed(1)}px`);

    if (stage && badgeRig && idCard) {
      if (!isDragging) {
        const forceX = (restX - posX) * stiffness;
        const forceY = (restY - posY) * stiffness;

        velX = (velX + forceX) * damping;
        velY = (velY + forceY) * damping;

        posX += velX;
        posY += velY;
      }

      tiltX += (targetTiltX - tiltX) * 0.14;
      tiltY += (targetTiltY - tiltY) * 0.14;

      const swingAngle = Math.atan2(posX, posY) * (180 / Math.PI) * -0.65;

      badgeRig.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0) rotate(${swingAngle.toFixed(2)}deg)`;
      idCard.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

      const anchorX = 180;
      const anchorY = 10;
      const hookX = 180 + posX;
      const hookY = posY + 6;

      const leftTopX = anchorX - 14;
      const rightTopX = anchorX + 14;
      const ctrlX = anchorX + posX * 0.42;
      const ctrlY = anchorY + (hookY - anchorY) * 0.55;

      const backPath = `M ${rightTopX} ${anchorY} Q ${ctrlX + 6} ${ctrlY} ${hookX} ${hookY}`;
      const frontPath = `M ${leftTopX} ${anchorY} Q ${ctrlX - 6} ${ctrlY} ${hookX} ${hookY}`;
      const shadowPath = `M ${leftTopX + 4} ${anchorY + 4} Q ${ctrlX - 2} ${ctrlY + 6} ${hookX + 4} ${hookY + 4}`;

      if (strapBack) strapBack.setAttribute('d', backPath);
      if (strapFront) strapFront.setAttribute('d', frontPath);
      if (strapShadow) strapShadow.setAttribute('d', shadowPath);
      if (strapStitch) strapStitch.setAttribute('d', frontPath);
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
});