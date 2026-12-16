/* LOADER */
window.addEventListener("load", () => {
  setTimeout(() => {
    const l = document.getElementById("loader");
    l.style.opacity = "0";
    startReveal();
    setTimeout(() => (l.style.display = "none"), 500);
  }, 400);
});

/* HIỆU ỨNG KHI LƯỚT: phần tử hiện dần khi vào khung nhìn, chạy lại khi lướt qua lần nữa */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.classList.add("in");
    // Đang chạy hiệu ứng thì giữ nguyên, tránh nhấp nháy khi phần tử nằm ngay mép màn hình
    else if (!target.getAnimations().length) target.classList.remove("in");
  });
});
let revealStarted = false;
function addReveal(selector, effect) {
  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add("reveal");
    if (effect) el.classList.add(effect);
    el.style.setProperty("--i", [...el.parentElement.children].indexOf(el));
    if (revealStarted) revealObserver.observe(el);
  });
}
function startReveal() {
  revealStarted = true;
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}
addReveal(".section-header");
addReveal(".about-grid > :first-child, .resume-col:first-child > *", "from-left");
addReveal(".about-grid > :last-child, .resume-col:last-child > *", "from-right");
addReveal(".skill-col > *, .contact-form > *, .pagination");

/* Nút bên phải dùng được bằng bàn phím (Enter/Space) */
document
  .querySelectorAll('#right-panel [role="button"]')
  .forEach((el) =>
    el.addEventListener("keydown", (e) => {
      if (e.target !== el || (e.key !== "Enter" && e.key !== " ")) return;
      e.preventDefault();
      el.click();
    }),
  );

/* Bảng màu: chạm để mở/đóng (màn cảm ứng không có hover) */
const colorPicker = document.getElementById("color-picker");
colorPicker.addEventListener("click", (e) => {
  if (!e.target.closest("#color-options")) colorPicker.classList.toggle("open");
});
document.addEventListener("click", (e) => {
  if (!colorPicker.contains(e.target)) colorPicker.classList.remove("open");
});

/* THEME */
const savedMode = localStorage.getItem("mode") || "light";
document.body.className = savedMode;
const modeBtn = document.getElementById("mode-btn");
modeBtn.addEventListener("animationend", () => modeBtn.classList.remove("pop"));
modeBtn.addEventListener("click", () => {
  modeBtn.classList.add("pop");
  const next = document.body.classList.contains("light") ? "dark" : "light";
  document.body.className = next;
  localStorage.setItem("mode", next);
});

/* CAL AGE */
const ageField = document.getElementById("age-field");
const birthDate = new Date("2001-12-13");
function updateAge() {
  const now = new Date();
  let age = now.getFullYear() - birthDate.getFullYear();
  const m = now.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birthDate.getDate())) age--;
  ageField.textContent = age;
}
updateAge();
setInterval(updateAge, 1000 * 60 * 60 * 24);

/* ACCENT */
const COLORS = {
  orange: "#82b01e",
  pink: "#ff748b",
  purple: "#b267e0",
  green: "#42b9bc",
};
const savedColor = localStorage.getItem("accent") || "orange";
setAccent(savedColor);
document.querySelectorAll(".color-dot").forEach((dot) => {
  dot.classList.toggle("active", dot.dataset.color === savedColor);
  dot.addEventListener("click", () => {
    setAccent(dot.dataset.color);
    localStorage.setItem("accent", dot.dataset.color);
    document
      .querySelectorAll(".color-dot")
      .forEach((d) => d.classList.toggle("active", d === dot));
  });
});
function setAccent(n) {
  document.documentElement.style.setProperty(
    "--accent",
    COLORS[n] || COLORS.orange,
  );
}

/* MOBILE MENU */
const sidebar = document.getElementById("sidebar");
document
  .getElementById("menu-toggle")
  .addEventListener("click", () => sidebar.classList.toggle("open"));
document.addEventListener("click", (e) => {
  if (
    !sidebar.contains(e.target) &&
    !document.getElementById("menu-toggle").contains(e.target)
  )
    sidebar.classList.remove("open");
});

/* NAV ACTIVE */
const mainEl = document.getElementById("main");
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("#nav-links li");
mainEl.addEventListener("scroll", () => {
  let cur = 0;
  sections.forEach((s, i) => {
    if (mainEl.scrollTop >= s.offsetTop - 80) cur = i;
  });
  navItems.forEach((li, i) => li.classList.toggle("active", i === cur));
});
navItems.forEach((li) => {
  li.querySelector("a").addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelector(e.target.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
    sidebar.classList.remove("open");
    navItems.forEach((l) => l.classList.remove("active"));
    li.classList.add("active");
  });
});

/* ── PROJECTS DATA ── */
const PROJECTS = [
  {
    name: "Finance Tracker V2 (In Progress)",
    overview:
      "Personal and family finance app covering wallets, debts, goals, reminders, household items and price tracking. The demo video and screenshots use sample data.",
    system: "Monolithic",
    role: "Solo project",
    date: "06/2026 — ongoing",
    skills: [
      "React 19",
      "TypeScript",
      "Spring Boot 3",
      "PostgreSQL",
      "Tailwind CSS",
      "TanStack Query",
      "Gemini API",
      "PayOS",
      "Docker",
      "GitHub Actions",
    ],
    features: [
      "AI quick entry: type a short note such as \"cà phê 85k\" to pre-fill a transaction (Gemini API, in progress)",
      "Category-based goals, pinned to the home page, shown as a progress ring or a climbing sloth",
      "Income and spending analytics by day, month and category with Recharts",
      "Recurring reminders for rent, bills, debt payments and insurance",
      "Household items organized in groups, with expiry and restock alerts",
      "Product price tracking compared with the 90-day low",
      "Free/Plus/Premium plans with PayOS payments and signature-verified webhooks",
      "Bento interface with 5 themes, light/dark mode, Vietnamese and English",
      "Testing: JUnit 5 (BE) · Vitest (FE), run by GitHub Actions CI",
    ],
    img: "./images/finance-tracker/dashboard.webp",
    video: "./videos/finance-tracker-demo.webm",
    gallery: [
      { src: "./images/finance-tracker/dashboard.webp", alt: "Dashboard" },
      { src: "./images/finance-tracker/ai-quick-entry.webp", alt: "AI quick entry" },
      { src: "./images/finance-tracker/analytics.webp", alt: "Analytics" },
      { src: "./images/finance-tracker/goals.webp", alt: "Goals" },
      { src: "./images/finance-tracker/household.webp", alt: "Household items" },
      { src: "./images/finance-tracker/price-tracker.webp", alt: "Price tracker" },
      { src: "./images/finance-tracker/reminders.webp", alt: "Reminders" },
      { src: "./images/finance-tracker/dark-mode.webp", alt: "Dark mode" },
    ],
    code: "https://github.com/diepAu13122001/finance-tracker",
  },
  {
    name: "Finance Tracker SaaS",
    overview:
      "Personal finance app with 3 plans (Free/Plus/Premium), income and spending charts, and plan gating with Spring AOP.",
    system: "Monolithic",
    role: "Solo project",
    date: "03/2026 - 05/2026",
    skills: [
      "React 19",
      "TypeScript",
      "Spring Boot 3",
      "PostgreSQL",
      "Docker",
      "Railway",
      "Vercel",
      "JWT",
    ],
    features: [
      "JWT auth with planId embedded in the token — no DB query per request",
      "3 plans (Free/Plus/Premium): @RequiresPlan AOP (BE) + PlanGate component (FE)",
      "Transaction CRUD with a 50/month limit on Free, enforced in the service layer",
      "Summary and chart API: filter by month/quarter/year, visualized with Recharts",
      "CI/CD: GitHub Actions → Railway (BE) + Vercel (FE)",
      "Unit tests: JUnit 5 + Mockito (BE) · Vitest (FE)",
    ],
    img: "./images/finance_tracker_v1.png",
    demo: "https://youtu.be/Q93rZEAsXcY",
    demoLabel: "Demo Video",
    code: "https://github.com/diepAu13122001/finance-tracker",
  },
  {
    name: "Personal Portfolio Macaron",
    overview:
      "Portfolio site introducing myself, my skills and projects — built with plain HTML, CSS and JavaScript.",
    system: "Static site",
    role: "Solo project",
    date: "2024",
    skills: ["HTML", "CSS", "JavaScript", "GitHub Pages", "Web3Forms"],
    features: [
      "Responsive design: desktop + mobile",
      "Dark / Light mode + accent color picker",
      "Vietnamese / English language switch",
      "Scroll animations that respect the reduced-motion setting",
      "Project detail popup with video and image gallery",
      "Contact form integrated with Web3Forms",
      "Deployed on GitHub Pages",
    ],
    img: "./images/portfolio/light.webp",
    gallery: [
      { src: "./images/portfolio/light.webp", alt: "Light theme" },
      { src: "./images/portfolio/dark-vi.webp", alt: "Vietnamese version, dark mode" },
      { src: "./images/portfolio/resume.webp", alt: "Experience and certification" },
      { src: "./images/portfolio/mobile.webp", alt: "Mobile layout" },
    ],
    demo: "https://diepau13122001.github.io/Portfolio-macarons",
    code: "https://github.com/diepAu13122001/Portfolio-macarons",
  },
  {
    name: "Workout Tracker",
    overview:
      "Workout tracker that suggests YouTube videos suited to weight-loss or muscle-gain goals.",
    system: "Monolithic",
    role: "Solo project",
    date: "2024",
    skills: ["HTML", "CSS", "JavaScript", "YouTube API", "Bootstrap"],
    features: [
      "Builds personalized workout lists based on goals",
      "Loads workout videos through the YouTube Data API",
      "Saves profile and progress to localStorage",
      "Exercise search and sorting algorithms",
    ],
    img: "./images/workout.webp",
    demo: "https://diepAu13122001.github.io/Workout_Web",
    code: "https://github.com/diepAu13122001/Workout_Web",
  },
];

/* ── PAGINATION ── */
const PER_PAGE = 4;
let currentPage = 0;
const totalPages = Math.ceil(PROJECTS.length / PER_PAGE);
const listEl = document.getElementById("project-list");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const dotsEl = document.getElementById("page-dots");
const infoEl = document.getElementById("page-info");

for (let i = 0; i < totalPages; i++) {
  const d = document.createElement("button");
  d.className = "page-btn" + (i === 0 ? " active" : "");
  d.textContent = i + 1;
  d.addEventListener("click", () => goToPage(i));
  dotsEl.appendChild(d);
}

function renderPage(page) {
  const slice = PROJECTS.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  listEl.innerHTML = "";
  slice.forEach((proj) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <div class="card-img-wrap">
        <img class="card-img" src="${proj.img}" alt="${t(proj.name)}" loading="lazy"/>
        <div class="card-tags">${proj.skills
          .slice(0, 4)
          .map((s) => `<div class="tag">${s}</div>`)
          .join("")}</div>
      </div>
      <div class="card-info">
        <div class="card-name">${t(proj.name)}</div>
        <div class="card-desc">${t(proj.overview)}</div>
      </div>`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", t(proj.name));
    card.addEventListener("click", () => openPopup(proj));
    card.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      openPopup(proj);
    });
    listEl.appendChild(card);
  });
  addReveal("#project-list > .project-card", "zoom");
  prevBtn.disabled = page === 0;
  nextBtn.disabled = page === totalPages - 1;
  const start = page * PER_PAGE;
  infoEl.textContent = `${start + 1}–${Math.min(start + PER_PAGE, PROJECTS.length)} / ${PROJECTS.length}`;
  dotsEl
    .querySelectorAll(".page-btn")
    .forEach((b, i) => b.classList.toggle("active", i === page));
}
function goToPage(page) {
  currentPage = page;
  renderPage(page);
}
prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
renderPage(0);
// Chỉ có một trang thì không cần nút phân trang
document.querySelector(".pagination").classList.toggle("hide", totalPages < 2);

/* POPUP */
const overlay = document.getElementById("popup-overlay");
const closeBtn = document.getElementById("popup-close");
const popupBox = document.getElementById("popup-box");
const popupImg = document.getElementById("popup-img");
const popupVideo = document.getElementById("popup-video");
const popupThumbs = document.getElementById("popup-thumbs");

function showMedia(item, thumb) {
  popupVideo.pause();
  popupVideo.classList.toggle("hide", !item.video);
  popupImg.classList.toggle("hide", !!item.video);
  if (!item.video) {
    popupImg.src = item.src;
    popupImg.alt = t(item.alt);
  }
  popupThumbs
    .querySelectorAll("button")
    .forEach((b) => b.classList.toggle("active", b === thumb));
}

/* Dự án có video/nhiều ảnh thì hiện dải thumbnail, còn lại chỉ hiện một ảnh */
function renderMedia(proj) {
  const items = [
    ...(proj.video ? [{ video: true, src: proj.img, alt: "Demo Video" }] : []),
    ...(proj.gallery || [{ src: proj.img, alt: proj.name }]),
  ];
  const hasGallery = items.length > 1;
  popupBox.classList.toggle("has-gallery", hasGallery);
  popupThumbs.classList.toggle("hide", !hasGallery);
  popupThumbs.innerHTML = "";
  if (proj.video) {
    popupVideo.poster = proj.img;
    popupVideo.src = proj.video;
  } else {
    popupVideo.removeAttribute("src");
  }
  items.forEach((item) => {
    const b = document.createElement("button");
    b.type = "button";
    b.title = t(item.alt);
    b.setAttribute("aria-label", t(item.alt));
    b.innerHTML = `<img src="${item.src}" alt="" loading="lazy"/>${item.video ? '<i class="fa fa-play"></i>' : ""}`;
    b.addEventListener("click", () => showMedia(item, b));
    popupThumbs.appendChild(b);
  });
  showMedia(items[0], popupThumbs.firstChild);
}

let focusBeforePopup = null;
function openPopup(proj) {
  focusBeforePopup = document.activeElement;
  renderMedia(proj);
  document.getElementById("popup-title").textContent = t(proj.name);
  document.getElementById("popup-date").textContent = t(proj.date);
  document.getElementById("popup-overview").textContent = t(proj.overview);
  document.getElementById("popup-system").textContent = t(proj.system);
  document.getElementById("popup-role").textContent = t(proj.role);
  document.getElementById("popup-skills").innerHTML = proj.skills
    .map((s) => `<div class="tag">${s}</div>`)
    .join("");
  document.getElementById("popup-features").innerHTML = proj.features
    .map((f) => `<li>${t(f)}</li>`)
    .join("");
  const demoLink = document.getElementById("popup-demo");
  demoLink.style.display = proj.demo ? "inline-flex" : "none";
  if (proj.demo) demoLink.href = proj.demo;
  document.getElementById("popup-demo-label").textContent =
    t(proj.demoLabel || "Live Demo");
  document.getElementById("popup-code").href = proj.code;
  overlay.classList.remove("hide");
  document.body.style.overflow = "hidden";
  document.getElementById("popup-right").scrollTop = 0;
  popupBox.scrollTop = 0;
  popupBox.focus();
}
function closePopup() {
  if (overlay.classList.contains("hide")) return;
  popupVideo.pause();
  overlay.classList.add("hide");
  document.body.style.overflow = "";
  focusBeforePopup?.focus({ preventScroll: true });
}
closeBtn.addEventListener("click", closePopup);
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) closePopup();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePopup();
    sidebar.classList.remove("open");
    colorPicker.classList.remove("open");
  }
  // Giữ phím Tab trong popup khi đang mở
  if (e.key === "Tab" && !overlay.classList.contains("hide")) {
    const items = [...popupBox.querySelectorAll("button, a, video")].filter(
      (el) => el.offsetParent,
    );
    const first = items[0];
    const last = items[items.length - 1];
    const now = document.activeElement;
    if (e.shiftKey && (now === first || now === popupBox)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && now === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* CONTACT: chỉ báo khi form hợp lệ và thật sự được gửi */
document
  .querySelector(".contact-form")
  .addEventListener("submit", () => alert(t("Sending your message...")));
