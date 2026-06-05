/**
  App Logic for RUANG TEDUH
  Developed by Antigravity
  Coding by Rahmat Dwi Kurniawan
*/

// --- 1. INITIAL & MOCK DATA SETUP ---
const MOCK_STUDENTS = [
  { name: "Ahmad Fauzi", class: "X.1", age: 15, wa: "081234567891", badges: ["badge-first-checkin", "badge-streak-3"], streak: 3 },
  { name: "Siti Rahma", class: "X.2", age: 16, wa: "089876543211", badges: ["badge-first-checkin", "badge-mindful"], streak: 1 },
  { name: "Budi Santoso", class: "X.3", age: 15, wa: "087712345678", badges: ["badge-first-checkin", "badge-mindful", "badge-positive"], streak: 5 },
  { name: "Rani Wijaya", class: "X.1", age: 16, wa: "085298765432", badges: ["badge-first-checkin"], streak: 2 }
];

const MOCK_CHECKINS = [
  // Ahmad Fauzi: 3 consecutive Tinggi scores to trigger priority!
  { studentName: "Ahmad Fauzi", date: "2026-06-03T08:00:00.000Z", score: 4.2, status: "Tinggi", answers: { q1: 1, q2: 2, q3: 4, q4: 2, q5: 5, qp1: 2, qp2: 2, qp3: 2 } },
  { studentName: "Ahmad Fauzi", date: "2026-06-04T08:00:00.000Z", score: 4.4, status: "Tinggi", answers: { q1: 1, q2: 1, q3: 5, q4: 1, q5: 5, qp1: 3, qp2: 2, qp3: 3 } },
  { studentName: "Ahmad Fauzi", date: "2026-06-05T08:00:00.000Z", score: 4.6, status: "Tinggi", answers: { q1: 1, q2: 1, q3: 5, q4: 1, q5: 5, qp1: 3, qp2: 3, qp3: 3 } },
  
  // Siti Rahma
  { studentName: "Siti Rahma", date: "2026-06-04T09:00:00.000Z", score: 3.2, status: "Sedang", answers: { q1: 3, q2: 3, q3: 3, q4: 4, q5: 3, qp1: 1, qp2: 2, qp3: 1 } },
  { studentName: "Siti Rahma", date: "2026-06-05T08:30:00.000Z", score: 2.8, status: "Sedang", answers: { q1: 4, q2: 3, q3: 3, q4: 3, q5: 2, qp1: 0, qp2: 1, qp3: 1 } },
  
  // Budi Santoso
  { studentName: "Budi Santoso", date: "2026-06-01T07:30:00.000Z", score: 1.8, status: "Ringan", answers: { q1: 5, q2: 4, q3: 1, q4: 5, q5: 1, qp1: 0, qp2: 0, qp3: 0 } },
  { studentName: "Budi Santoso", date: "2026-06-02T07:45:00.000Z", score: 1.6, status: "Ringan", answers: { q1: 5, q2: 5, q3: 1, q4: 5, q5: 1, qp1: 0, qp2: 0, qp3: 0 } },
  { studentName: "Budi Santoso", date: "2026-06-03T08:15:00.000Z", score: 2.0, status: "Ringan", answers: { q1: 4, q2: 4, q3: 2, q4: 4, q5: 2, qp1: 1, qp2: 0, qp3: 0 } },
  { studentName: "Budi Santoso", date: "2026-06-04T07:30:00.000Z", score: 1.4, status: "Ringan", answers: { q1: 5, q2: 5, q3: 1, q4: 5, q5: 1, qp1: 0, qp2: 0, qp3: 0 } },
  { studentName: "Budi Santoso", date: "2026-06-05T07:40:00.000Z", score: 1.2, status: "Ringan", answers: { q1: 5, q2: 5, q3: 1, q4: 5, q5: 1, qp1: 0, qp2: 0, qp3: 0 } },
  
  // Rani Wijaya
  { studentName: "Rani Wijaya", date: "2026-06-05T09:15:00.000Z", score: 2.0, status: "Ringan", answers: { q1: 4, q2: 4, q3: 2, q4: 4, q5: 2, qp1: 0, qp2: 1, qp3: 0 } }
];

const MOCK_ARTICLES = [
  {
    id: 1,
    category: "Kesehatan Mental",
    title: "Mengenal Kesehatan Mental Remaja di Masa SMA",
    desc: "Menjelaskan mengapa menjaga kesehatan emosi di bangku SMA sama pentingnya dengan mengejar nilai akademik.",
    readTime: "5 menit baca",
    icon: "🧠"
  },
  {
    id: 2,
    category: "Self Love",
    title: "5 Cara Sederhana Menyayangi Dirimu Sendiri",
    desc: "Belajar menerima kegagalan dan memperlakukan dirimu sendiri secara lembut di tengah tuntutan kompetitif sekolah.",
    readTime: "4 menit baca",
    icon: "💖"
  },
  {
    id: 3,
    category: "Anti Bullying",
    title: "Bagaimana Sikap Kita Menghadapi Perundungan?",
    desc: "Panduan praktis bagi korban maupun saksi tindakan perundungan di sekolah, serta ke mana harus mencari perlindungan.",
    readTime: "6 menit baca",
    icon: "🛡️"
  },
  {
    id: 4,
    category: "Adaptasi di SMA",
    title: "Tips Adaptasi Nyaman dari SMP ke SMA Baru",
    desc: "Langkah-langkah bersosialisasi mencari kawan baru tanpa harus kehilangan identitas diri yang unik.",
    readTime: "5 menit baca",
    icon: "🎒"
  },
  {
    id: 5,
    category: "Manajemen Stres",
    title: "Mengatasi Rasa Cemas Saat Ujian Mendatang",
    desc: "Latihan pernapasan sederhana (box breathing) dan trik relaksasi otot untuk melepas ketegangan pikiran sebelum ujian.",
    readTime: "4 menit baca",
    icon: "🧘"
  },
  {
    id: 6,
    category: "Produktivitas Belajar",
    title: "Teknik Pomodoro: Belajar Efektif Tanpa Burnout",
    desc: "Mengatur waktu belajar 25 menit diselingi istirahat 5 menit untuk menjaga kesegaran sel-sel otakmu.",
    readTime: "3 menit baca",
    icon: "⏱️"
  }
];

// Initialize localStorage with mock data if not set
if (!localStorage.getItem("ruangTeduh_users")) {
  localStorage.setItem("ruangTeduh_users", JSON.stringify(MOCK_STUDENTS));
}
if (!localStorage.getItem("ruangTeduh_checkins")) {
  localStorage.setItem("ruangTeduh_checkins", JSON.stringify(MOCK_CHECKINS));
}

// Current session states
let currentUser = JSON.parse(localStorage.getItem("ruangTeduh_currentUser")) || null;
let currentRole = localStorage.getItem("ruangTeduh_currentRole") || null; // 'student' or 'admin'
let checkinAnswers = {};
let currentCheckinStep = 1;
const totalCheckinSteps = 6;
let currentTestimonialIndex = 0;

// --- 2. THEME & INIT DOM ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initStats();
  initQuestionnaire();
  initFAQ();
  initArticles();
  checkLoginStatus();
  startTestimonialCarousel();
  
  // Custom visual resize updates for canvases
  window.addEventListener('resize', () => {
    if (currentRole === 'student') renderStudentChart();
    if (currentRole === 'admin') renderAdminCharts();
  });
});

// Theme Management
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const currentTheme = localStorage.getItem("ruangTeduh_theme") || "light";
  
  document.documentElement.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.getAttribute("data-theme");
    const newTheme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("ruangTeduh_theme", newTheme);
    updateThemeIcon(newTheme);
    
    // Redraw charts for contrast adaptation
    if (currentRole === 'student') renderStudentChart();
    if (currentRole === 'admin') renderAdminCharts();
  });
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("themeToggle").querySelector("i");
  if (theme === "dark") {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
}

// Navigation & Single Page Routing
function initNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Close nav on link click in mobile
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

function navigateTo(page, sectionId = null) {
  const homePage = document.getElementById("homePage");
  const studentDashboardPage = document.getElementById("studentDashboardPage");
  const adminDashboardPage = document.getElementById("adminDashboardPage");
  
  // Reset active classes
  document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));

  if (page === 'home') {
    homePage.style.display = "block";
    studentDashboardPage.classList.remove("active");
    adminDashboardPage.classList.remove("active");
    
    // Highlight home tab or matching hash link
    const targetLink = document.querySelector(`.nav-links a[href="${sectionId ? '#' + sectionId : '#'}"]`);
    if (targetLink) targetLink.classList.add("active");
    
    if (sectionId) {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    const headerHeight = document.querySelector("header").offsetHeight;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: elementPosition - headerHeight - 10,
      behavior: "smooth"
    });
  }
}

// Stats counter animation (lighthearted)
function initStats() {
  const checkins = JSON.parse(localStorage.getItem("ruangTeduh_checkins")) || [];
  const students = JSON.parse(localStorage.getItem("ruangTeduh_users")) || [];
  
  // Set real numbers dynamically
  document.getElementById("statSiswa").textContent = students.length;
  document.getElementById("statKuesioner").textContent = checkins.length;
  
  // Count how many students have priority status
  const assistedCount = checkins.filter(c => c.status === "Tinggi").map(c => c.studentName);
  const uniqueAssisted = [...new Set(assistedCount)].length;
  document.getElementById("statPendampingan").textContent = Math.max(18, uniqueAssisted);
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const trigger = item.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const active = item.classList.contains("active");
      faqItems.forEach(i => i.classList.remove("active"));
      if (!active) {
        item.classList.add("active");
      }
    });
  });
}

// Articles Renderer
function initArticles() {
  renderArticles(MOCK_ARTICLES);
}

function renderArticles(articlesList) {
  const grid = document.getElementById("articlesGrid");
  grid.innerHTML = "";
  
  articlesList.forEach(art => {
    const card = document.createElement("div");
    card.className = "card article-card";
    card.innerHTML = `
      <div class="article-img">${art.icon}</div>
      <div class="article-category">${art.category}</div>
      <h3 class="article-title">${art.title}</h3>
      <p class="article-desc">${art.desc}</p>
      <div class="article-footer">
        <span>⏱️ ${art.readTime}</span>
        <a href="#" class="btn btn-sm btn-cream" onclick="alert('Artikel lengkap sedang disiapkan oleh tim kesiswaan!'); return false;">Baca Detail</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterArticles(category) {
  // Update buttons
  document.querySelectorAll(".filter-btn").forEach(btn => {
    if (btn.textContent.trim() === category || (category === "Semua" && btn.textContent.trim() === "Semua") || (category === "Adaptasi di SMA" && btn.textContent.trim() === "Adaptasi") || (category === "Manajemen Stres" && btn.textContent.trim() === "Manajemen Stres") || (category === "Produktivitas Belajar" && btn.textContent.trim() === "Belajar")) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  if (category === "Semua") {
    renderArticles(MOCK_ARTICLES);
  } else {
    const filtered = MOCK_ARTICLES.filter(a => a.category === category);
    renderArticles(filtered);
  }
}

// Testimonials Slideshow
function startTestimonialCarousel() {
  setInterval(() => {
    moveTestimonial(1);
  }, 6000);
}

function moveTestimonial(direction) {
  const slides = document.querySelectorAll(".testimonial-slide");
  slides[currentTestimonialIndex].className = "testimonial-slide";
  
  currentTestimonialIndex += direction;
  if (currentTestimonialIndex >= slides.length) currentTestimonialIndex = 0;
  if (currentTestimonialIndex < 0) currentTestimonialIndex = slides.length - 1;
  
  slides[currentTestimonialIndex].className = "testimonial-slide active";
}


// --- 3. DAILY CHECK-IN SYSTEM ---
function initQuestionnaire() {
  // Add listeners to all emoji buttons
  document.querySelectorAll(".emoji-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      // Find parent group and question key
      const scale = btn.parentElement;
      const qKey = scale.getAttribute("data-question");
      const value = parseInt(btn.getAttribute("data-val"));
      
      // Remove active classes in this scale
      scale.querySelectorAll(".emoji-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      // Save answer
      checkinAnswers[qKey] = value;
    });
  });
}

function changeStep(direction) {
  // Validation: Must select an answer before moving forward (Steps 1 to 5)
  if (direction === 1) {
    if (currentCheckinStep <= 5) {
      const currentQ = `q${currentCheckinStep}`;
      if (checkinAnswers[currentQ] === undefined) {
        alert("Pilih salah satu emoji terlebih dahulu untuk mengekspresikan kondisimu!");
        return;
      }
    }
  }

  // Hide current step
  document.querySelector(`.question-group[data-step="${currentCheckinStep}"]`).classList.remove("active");
  document.getElementById(`dot-${currentCheckinStep}`).classList.remove("active");
  if (direction === 1) {
    document.getElementById(`dot-${currentCheckinStep}`).classList.add("completed");
  }

  // Update step index
  currentCheckinStep += direction;

  // Render new step
  if (currentCheckinStep > totalCheckinSteps) {
    submitCheckin();
  } else {
    document.querySelector(`.question-group[data-step="${currentCheckinStep}"]`).classList.add("active");
    document.getElementById(`dot-${currentCheckinStep}`).classList.add("active");
    
    // Enable/disable navigation buttons
    document.getElementById("prevCheckinBtn").disabled = currentCheckinStep === 1;
    if (currentCheckinStep === totalCheckinSteps) {
      document.getElementById("nextCheckinBtn").innerHTML = `Kirim & Selesai <i class="fa-solid fa-check"></i>`;
      document.getElementById("nextCheckinBtn").className = "btn btn-green btn-sm";
    } else {
      document.getElementById("nextCheckinBtn").innerHTML = `Lanjut <i class="fa-solid fa-arrow-right"></i>`;
      document.getElementById("nextCheckinBtn").className = "btn btn-pink btn-sm";
    }

    // Update progress bar width
    const progressPercent = ((currentCheckinStep - 1) / (totalCheckinSteps - 1)) * 100;
    document.getElementById("checkinProgressFill").style.width = `${progressPercent}%`;
  }
}

function submitCheckin() {
  // Check if student details are available (User logged in or Curhat register)
  if (!currentUser) {
    alert("Harap login atau daftarkan nama Anda terlebih dahulu di bagian CurhatKuy AI sebelum mengirim kuesioner harian.");
    scrollToSection("curhat");
    resetCheckin();
    return;
  }

  // Capture supporting answers
  checkinAnswers.qp1 = parseInt(document.getElementById("qp1").value);
  checkinAnswers.qp2 = parseInt(document.getElementById("qp2").value);
  checkinAnswers.qp3 = parseInt(document.getElementById("qp3").value);

  // 1. Scoring Logic: calculate distress scale
  // Positive questions (q1, q2, q4): 5 is good, 1 is bad. distress = 6 - answer.
  // Negative questions (q3, q5): 1 is good, 5 is bad. distress = answer.
  const d1 = 6 - checkinAnswers.q1;
  const d2 = 6 - checkinAnswers.q2;
  const d3 = checkinAnswers.q3;
  const d4 = 6 - checkinAnswers.q4;
  const d5 = checkinAnswers.q5;
  
  const totalDistress = d1 + d2 + d3 + d4 + d5;
  const score = parseFloat((totalDistress / 5).toFixed(2));
  
  // Categorize
  let status = "Ringan";
  if (score > 2.2 && score <= 3.6) {
    status = "Sedang";
  } else if (score > 3.6) {
    status = "Tinggi";
  }

  // 2. Save check-in
  const newCheckin = {
    studentName: currentUser.name,
    date: new Date().toISOString(),
    answers: { ...checkinAnswers },
    score: score,
    status: status
  };

  const checkins = JSON.parse(localStorage.getItem("ruangTeduh_checkins")) || [];
  checkins.push(newCheckin);
  localStorage.setItem("ruangTeduh_checkins", JSON.stringify(checkins));

  // 3. Update Student Streaks and Badges
  updateStudentStreaksAndBadges(status);

  // Hide form wizard
  document.getElementById("checkinForm").style.display = "none";
  document.getElementById("checkinResultContainer").style.display = "block";

  // Render Results UI
  const resultBadge = document.getElementById("resultBadge");
  const resultEmoji = document.getElementById("resultEmoji");
  const resultText = document.getElementById("resultText");
  const btnCounsellorCTA = document.getElementById("btnCounsellorCTA");

  resultBadge.textContent = status.toUpperCase();
  resultBadge.className = `result-badge badge-${status.toLowerCase()}`;

  if (status === "Ringan") {
    resultEmoji.textContent = "😊";
    resultText.textContent = "Kondisi psikologismu hari ini tergolong aman & seimbang! Pertahankan pola pikir positif, rawat dirimu, dan nikmati harimu ya.";
    btnCounsellorCTA.style.display = "none";
  } else if (status === "Sedang") {
    resultEmoji.textContent = "😐";
    resultText.textContent = "Kamu terdeteksi sedang mengalami stres sedang. Cobalah lakukan relaksasi sejenak atau mengobrol ringan bersama CurhatKuy AI di bawah untuk melepaskan beban pikiran.";
    btnCounsellorCTA.style.display = "none";
  } else { // Tinggi
    resultEmoji.textContent = "😢";
    resultText.textContent = "Kondisi emosimu terdeteksi sedang kurang nyaman dan mengalami tekanan tinggi hari ini. Tarik napas perlahan. Kami menyarankanmu untuk berkonsultasi santai dengan guru BK sekolah.";
    btnCounsellorCTA.style.display = "inline-flex";
  }

  // 4. Consecutive Check-in Analysis
  checkConsecutiveHighScores(currentUser.name);

  // Refresh stats counters
  initStats();
}

function updateStudentStreaksAndBadges(latestStatus) {
  const users = JSON.parse(localStorage.getItem("ruangTeduh_users")) || [];
  const student = users.find(u => u.name === currentUser.name);
  if (!student) return;

  // Streak logic (daily counter)
  const todayStr = new Date().toDateString();
  const lastCheckinStr = student.lastCheckinDate ? new Date(student.lastCheckinDate).toDateString() : "";
  
  if (lastCheckinStr !== todayStr) {
    if (lastCheckinStr === new Date(Date.now() - 86400000).toDateString()) {
      student.streak += 1;
    } else {
      student.streak = 1; // broken streak
    }
    student.lastCheckinDate = new Date().toISOString();
  }

  // Badge Awards (Gamification)
  const awardedBadges = student.badges || [];
  let newlyAwarded = null;

  // 1. Langkah Awal (First Checkin)
  if (!awardedBadges.includes("badge-first-checkin")) {
    awardedBadges.push("badge-first-checkin");
    newlyAwarded = { id: "badge-first-checkin", name: "Langkah Awal", icon: "🌱" };
  }
  // 2. Konsisten 3 Hari (Streak 3)
  if (student.streak >= 3 && !awardedBadges.includes("badge-streak-3")) {
    awardedBadges.push("badge-streak-3");
    newlyAwarded = { id: "badge-streak-3", name: "Konsisten 3 Hari", icon: "🔥" };
  }
  // 3. Sobat Teduh (Ringan state check)
  if (latestStatus === "Ringan" && !awardedBadges.includes("badge-mindful")) {
    awardedBadges.push("badge-mindful");
    newlyAwarded = { id: "badge-mindful", name: "Sobat Teduh", icon: "🧘" };
  }
  // 4. Bintang Ceria (If scored extremely happy 😁)
  if (checkinAnswers.q1 === 5 && checkinAnswers.q2 === 5 && !awardedBadges.includes("badge-positive")) {
    awardedBadges.push("badge-positive");
    newlyAwarded = { id: "badge-positive", name: "Bintang Ceria", icon: "✨" };
  }

  student.badges = awardedBadges;
  
  // Save changes
  localStorage.setItem("ruangTeduh_users", JSON.stringify(users));
  currentUser = student;
  localStorage.setItem("ruangTeduh_currentUser", JSON.stringify(student));

  // Show badge alert in result if awarded
  const badgeAwardAlert = document.getElementById("badgeAwardAlert");
  if (newlyAwarded) {
    document.getElementById("awardedBadgeIcon").textContent = newlyAwarded.icon;
    document.getElementById("awardedBadgeName").textContent = newlyAwarded.name;
    badgeAwardAlert.style.display = "block";
  } else {
    badgeAwardAlert.style.display = "none";
  }
}

function checkConsecutiveHighScores(studentName) {
  const checkins = JSON.parse(localStorage.getItem("ruangTeduh_checkins")) || [];
  
  // Filter and sort checkins for this student
  const studentCheckins = checkins
    .filter(c => c.studentName === studentName)
    .sort((a,b) => new Date(b.date) - new Date(a.date)); // Latest first

  let consecutiveHigh = 0;
  for (let i = 0; i < studentCheckins.length; i++) {
    if (studentCheckins[i].status === "Tinggi") {
      consecutiveHigh++;
    } else {
      break; // break streak
    }
  }

  const alertBox = document.getElementById("consecutiveAlert");
  if (consecutiveHigh >= 3) {
    alertBox.style.display = "block";
    
    // Auto-create alert notification for BK
    triggerBkAlertNotification(studentName, consecutiveHigh);
  } else {
    alertBox.style.display = "none";
  }
}

function triggerBkAlertNotification(studentName, count) {
  // Create toast notification simulation
  const alertStack = document.getElementById("alertStack");
  const toast = document.createElement("div");
  toast.className = "toast-alert urgent";
  toast.innerHTML = `
    <div class="toast-icon">⚠️</div>
    <div class="toast-body">
      <h4>Pemberitahuan Prioritas</h4>
      <p>Siswa <strong>${studentName}</strong> terdeteksi Kategori Tinggi <strong>${count}x berturut-turut</strong>.</p>
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()">✖</button>
  `;
  alertStack.appendChild(toast);
  
  // Auto remove after 10s
  setTimeout(() => {
    if (toast.parentElement) toast.remove();
  }, 10000);
}

function resetCheckin() {
  checkinAnswers = {};
  currentCheckinStep = 1;
  document.getElementById("checkinForm").style.display = "block";
  document.getElementById("checkinResultContainer").style.display = "none";
  
  // Clear active steps
  document.querySelectorAll(".question-group").forEach((g, idx) => {
    if (idx === 0) g.classList.add("active");
    else g.classList.remove("active");
  });
  
  document.querySelectorAll(".checkin-step-dot").forEach((d, idx) => {
    d.classList.remove("completed");
    if (idx === 0) d.classList.add("active");
    else d.classList.remove("active");
  });

  document.querySelectorAll(".emoji-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("checkinProgressFill").style.width = "0%";
  document.getElementById("prevCheckinBtn").disabled = true;
  document.getElementById("nextCheckinBtn").innerHTML = `Lanjut <i class="fa-solid fa-arrow-right"></i>`;
  document.getElementById("nextCheckinBtn").className = "btn btn-pink btn-sm";
}


// --- 4. CHATBOT CURHATKUY AI ---
function registerChatUser(event) {
  event.preventDefault();
  
  const name = document.getElementById("studentName").value.trim();
  const studentClass = document.getElementById("studentClass").value;
  const age = parseInt(document.getElementById("studentAge").value);
  const wa = document.getElementById("studentWa").value.trim();
  const consent = document.getElementById("privacyConsent").checked;

  if (!name || !studentClass || !age || !wa || !consent) {
    alert("Harap lengkapi semua isian formulir pendaftaran!");
    return;
  }

  // Save student as user in localStorage
  const users = JSON.parse(localStorage.getItem("ruangTeduh_users")) || [];
  let student = users.find(u => u.name.toLowerCase() === name.toLowerCase());
  
  if (!student) {
    student = { name, class: studentClass, age, wa, badges: ["badge-first-checkin"], streak: 0 };
    users.push(student);
    localStorage.setItem("ruangTeduh_users", JSON.stringify(users));
  }

  // Set session
  currentUser = student;
  currentRole = "student";
  localStorage.setItem("ruangTeduh_currentUser", JSON.stringify(student));
  localStorage.setItem("ruangTeduh_currentRole", "student");

  // Show chatbot
  toggleChatbotView(true);
  checkLoginStatus();
  initStats();
}

function toggleChatbotView(show) {
  const gateway = document.getElementById("chatGateway");
  const chatbox = document.getElementById("chatBoxContainer");
  
  if (show) {
    gateway.style.display = "none";
    chatbox.style.display = "flex";
    
    // Add initial chatbot greeting
    const chatBody = document.getElementById("chatBody");
    chatBody.innerHTML = `
      <div class="chat-message bot">
        Halo <strong>${currentUser.name}</strong>! 👋 Aku CurhatKuy AI. <br>
        Aku siap menjadi asisten virtual pendamping ceritamu kapan saja dengan aman, rahasia, dan tanpa menghakimi. <br>
        Bagaimana perasaanmu atau apa yang sedang berkecamuk di pikiranmu saat ini? Cerita aja yuk...
      </div>
    `;
  } else {
    gateway.style.display = "block";
    chatbox.style.display = "none";
  }
}

function resetChatSession() {
  currentUser = null;
  currentRole = null;
  localStorage.removeItem("ruangTeduh_currentUser");
  localStorage.removeItem("ruangTeduh_currentRole");
  toggleChatbotView(false);
  checkLoginStatus();
}

function sendChatMessage(event) {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  
  if (!text) return;

  // Render User Message
  appendChatMessage(text, "user");
  input.value = "";

  // Bot response with loading effect simulation
  setTimeout(() => {
    const response = generateAIResponse(text);
    appendChatMessage(response.message, "bot");

    // If severe distress detected, display BK redirect warning
    if (response.isSevere) {
      appendCounselorAlert();
    }
  }, 800);
}

function appendChatMessage(text, sender) {
  const chatBody = document.getElementById("chatBody");
  const msg = document.createElement("div");
  msg.className = `chat-message ${sender}`;
  msg.innerHTML = text.replace(/\n/g, "<br>");
  chatBody.appendChild(msg);
  
  // Scroll to bottom
  chatBody.scrollTop = chatBody.scrollHeight;
}

function appendCounselorAlert() {
  const chatBody = document.getElementById("chatBody");
  const alertDiv = document.createElement("div");
  alertDiv.className = "chat-counselor-alert";
  alertDiv.innerHTML = `
    <p><i class="fa-solid fa-triangle-exclamation"></i> Kami Mendeteksi Kondisi Sangat Tertekan</p>
    <span style="font-size: 13px; color: var(--text-primary);">Tolong ingat bahwa kamu tidak sendirian. Guru BK kami siap mendengar dan membantumu secara penuh.</span>
    <a href="#konselor" class="btn btn-green btn-sm" onclick="scrollToSection('konselor')" style="box-shadow:2px 2px 0 var(--border-color); transform:none;">Hubungi Konselor Sekarang</a>
  `;
  chatBody.appendChild(alertDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function generateAIResponse(input) {
  const query = input.toLowerCase();
  
  // 1. Severe Distress check
  if (
    query.includes("bunuh diri") || 
    query.includes("mati saja") || 
    query.includes("ingin mati") || 
    query.includes("mengakhiri hidup") || 
    query.includes("menyerah") || 
    query.includes("iris pergelangan") || 
    query.includes("silet") || 
    query.includes("self harm") || 
    query.includes("menyakiti diri")
  ) {
    return {
      message: "Mendengar ceritamu, aku merasa kamu sedang menanggung beban yang luar biasa berat saat ini. Peluk hangat dari jauh untukmu. 🫂\n\nSebagai AI, aku memiliki batasan kapasitas bantuan dan keselamatanmu adalah yang terpenting. Tolong jangan simpan beban ini sendirian. Mari bicarakan hal ini langsung dengan Guru BK (Pak Jumardan/Pak Heri) yang siap membimbingmu dengan sangat hangat dan aman. Kamu berharga, dan kamu tidak sendirian.",
      isSevere: true
    };
  }

  // 2. Bullying / Discrimination
  if (
    query.includes("bully") || 
    query.includes("diejek") || 
    query.includes("dihina") || 
    query.includes("dikucilkan") || 
    query.includes("perundungan") || 
    query.includes("dijauhi") || 
    query.includes("difitnah")
  ) {
    return {
      message: "Aku sangat sedih mendengar kamu diperlakukan seperti itu. Tidak ada seorang pun yang layak mendapatkan perundungan (bullying) atau dikucilkan di sekolah. Ini sama sekali bukan salahmu.\n\nJangan memendam rasa takut ini sendirian ya. Menghadapi situasi ini butuh dukungan orang dewasa. Aku sangat menyarankanmu untuk melapor ke Guru BK atau wali kelasmu agar sekolah dapat mengambil tindakan perlindungan tegas. Aku menemanimu di sini.",
      isSevere: false
    };
  }

  // 3. School stress / study pressure
  if (
    query.includes("stres") || 
    query.includes("tugas") || 
    query.includes("capek") || 
    query.includes("lelah") || 
    query.includes("ujian") || 
    query.includes("nilai") || 
    query.includes("rapot") || 
    query.includes("pr ")
  ) {
    return {
      message: "Wajar sekali merasa lelah dengan tuntutan tugas, ujian, dan tumpukan PR sekolah. Belajar di SMA memang menuntut banyak energi fisik dan mental.\n\nTips kecil untukmu hari ini:\n1. Istirahatkan matamu selama 5-10 menit dengan teknik Pomodoro.\n2. Tarik napas perlahan dan minum segelas air putih hangat.\n3. Kurangi ekspektasi berlebih. Kamu sedang berproses, melakukan yang terbaik sudah lebih dari cukup!",
      isSevere: false
    };
  }

  // 4. Anxiety / Overthinking
  if (
    query.includes("cemas") || 
    query.includes("khawatir") || 
    query.includes("takut") || 
    query.includes("panik") || 
    query.includes("gemetar") || 
    query.includes("overthink")
  ) {
    return {
      message: "Rasa cemas dan kekhawatiran berlebih terkadang membuat pikiran kita berputar-putar tanpa arah. Terima kasih sudah mau menceritakan kegelisahanmu padaku.\n\nMari kita coba tenangkan dirimu sejenak. Tutup matamu, lalu hirup napas dalam-dalam lewat hidung dalam 4 detik, tahan 4 detik, dan hembuskan perlahan lewat mulut dalam 4 detik. Lakukan ini 3-4 kali. Katakan pada dirimu sendiri: 'Saya aman di sini saat ini.'",
      isSevere: false
    };
  }

  // 5. Loneliness
  if (
    query.includes("sepi") || 
    query.includes("kesepian") || 
    query.includes("sendiri") || 
    query.includes("tidak punya teman") || 
    query.includes("tidak ada yang peduli")
  ) {
    return {
      message: "Kesepian bisa terasa sangat sunyi dan dingin, tapi ingatlah bahwa kamu selalu memiliki nilai diri. Aku ada di sini untuk mendengarmu.\n\nMasa transisi sekolah terkadang membuat kita merasa terasing. Cobalah secara bertahap ikut kegiatan ekstrakurikuler sekolah yang kamu sukai. Di sana, kamu bisa bertemu dengan orang-orang yang memiliki minat yang sama secara lebih alami. Tetap semangat ya!",
      isSevere: false
    };
  }

  // 6. SMA Transition
  if (
    query.includes("transisi") || 
    query.includes("baru") || 
    query.includes("smp") || 
    query.includes("sma") || 
    query.includes("adaptasi") || 
    query.includes("lingkungan")
  ) {
    return {
      message: "Transisi dari lingkungan SMP ke SMA memang menantang! Suasana belajar baru, guru-guru baru, serta struktur pertemanan baru memang sering memicu cemas.\n\nIngatlah bahwa hampir semua anak kelas X merasakan hal yang sama dengamu saat ini—mereka juga sedang bingung mencari cara menyesuaikan diri. Beri dirimu waktu, tidak perlu terburu-buru akrab dengan semua orang. Mulailah menyapa dari teman sebangkumu dahulu.",
      isSevere: false
    };
  }

  // 7. General Hello
  if (
    query.includes("halo") || 
    query.includes("hai") || 
    query.includes("pagi") || 
    query.includes("siang") || 
    query.includes("sore") || 
    query.includes("malam") || 
    query.includes("assalamualaikum")
  ) {
    return {
      message: `Hai juga! Senang bisa menyapamu kembali. Bagaimana kabarmu hari ini? Silakan ceritakan apa saja yang mengganjal di hatimu. Aku siap mendengarkan. 😊`,
      isSevere: false
    };
  }

  // Default Empathetic Response
  return {
    message: "Terima kasih banyak sudah mau berbagi cerita denganku. Aku mendengarkan setiap detail curhatanmu dengan saksama. Perasaanmu itu valid dan penting.\n\nAdakah hal khusus yang membuatmu merasa demikian hari ini? Ceritakanlah lebih jauh jika kamu merasa nyaman, aku ada di sini untuk menemanimu.",
    isSevere: false
  };
}


// --- 5. AUTHENTICATION (STUDENT/BK) MODALS ---
function showAuthModal() {
  document.getElementById("authModal").style.display = "block";
  document.getElementById("modalOverlay").style.display = "block";
}

function closeAuthModal() {
  document.getElementById("authModal").style.display = "none";
  document.getElementById("modalOverlay").style.display = "none";
}

function switchAuthTab(role) {
  document.querySelectorAll(".auth-tab").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".auth-form").forEach(form => form.classList.remove("active"));
  
  if (role === 'student') {
    document.getElementById("tabStudent").classList.add("active");
    document.getElementById("studentAuthForm").classList.add("active");
  } else {
    document.getElementById("tabAdmin").classList.add("active");
    document.getElementById("adminAuthForm").classList.add("active");
  }
}

function loginAsStudent() {
  const name = document.getElementById("loginStudentName").value.trim();
  if (!name) {
    alert("Harap masukkan nama lengkap Anda!");
    return;
  }

  const users = JSON.parse(localStorage.getItem("ruangTeduh_users")) || [];
  const student = users.find(u => u.name.toLowerCase() === name.toLowerCase());

  if (!student) {
    alert("Nama siswa tidak ditemukan. Silakan daftarkan nama Anda terlebih dahulu di bagian CurhatKuy AI!");
    closeAuthModal();
    scrollToSection("curhat");
    return;
  }

  currentUser = student;
  currentRole = "student";
  localStorage.setItem("ruangTeduh_currentUser", JSON.stringify(student));
  localStorage.setItem("ruangTeduh_currentRole", "student");

  closeAuthModal();
  checkLoginStatus();
  showDashboard();
}

function loginAsAdmin() {
  const user = document.getElementById("adminUsername").value.trim();
  const pass = document.getElementById("adminPassword").value.trim();

  // Simulated simple credentials
  if (user === 'admin' && pass === 'adminbk123') {
    currentUser = { name: "Guru BK Sekolah" };
    currentRole = "admin";
    localStorage.setItem("ruangTeduh_currentUser", JSON.stringify(currentUser));
    localStorage.setItem("ruangTeduh_currentRole", "admin");
    
    closeAuthModal();
    checkLoginStatus();
    showDashboard();
  } else {
    alert("Username atau kata sandi BK salah!");
  }
}

function logout() {
  currentUser = null;
  currentRole = null;
  localStorage.removeItem("ruangTeduh_currentUser");
  localStorage.removeItem("ruangTeduh_currentRole");
  
  checkLoginStatus();
  navigateTo('home');
}

function checkLoginStatus() {
  const loginBtn = document.getElementById("loginBtn");
  const userDashboardBtn = document.getElementById("userDashboardBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (currentUser && currentRole) {
    loginBtn.style.display = "none";
    userDashboardBtn.style.display = "inline-flex";
    logoutBtn.style.display = "inline-flex";
    
    // Check if chatbot is active
    if (currentRole === 'student' && document.getElementById("chatBoxContainer").style.display === "none") {
      toggleChatbotView(true);
    }
  } else {
    loginBtn.style.display = "inline-flex";
    userDashboardBtn.style.display = "none";
    logoutBtn.style.display = "none";
    toggleChatbotView(false);
  }
}

function showDashboard() {
  if (!currentRole) return;
  
  const homePage = document.getElementById("homePage");
  const studentPage = document.getElementById("studentDashboardPage");
  const adminPage = document.getElementById("adminDashboardPage");
  
  homePage.style.display = "none";
  document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
  
  if (currentRole === 'student') {
    studentPage.classList.add("active");
    adminPage.classList.remove("active");
    
    // Render student profile data
    document.getElementById("dashStudentName").textContent = currentUser.name;
    document.getElementById("dashStudentClass").textContent = `Kelas ${currentUser.class}`;
    document.getElementById("dashStreakCount").textContent = `${currentUser.streak || 0} Hari`;
    
    // Update Badges unlock display
    updateStudentBadgesDisplay();
    
    // Render Canvas Mood Chart
    renderStudentChart();
  } else {
    adminPage.classList.add("active");
    studentPage.classList.remove("active");
    
    // Populate admin statistics and list table
    populateAdminDashboard();
    
    // Render Canvas aggregate Pie chart
    renderAdminCharts();
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStudentBadgesDisplay() {
  const userBadges = currentUser.badges || [];
  document.querySelectorAll(".badge-item").forEach(badge => {
    const bId = badge.id;
    if (userBadges.includes(bId.replace("badge-", "badge-first-checkin") === "badge-first-checkin" ? "badge-first-checkin" : bId)) {
      badge.classList.add("unlocked");
    } else {
      // Direct exact mapping
      const exactMatch = userBadges.some(b => bId.includes(b.replace("badge-", "")));
      if (exactMatch) {
        badge.classList.add("unlocked");
      } else {
        badge.classList.remove("unlocked");
      }
    }
  });
}


// --- 6. ADMIN DASHBOARD ACTIONS & CHARTS ---
function populateAdminDashboard() {
  const users = JSON.parse(localStorage.getItem("ruangTeduh_users")) || [];
  const checkins = JSON.parse(localStorage.getItem("ruangTeduh_checkins")) || [];
  
  // Counts
  document.getElementById("adminTotalSiswa").textContent = users.length;
  
  // Calculate average distress score
  const avg = checkins.length > 0 ? (checkins.reduce((acc, c) => acc + c.score, 0) / checkins.length).toFixed(1) : "0.0";
  document.getElementById("adminAvgScore").textContent = avg;

  // Process table records: group by student
  const tableBody = document.getElementById("adminStudentTableBody");
  tableBody.innerHTML = "";

  let priorityCount = 0;
  const priorityLog = document.getElementById("adminPriorityLog");
  priorityLog.innerHTML = "";

  users.forEach(student => {
    // Find checkins for this student
    const sCheckins = checkins
      .filter(c => c.studentName === student.name)
      .sort((a,b) => new Date(b.date) - new Date(a.date)); // Latest first
    
    const latest = sCheckins[0];
    const statusText = latest ? latest.status : "Belum Check-In";
    const statusClass = latest ? `priority-${latest.status.toLowerCase()}` : "priority-medium";
    
    // Last 5 scores list
    const scores = sCheckins.slice(0, 5).map(c => c.score).reverse().join(", ") || "-";
    
    // Check consecutive high status for priority marker
    let consecutiveHigh = 0;
    for (let i = 0; i < sCheckins.length; i++) {
      if (sCheckins[i].status === "Tinggi") {
        consecutiveHigh++;
      } else {
        break;
      }
    }

    const isPriority = consecutiveHigh >= 3;
    const priorityBadgeText = isPriority ? `🔴 Prioritas (${consecutiveHigh}x)` : "🟢 Stabil";
    const rowClass = isPriority ? 'style="background-color: var(--light-pink); font-weight: 500;"' : "";

    if (isPriority) {
      priorityCount++;
      // Append warning alert to Priority panel
      const alert = document.createElement("div");
      alert.style.cssText = "background-color: #FFF; border-left: 4px solid var(--alert-red); border-radius: 8px; padding: 10px 14px; box-shadow: 2px 2px 4px rgba(0,0,0,0.05); font-size: 13px;";
      alert.innerHTML = `
        <strong>${student.name} (${student.class})</strong> - ${consecutiveHigh}x berturut-turut Kategori Tinggi. <br>
        <span style="color: var(--text-secondary); font-size:11px;">Hubungi via WA: ${student.wa}</span>
        <div style="margin-top: 6px;">
          <a href="https://wa.me/${student.wa.replace(/^0/, '62')}" target="_blank" class="btn btn-sm btn-green" style="font-size:10px; padding: 3px 8px; border-radius:6px; box-shadow:none;"><i class="fa-brands fa-whatsapp"></i> Chat WhatsApp</a>
        </div>
      `;
      priorityLog.appendChild(alert);
    }

    const row = document.createElement("tr");
    if (isPriority) row.style.backgroundColor = "var(--light-pink)";
    row.innerHTML = `
      <td><strong>${student.name}</strong></td>
      <td>Kelas ${student.class} / ${student.age} Tahun</td>
      <td><a href="tel:${student.wa}" style="color: var(--text-primary); text-decoration:none;"><i class="fa-solid fa-phone"></i> ${student.wa}</a></td>
      <td><span class="priority-badge ${statusClass}">${statusText}</span></td>
      <td><code>[${scores}]</code></td>
      <td><strong style="color: ${isPriority ? 'var(--alert-red)' : 'var(--hero-green-hover)'};">${priorityBadgeText}</strong></td>
    `;
    tableBody.appendChild(row);
  });

  document.getElementById("adminPriorityCount").textContent = priorityCount;
  
  if (priorityLog.innerHTML === "") {
    priorityLog.innerHTML = `<div style="text-align:center; padding: 20px; color: var(--text-secondary); font-size: 13px;">Tidak ada antrean prioritas. Kondisi mental siswa stabil. 💚</div>`;
  }
}

// Custom lightweight Canvas Draw helper functions
function renderStudentChart() {
  const canvas = document.getElementById("studentMoodChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  // DPI scaling for crisp visuals
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.parentElement.clientWidth;
  const height = 250;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  // Fetch student checkins
  const checkins = JSON.parse(localStorage.getItem("ruangTeduh_checkins")) || [];
  const sCheckins = checkins
    .filter(c => c.studentName === currentUser.name)
    .sort((a,b) => new Date(a.date) - new Date(b.date)) // oldest first
    .slice(-7); // last 7 records

  // Clear
  ctx.clearRect(0, 0, width, height);

  // Setup Theme Styles
  const isDark = document.documentElement.getAttribute("data-theme") === 'dark';
  const gridColor = isDark ? "#2c3d5e" : "#e0dbd3";
  const labelColor = isDark ? "#A7D8FF" : "#243B6B";
  const lineColor = "#FF7BAC"; // Brave Pink
  
  // Draw Grid Lines (Scale 1 to 5)
  const chartHeight = 180;
  const chartWidth = width - 80;
  const xOffset = 50;
  const yOffset = 30;

  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.font = "bold 11px Fredoka";
  ctx.fillStyle = labelColor;

  for (let i = 1; i <= 5; i++) {
    const y = yOffset + chartHeight - ((i - 1) / 4) * chartHeight;
    ctx.beginPath();
    ctx.moveTo(xOffset, y);
    ctx.lineTo(xOffset + chartWidth, y);
    ctx.stroke();
    // Labels
    ctx.fillText(i === 1 ? "Tenang (1)" : i === 3 ? "Sedang (3)" : i === 5 ? "Tinggi (5)" : i, 10, y + 4);
  }

  if (sCheckins.length === 0) {
    ctx.font = "14px 'Plus Jakarta Sans'";
    ctx.fillStyle = labelColor;
    ctx.textAlign = "center";
    ctx.fillText("Belum ada data check-in harian. Silakan isi kuesioner perasaan dahulu!", width / 2, height / 2);
    return;
  }

  // Draw Line
  const points = [];
  const stepX = sCheckins.length > 1 ? chartWidth / (sCheckins.length - 1) : chartWidth;
  
  sCheckins.forEach((c, idx) => {
    const x = xOffset + idx * stepX;
    // Score mapped between 1 and 5
    const y = yOffset + chartHeight - ((c.score - 1) / 4) * chartHeight;
    points.push({ x, y, score: c.score, date: new Date(c.date).toLocaleDateString('id-ID', {day: 'numeric', month: 'short'}) });
  });

  // Stroke line
  ctx.beginPath();
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  
  points.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.stroke();

  // Fill area under line
  ctx.beginPath();
  ctx.fillStyle = isDark ? "rgba(255, 123, 172, 0.15)" : "rgba(255, 123, 172, 0.25)";
  points.forEach((pt, idx) => {
    if (idx === 0) ctx.moveTo(pt.x, yOffset + chartHeight);
    ctx.lineTo(pt.x, pt.y);
  });
  ctx.lineTo(points[points.length - 1].x, yOffset + chartHeight);
  ctx.closePath();
  ctx.fill();

  // Draw Dots & X Labels
  ctx.textAlign = "center";
  points.forEach(pt => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 6, 0, 2 * Math.PI);
    ctx.fillStyle = "#6BCB77"; // Hero Green
    ctx.strokeStyle = "#243B6B";
    ctx.lineWidth = 2.5;
    ctx.fill();
    ctx.stroke();

    // X Labels
    ctx.fillStyle = labelColor;
    ctx.fillText(pt.date, pt.x, yOffset + chartHeight + 20);
  });
}

function renderAdminCharts() {
  const canvas = document.getElementById("adminPieChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  // DPI scaling
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.parentElement.clientWidth;
  const height = 200;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, width, height);

  // Fetch status categories
  const checkins = JSON.parse(localStorage.getItem("ruangTeduh_checkins")) || [];
  
  let ringan = 0, sedang = 0, tinggi = 0;
  // Get latest status of each student
  const students = JSON.parse(localStorage.getItem("ruangTeduh_users")) || [];
  students.forEach(stud => {
    const sC = checkins.filter(c => c.studentName === stud.name).sort((a,b) => new Date(b.date) - new Date(a.date))[0];
    if (sC) {
      if (sC.status === "Ringan") ringan++;
      else if (sC.status === "Sedang") sedang++;
      else tinggi++;
    }
  });

  const total = ringan + sedang + tinggi;
  if (total === 0) {
    ctx.font = "14px 'Plus Jakarta Sans'";
    ctx.fillStyle = "#243B6B";
    ctx.textAlign = "center";
    ctx.fillText("Tidak ada data rekap mental.", width / 2, height / 2);
    return;
  }

  // Draw Pie slices
  const data = [ringan, sedang, tinggi];
  const colors = ["#6BCB77", "#A7D8FF", "#FF7BAC"]; // Green, Blue, Pink
  const cx = width / 2;
  const cy = height / 2;
  const radius = 65;

  let startAngle = 0;
  data.forEach((val, idx) => {
    if (val === 0) return;
    const sliceAngle = (val / total) * 2 * Math.PI;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    
    ctx.fillStyle = colors[idx];
    ctx.fill();
    
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#243B6B";
    ctx.stroke();

    // Render text label percent
    const middleAngle = startAngle + sliceAngle / 2;
    const labelX = cx + (radius * 0.6) * Math.cos(middleAngle);
    const labelY = cy + (radius * 0.6) * Math.sin(middleAngle);
    
    ctx.fillStyle = "#243B6B";
    ctx.font = "bold 12px Fredoka";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const percent = Math.round((val / total) * 100);
    if (percent > 5) ctx.fillText(`${percent}%`, labelX, labelY);

    startAngle += sliceAngle;
  });
}

// Mock Export Utilities
function exportData(type) {
  const users = JSON.parse(localStorage.getItem("ruangTeduh_users")) || [];
  const checkins = JSON.parse(localStorage.getItem("ruangTeduh_checkins")) || [];
  
  if (type === 'excel') {
    // Generate simple CSV download
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Nama Siswa,Kelas,Umur,WhatsApp,Terakhir Status,Skor Mental Terakhir\r\n";
    
    users.forEach(u => {
      const sC = checkins.filter(c => c.studentName === u.name).sort((a,b) => new Date(b.date) - new Date(a.date))[0];
      const status = sC ? sC.status : "-";
      const score = sC ? sC.score : "-";
      csvContent += `"${u.name}","${u.class}",${u.age},"${u.wa}","${status}",${score}\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Laporan_Kesehatan_Mental_RuangTeduh_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } else {
    // PDF mockup: Render print-styled formatted panel
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
      <head>
        <title>Laporan Ruang Teduh PDF</title>
        <style>
          body { font-family: sans-serif; padding: 40px; color: #243B6B; }
          h1 { text-align: center; border-bottom: 3px solid #FF7BAC; padding-bottom: 15px; }
          h2 { margin-top: 30px; font-size:18px; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; }
          th, td { border: 1px solid #243B6B; padding: 10px; text-align: left; }
          th { background-color: #FFF7E8; }
          .priority { color: red; font-weight: bold; }
          .footer { margin-top: 50px; text-align: center; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>LAPORAN KESEHATAN MENTAL SISWA - RUANG TEDUH</h1>
        <p>Dicetak Pada: ${new Date().toLocaleString('id-ID')}</p>
        <p>Inisiatif Sekolah oleh: Nesha Fidelya Fitra</p>
        <p>Coding oleh: Rahmat Dwi Kurniawan</p>
        
        <h2>Rekap Data Siswa Bimbingan Konseling (BK)</h2>
        <table>
          <thead>
            <tr>
              <th>Nama Siswa</th>
              <th>Kelas</th>
              <th>Status Emosi</th>
              <th>Rata-rata Skor</th>
            </tr>
          </thead>
          <tbody>
            ${users.map(u => {
              const sC = checkins.filter(c => c.studentName === u.name).sort((a,b) => new Date(b.date) - new Date(a.date));
              const score = sC.length > 0 ? (sC.reduce((acc, x) => acc + x.score, 0) / sC.length).toFixed(1) : "-";
              const latestStatus = sC[0] ? sC[0].status : "Belum Isi";
              return `
                <tr>
                  <td>${u.name}</td>
                  <td>${u.class}</td>
                  <td class="${latestStatus === 'Tinggi' ? 'priority' : ''}">${latestStatus}</td>
                  <td>${score}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
        <div class="footer">
          <p>&copy; 2026 Ruang Teduh Sekolah Menengah Atas. Dokumen Rahasia BK.</p>
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  }
}
