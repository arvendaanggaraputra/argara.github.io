/* ==========================================================================
   ARVENDA PORTFOLIO — MAIN SCRIPT
   ========================================================================== */

/* ==========================================================================
   1. SCROLL REVEAL ANIMATION
   ========================================================================== */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

/* ==========================================================================
   2. NAVBAR SCROLL & PROGRESS BAR
   ========================================================================== */
const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scrollProgress");

function updateNavbar() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }

  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
  }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

/* ==========================================================================
   3. MOBILE NAVIGATION & ACTIVE SECTION LINK
   ========================================================================== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((item) => {
          const isMatch = item.getAttribute("href") === `#${entry.target.id}`;
          item.classList.toggle("active", isMatch);
        });
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach((section) => sectionObserver.observe(section));

/* ==========================================================================
   4. THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================================== */
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("arven-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☾";
  }

  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light");
    themeToggle.textContent = isLight ? "☾" : "☼";
    localStorage.setItem("arven-theme", isLight ? "light" : "dark");
  });
}

/* ==========================================================================
   5. MODAL CONTROLLER (ABOUT ME & EXPERIENCE)
   ========================================================================== */
function openModal(modalElement) {
  if (!modalElement) return;
  const dialogBox = modalElement.querySelector(".experience-modal-box");
  if (dialogBox) dialogBox.scrollTop = 0;

  modalElement.classList.add("open");
  modalElement.setAttribute("aria-hidden", "false");
  document.body.classList.add("experience-modal-open");
}

function closeModal(modalElement) {
  if (!modalElement) return;
  modalElement.classList.remove("open");
  modalElement.setAttribute("aria-hidden", "true");

  if (!document.querySelector(".experience-modal.open")) {
    document.body.classList.remove("experience-modal-open");
  }
}

/* --- About Me Modal --- */
const openAboutModalBtn = document.getElementById("openAboutModal");
const aboutModal = document.getElementById("aboutModal");
const aboutModalClose = document.getElementById("aboutModalClose");
const aboutModalBackdrop = document.getElementById("aboutModalBackdrop");

if (openAboutModalBtn) {
  openAboutModalBtn.addEventListener("click", () => openModal(aboutModal));
}
if (aboutModalClose) {
  aboutModalClose.addEventListener("click", () => closeModal(aboutModal));
}
if (aboutModalBackdrop) {
  aboutModalBackdrop.addEventListener("click", () => closeModal(aboutModal));
}

/* --- Experience Modal --- */
const EXPERIENCE_DATA = {
  organization: {
    num: "01 / 2025 — NOW",
    symbol: "◌",
    category: "ORGANIZATION",
    title: "Organisasi yang Saya Ikuti",
    desc: "Aktif mengembangkan kapasitas kepemimpinan, keilmuan, dan jaringan kolaborasi mahasiswa di lingkungan FPMIPA Universitas Pendidikan Indonesia.",
    items: [
      "Rumah Prestasi FPMIPA UPI — Pengembangan minat riset dan kompetisi ilmiah mahasiswa.",
      "HMF FPMIPA UPI — Keterlibatan dalam kegiatan kaderisasi, kominfo, dan pengembangan himpunan.",
      "25Journalism — Publikasi dan dokumentasi jurnalistik kegiatan mahasiswa."
    ]
  },
  committee: {
    num: "02 / 2026",
    symbol: "+",
    category: "COMMITTEE",
    title: "Organisasi Kepanitiaan",
    desc: "Berperan langsung dalam perencanaan, koordinasi teknis, kedisiplinan, hingga dokumentasi visual berbagai agenda kemahasiswaan.",
    items: [
      "Musyawarah Mahasiswa HMF FPMIPA UPI 2026 — Divisi Kesekretariatan (notulensi, konsideran, dan laporan evaluasi).",
      "Rangkaian Kaderisasi HMF FPMIPA UPI 2026 — Divisi Komisi Disiplin (Komdis) & Logistik.",
      "Koordinator PDD (Publikasi, Dekorasi, dan Dokumentasi) untuk kegiatan Upgrading & Internal Class serta Upgrading & Makrab UPI Generation."
    ]
  },
  technical: {
    num: "03 / 2025 — NOW",
    symbol: "⌘",
    category: "TECHNICAL",
    title: "Proyek Praktik & Teknis",
    desc: "Menjembatani konsep fisika teoretis ke dalam purwarupa perangkat keras, simulasi numerik, dan aplikasi perangkat lunak.",
    items: [
      "Prototipe Otomasi Saklar Lampu AC 220V berbasis sensor inframerah (IR), transistor 2N2222, dan modul relay.",
      "Simulasi Mekanika Analitik (Double Atwood Machine) menggunakan Wolfram Mathematica.",
      "Pengembangan aplikasi Android LABORA (AI Experimental Physics Assistant) & aplikasi GUI Python."
    ]
  },
  awards: {
    num: "04 / 2025 — NOW",
    symbol: "◆",
    category: "ACHIEVEMENTS",
    title: "Penghargaan & Kompetisi",
    desc: "Berpartisipasi dalam kompetisi gagasan ilmiah, karya tulis, dan pengembangan teknologi tingkat universitas maupun nasional.",
    items: [
      "Proposal PKM-GFT (NIMBUS) — Gagasan sistem pemanen air atmosferik hemat energi berbasis MOF.",
      "Proposal PKM-KC — Konsep fotobioreaktor mikroalga berbasis IoT untuk konversi karbon.",
      "Kompetisi Infografis DIMAS-TI 2025 (Education 5.0) & Karya Tulis Ilmiah bertema sains."
    ]
  },
  digital: {
    num: "05 / 2025 — NOW",
    symbol: "▶",
    category: "DIGITAL CREATIVE",
    title: "Konten & Karya Digital",
    desc: "Memadukan visualisasi desain, videografi, dan penceritaan analitis untuk mempopulerkan sains dan dokumentasi acara.",
    items: [
      "Kanal YouTube Edukasi Sains & Teknologi (@Fiict-Ion).",
      "Produksi video dokumentasi, aftermovie Pasosore 2025, serta video edukasi fisika tuas & torsi di Museum Puspa Iptek Sundial.",
      "Desain grafis poster, materi publikasi acara, dan tata letak presentasi."
    ]
  },
  research: {
    num: "06 / 2025 — NOW",
    symbol: "∑",
    category: "RESEARCH & PAPERS",
    title: "Riset & Karya Ilmiah",
    desc: "Menyusun kajian ilmiah berbasis analisis data empiris, pemodelan machine learning, dan metode statistik kuantitatif.",
    items: [
      "Klasifikasi zona rawan gempa Sesar Lembang (Jawa Barat) menggunakan model K-Nearest Neighbors (KNN) dan jarak Haversine pada data seismik USGS.",
      "Penelitian survei kuantitatif (108 responden, analisis JASP) untuk penyusunan artikel ilmiah terakreditasi.",
      "Penulisan artikel ilmiah kolaboratif dan laporan eksperimen fisika dasar maupun fisika modern."
    ]
  },
  academic: {
    num: "07 / 2025 — NOW",
    symbol: "✦",
    category: "ACADEMIC ROLES & CERTIFICATIONS",
    title: "Peran Akademik & Sertifikasi",
    desc: "Mengemban tanggung jawab koordinasi akademik di tingkat kelas serta memperluas kompetensi teknologi lintas semester.",
    items: [
      "Penanggung Jawab (PJ) Mata Kuliah Teknologi Informasi dan Komunikasi (TIK) FPMIPA UPI — mengoordinasikan jadwal dan proyek akhir kelas bersama dosen pengampu.",
      "Sertifikasi Gemini University Student (Skor 92%, Februari 2026).",
      "Mengambil mata kuliah lintas semester (Otomasi Kendali) untuk menghubungkan praktik mikrokontroler dengan teori sistem kendali."
    ]
  }
};

const experienceModal = document.getElementById("experienceModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

function openExperienceModal(key) {
  const data = EXPERIENCE_DATA[key];
  if (!data || !experienceModal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-number">${data.num}</div>
    <div class="modal-symbol">${data.symbol}</div>
    <span class="modal-category">${data.category}</span>
    <h3 id="modalTitle">${data.title}</h3>
    <p class="modal-description">${data.desc}</p>
    <div class="modal-section">
      <div class="modal-section-title">HIGHLIGHT &amp; KONTRIBUSI</div>
      <ul class="modal-list">
        ${data.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </div>
  `;

  openModal(experienceModal);
}

document.querySelectorAll(".experience-card-custom").forEach((card) => {
  card.addEventListener("click", () => openExperienceModal(card.dataset.experience));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openExperienceModal(card.dataset.experience);
    }
  });
});

if (modalClose) {
  modalClose.addEventListener("click", () => closeModal(experienceModal));
}
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", () => closeModal(experienceModal));
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal(experienceModal);
    closeModal(aboutModal);
  }
});

/* ==========================================================================
   6. PROJECT CARDS (3D TILT & INTERACTIVE ROUTES)
   ========================================================================== */
const projectCards = document.querySelectorAll(".project-card");

if (window.matchMedia("(pointer: fine)").matches) {
  projectCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = (y / rect.height - 0.5) * -4;
      const rotateY = (x / rect.width - 0.5) * 4;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

document.querySelectorAll(".project-card.demo[data-app]").forEach((card) => {
  card.addEventListener("click", () => {
    const routes = {
      calc: "kalkulator.html",
      bmi: "bmi.html",
      gempa: "gempa.html"
    };
    const target = routes[card.dataset.app];
    if (target) window.location.href = target;
  });
});

/* ==========================================================================
   7. ACADEMIC SCHEDULE (TABS & SKS SUMMARY)
   ========================================================================== */
const SCHEDULE_DATA = [
  {
    day: "Senin",
    classes: [
      {
        time: "13:00 - 14:40",
        course: "Fisika Modern",
        sks: 2,
        sessionNote: "Sesi 1/2 · Total 4 SKS",
        lecturer: "Dr. Judhistira Aria Utama, M.Si.",
        roomCode: "Ruang Kelas S -305 · 04.4A.03.019",
        building: "Gedung JICA FPMIPA A Lt. 3"
      }
    ]
  },
  {
    day: "Selasa",
    classes: [
      {
        time: "10:20 - 12:00",
        course: "Fisika Bencana Alam",
        sks: 2,
        sessionNote: "",
        lecturer: "Dr. Mimin Iryanti, S.Si., M.Si.",
        roomCode: "Lab Fisika Material N 318 · 04.4A.03.010",
        building: "Gedung JICA FPMIPA A Lt. 3"
      },
      {
        time: "13:00 - 15:30",
        course: "Elektronika Analog",
        sks: 3,
        sessionNote: "",
        lecturer: "Dr. Ahmad Aminudin, M.Si.",
        roomCode: "Lab Elektronika N 305 · 04.4A.03.007",
        building: "Gedung JICA FPMIPA A Lt. 3"
      }
    ]
  },
  {
    day: "Rabu",
    classes: [
      {
        time: "07:00 - 08:40",
        course: "Olahraga dan Kebugaran",
        sks: 2,
        sessionNote: "",
        lecturer: "Finaldhi Palgunadhi, M.Pd.",
        roomCode: "Gymnasium Praktik LT.2 NO. 1 · 06.4C.02.001",
        building: "Gymnasium Lt. 2"
      },
      {
        time: "13:00 - 14:40",
        course: "Teknologi Informasi dan Komunikasi",
        sks: 2,
        sessionNote: "",
        lecturer: "Nanang Dwi Ardi, S.Si., M.T.",
        roomCode: "Ruang Kuliah FPMIPA (E - 405) · 04.4A.04.023",
        building: "Gedung JICA FPMIPA A Lt. 4"
      }
    ]
  },
  {
    day: "Kamis",
    classes: [
      {
        time: "08:40 - 10:20",
        course: "Mekanika",
        sks: 2,
        sessionNote: "Sesi 1/2 · Total 4 SKS",
        lecturer: "Dr. Selly Feranie, M.Si.",
        roomCode: "Ruang Kelas C - 302 · 04.4C.03.002",
        building: "FPMIPA C Lt. 3"
      },
      {
        time: "10:20 - 12:00",
        course: "Fisika Modern",
        sks: 2,
        sessionNote: "Sesi 2/2 · Total 4 SKS",
        lecturer: "Dr. Judhistira Aria Utama, M.Si.",
        roomCode: "Lab Bumi Antariksa N 220 · 04.4A.02.016",
        building: "Gedung JICA FPMIPA A Lt. 2"
      },
      {
        time: "13:00 - 15:30",
        course: "Matematika Fisika II",
        sks: 3,
        sessionNote: "",
        lecturer: "Dr. Mimin Iryanti, S.Si., M.Si.",
        roomCode: "Ruang Kelas S - 302 · 04.4A.03.022",
        building: "Gedung JICA FPMIPA A Lt. 3"
      }
    ]
  },
  {
    day: "Jumat",
    classes: [
      {
        time: "07:00 - 08:40",
        course: "Mekanika",
        sks: 2,
        sessionNote: "Sesi 2/2 · Total 4 SKS",
        lecturer: "Dr. Selly Feranie, M.Si.",
        roomCode: "Ruang Kelas S -305 · 04.4A.03.019",
        building: "Gedung JICA FPMIPA A Lt. 3"
      },
      {
        time: "08:40 - 10:20",
        course: "Landasan Pendidikan",
        sks: 2,
        sessionNote: "",
        lecturer: "Dr. Aryanti, M.Pd.",
        roomCode: "Ruang Kelas B - 304 · 04.4B.03.004",
        building: "FPMIPA B Lt. 3"
      },
      {
        time: "13:00 - 14:40",
        course: "Seminar PAI",
        sks: 2,
        sessionNote: "",
        lecturer: "Indah Sari, M.Pd.",
        roomCode: "Ruang Kelas C - 302 · 04.4C.03.002",
        building: "FPMIPA C Lt. 3"
      }
    ]
  }
];

const scheduleDaysEl = document.getElementById("scheduleDays");
const scheduleListEl = document.getElementById("scheduleList");
const scheduleMetaBarEl = document.getElementById("scheduleMetaBar");
const totalSksCountEl = document.getElementById("totalSksCount");
const totalCourseMetaEl = document.getElementById("totalCourseMeta");
const schedPrevBtn = document.getElementById("schedPrev");
const schedNextBtn = document.getElementById("schedNext");

if (scheduleDaysEl && scheduleListEl) {
  let totalSks = 0;
  let totalSessions = 0;
  const uniqueCourses = new Set();

  SCHEDULE_DATA.forEach((dayItem) => {
    dayItem.classes.forEach((courseItem) => {
      totalSks += courseItem.sks;
      totalSessions += 1;
      uniqueCourses.add(courseItem.course);
    });
  });

  if (totalSksCountEl) totalSksCountEl.textContent = String(totalSks);
  if (totalCourseMetaEl) {
    totalCourseMetaEl.textContent = `${uniqueCourses.size} Mata Kuliah · ${totalSessions} Sesi / Minggu`;
  }

  function renderSchedule(index) {
    const dayObj = SCHEDULE_DATA[index];
    if (!dayObj) return;

    const daySks = dayObj.classes.reduce((sum, item) => sum + item.sks, 0);

    scheduleDaysEl.querySelectorAll(".day-tab").forEach((btn, idx) => {
      const isSelected = idx === index;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });

    if (scheduleMetaBarEl) {
      scheduleMetaBarEl.innerHTML = `
        <span>HARI DIPILIH: <strong>${dayObj.day.toUpperCase()}</strong></span>
        <span>${dayObj.classes.length} Mata Kuliah · <strong>${daySks} SKS</strong></span>
      `;
    }

    scheduleListEl.innerHTML = dayObj.classes
      .map(
        (item) => `
          <article class="schedule-card">
            <div class="schedule-time-col">
              <span class="schedule-time">${item.time}</span>
              <div class="schedule-badges">
                <span class="schedule-sks-badge">${item.sks} SKS</span>
                ${item.sessionNote ? `<span class="schedule-session-badge">${item.sessionNote}</span>` : ""}
              </div>
            </div>
            <div class="schedule-info-col">
              <h3>${item.course}</h3>
              <div class="schedule-details">
                <div class="schedule-detail-row">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <span>${item.lecturer}</span>
                </div>
                <div class="schedule-detail-row">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span><strong class="schedule-room-code">${item.roomCode}</strong><br>${item.building}</span>
                </div>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  let isDragging = false;
  let hasDragged = false;
  let startX = 0;
  let scrollLeftStart = 0;

  SCHEDULE_DATA.forEach((dayItem, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = idx === 0 ? "day-tab active" : "day-tab";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    btn.innerHTML = `
      <span class="day-tab-name">${dayItem.day}</span>
      <span class="day-tab-count">${dayItem.classes.length} MK</span>
    `;
    btn.addEventListener("click", () => {
      if (hasDragged) return;
      renderSchedule(idx);
    });
    scheduleDaysEl.appendChild(btn);
  });

  if (schedPrevBtn) {
    schedPrevBtn.addEventListener("click", () => {
      scheduleDaysEl.scrollBy({ left: -200, behavior: "smooth" });
    });
  }

  if (schedNextBtn) {
    schedNextBtn.addEventListener("click", () => {
      scheduleDaysEl.scrollBy({ left: 200, behavior: "smooth" });
    });
  }

  scheduleDaysEl.addEventListener("mousedown", (event) => {
    isDragging = true;
    hasDragged = false;
    startX = event.pageX - scheduleDaysEl.offsetLeft;
    scrollLeftStart = scheduleDaysEl.scrollLeft;
  });

  scheduleDaysEl.addEventListener("mouseleave", () => {
    isDragging = false;
  });

  scheduleDaysEl.addEventListener("mouseup", () => {
    isDragging = false;
    setTimeout(() => {
      hasDragged = false;
    }, 0);
  });

  scheduleDaysEl.addEventListener("mousemove", (event) => {
    if (!isDragging) return;
    event.preventDefault();
    const x = event.pageX - scheduleDaysEl.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(walk) > 6) hasDragged = true;
    scheduleDaysEl.scrollLeft = scrollLeftStart - walk;
  });

  renderSchedule(0);
}

/* ==========================================================================
   8. FOOTER YEAR
   ========================================================================== */
const footerYear = document.getElementById("footerYear");
if (footerYear) {
  footerYear.textContent = `© ${new Date().getFullYear()}`;
}
