/* =====================================================
   ARVENDA PORTFOLIO — JAVASCRIPT
   ===================================================== */

/* =====================================================
   SCROLL REVEAL
   ===================================================== */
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

/* =====================================================
   NAVBAR SCROLL & PROGRESS BAR
   ===================================================== */
const navbar = document.getElementById("navbar");
const scrollProgress = document.getElementById("scrollProgress");

function updateNavbar() {
  if (navbar) {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

/* =====================================================
   MOBILE MENU
   ===================================================== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* =====================================================
   ACTIVE NAVIGATION
   ===================================================== */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((item) => {
          item.classList.remove("active");
          if (item.getAttribute("href") === `#${entry.target.id}`) {
            item.classList.add("active");
          }
        });
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach((section) => sectionObserver.observe(section));

/* =====================================================
   DARK / LIGHT MODE
   ===================================================== */
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("arven-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☾";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    themeToggle.textContent = isLight ? "☾" : "☼";
    localStorage.setItem("arven-theme", isLight ? "light" : "dark");
  });
}

/* =====================================================
   PROJECT CARD 3D TILT & DEMO LINKS
   ===================================================== */
const projectCards = document.querySelectorAll(".project-card");

if (window.matchMedia("(pointer: fine)").matches) {
  projectCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -4;
      const rotateY = ((x / rect.width) - 0.5) * 4;

      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

document.querySelectorAll(".project-card.demo").forEach((card) => {
  card.addEventListener("click", () => {
    const routes = {
      calc: "kalkulator.html",
      bmi: "bmi.html",
      gempa: "gempa.html"
    };
    const target = routes[card.dataset.app];
    if (target) location.href = target;
  });
});

/* =====================================================
   EXPERIENCE MODAL INTERACTION
   ===================================================== */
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
      "Koordinator PDD (Publikasi, Dekorasi, dan Dokumentasi) untuk kegiatan Upgrading & Internal Class."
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
      "Aplikasi GUI Python (Tkinter, SciPy, Matplotlib) & Web Portofolio interaktif."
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
      "Kompetisi Infografis & Karya Tulis Ilmiah bertema sains dan teknologi."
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
      "Produksi video dokumentasi, aftermovie kegiatan kampus, dan video edukasi fisika.",
      "Desain grafis poster, materi publikasi acara, dan tata letak presentasi."
    ]
  }
};

const modal = document.getElementById("experienceModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

function openExperienceModal(key) {
  const data = EXPERIENCE_DATA[key];
  if (!data || !modal || !modalBody) return;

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

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("experience-modal-open");
}

function closeExperienceModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("experience-modal-open");
}

document.querySelectorAll(".experience-card-custom").forEach((card) => {
  card.addEventListener("click", () => openExperienceModal(card.dataset.experience));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openExperienceModal(card.dataset.experience);
    }
  });
});

if (modalClose) modalClose.addEventListener("click", closeExperienceModal);
if (modalBackdrop) modalBackdrop.addEventListener("click", closeExperienceModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeExperienceModal();
});

/* =====================================================
   CURRENT YEAR
   ===================================================== */
const footerYear = document.getElementById("footerYear");
if (footerYear) {
  footerYear.textContent = `© ${new Date().getFullYear()}`;
}
