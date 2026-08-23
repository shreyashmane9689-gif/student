/**
 * StudySphere - Complete Student Dashboard & Study Companion
 * Modular, Accessible, and LocalStorage-Persisted Logic
 */

// ==========================================================================
// 1. Initial State & Seed Data
// ==========================================================================
const DEFAULT_STUDENT = {
  name: "Alex Morgan",
  major: "Computer Science",
  year: "Year 2",
  targetGpa: 3.90,
  streakDays: 7
};

const DEFAULT_TASKS = [
  { id: "t1", title: "CS201: Implement Red-Black Balanced Trees", course: "Computer Science", priority: "High", dueDate: "2026-10-16", estHours: 3.5, notes: "Include unit tests and edge cases for tree rotations.", completed: false },
  { id: "t2", title: "MATH204: Linear Algebra Problem Set #4", course: "Mathematics", priority: "Medium", dueDate: "2026-10-18", estHours: 2.0, notes: "Eigenvectors, eigenvalues, and diagonal matrices.", completed: false },
  { id: "t3", title: "PHYS102: Electromagnetism Lab Report", course: "Physics", priority: "High", dueDate: "2026-10-15", estHours: 2.5, notes: "Format in IEEE two-column format with circuit diagrams.", completed: false },
  { id: "t4", title: "ENG210: Literature Review Essay Draft", course: "English", priority: "Low", dueDate: "2026-10-22", estHours: 1.5, notes: "Topic: Technological Ethics in 21st Century Sci-Fi.", completed: true }
];

const DEFAULT_SCHEDULE = [
  { id: "s1", day: "Monday", code: "CS201", name: "Data Structures & Algorithms", startTime: "09:00", endTime: "10:30", room: "Tech Hall 301", instructor: "Dr. Alan Turing" },
  { id: "s2", day: "Monday", code: "MATH204", name: "Linear Algebra & Matrix Analysis", startTime: "11:00", endTime: "12:30", room: "Math Science 104", instructor: "Prof. Katherine Johnson" },
  { id: "s3", day: "Wednesday", code: "CS201", name: "Data Structures Lab & Recitation", startTime: "10:00", endTime: "11:30", room: "Computing Lab B", instructor: "Dr. Alan Turing" },
  { id: "s4", day: "Wednesday", code: "PHYS102", name: "Physics: Fields & Waves", startTime: "13:00", endTime: "14:30", room: "Science Auditorium 2", instructor: "Dr. Richard Feynman" },
  { id: "s5", day: "Thursday", code: "ENG210", name: "Modern Academic Composition", startTime: "14:00", endTime: "15:30", room: "Humanities Hall 12", instructor: "Prof. Maya Angelou" },
  { id: "s6", day: "Friday", code: "CS205", name: "Computer Architecture & Logic Design", startTime: "09:30", endTime: "11:00", room: "Tech Hall 205", instructor: "Dr. Grace Hopper" }
];

const DEFAULT_GPA_COURSES = [
  { id: "g1", code: "CS201", title: "Data Structures & Algorithms", credits: 4.0, grade: "A" },
  { id: "g2", code: "MATH204", title: "Linear Algebra", credits: 4.0, grade: "A-" },
  { id: "g3", code: "PHYS102", title: "Electromagnetism & Labs", credits: 4.0, grade: "B+" },
  { id: "g4", code: "ENG210", title: "Technical Writing", credits: 3.0, grade: "A" },
  { id: "g5", code: "CS205", title: "Computer Architecture", credits: 3.0, grade: "A" }
];

const DEFAULT_NOTES = [
  { id: "n1", title: "⚡ Master Theorem for Recurrences", tag: "Exam Prep", color: "note-amber", content: "T(n) = aT(n/b) + f(n)\nCase 1: if f(n) = O(n^(log_b(a) - e)), then T(n) = Theta(n^(log_b a))\nCase 2: if f(n) = Theta(n^(log_b a)), then T(n) = Theta(n^(log_b a) * log n)", date: "Oct 12, 2026" },
  { id: "n2", title: "📐 Matrix Invertibility Conditions", tag: "Formulas", color: "note-blue", content: "A is invertible (non-singular) iff:\n1. det(A) != 0\n2. Nullity(A) = 0\n3. Columns are linearly independent\n4. Zero is NOT an eigenvalue", date: "Oct 10, 2026" },
  { id: "n3", title: "🔬 Maxwell's Equations Cheat Sheet", tag: "Reading", color: "note-emerald", content: "1. Gauss's Law: div(E) = rho / eps_0\n2. Gauss's Law for Magnetism: div(B) = 0\n3. Faraday's Law: curl(E) = -dB/dt\n4. Ampere-Maxwell: curl(B) = mu_0*J + mu_0*eps_0*dE/dt", date: "Oct 08, 2026" }
];

const DEFAULT_FLASHCARDS = {
  "Computer Science": [
    { q: "What is the time complexity of searching in a Balanced BST (AVL/Red-Black)?", a: "O(log n) for search, insert, and delete operations." },
    { q: "What is the difference between a Process and a Thread?", a: "A process is an executing program with its own memory space. A thread is an execution unit inside a process that shares memory and file descriptors." },
    { q: "Explain the ACID properties in database management systems.", a: "Atomicity (all or nothing), Consistency (valid state transitions), Isolation (concurrent executions are decoupled), and Durability (committed data is saved)." },
    { q: "What is the difference between TCP and UDP?", a: "TCP is connection-oriented, reliable with error checking and ordered packets. UDP is connectionless, faster, but has no guarantee of packet delivery." }
  ],
  "Calculus": [
    { q: "What is the derivative of sin(x) and cos(x)?", a: "d/dx[sin(x)] = cos(x) and d/dx[cos(x)] = -sin(x)." },
    { q: "State the Fundamental Theorem of Calculus (Part 1).", a: "If f is continuous on [a, b] and F(x) = ∫_a^x f(t)dt, then F'(x) = f(x)." },
    { q: "What is L'Hôpital's Rule?", a: "If lim f(x)/g(x) results in 0/0 or ±∞/±∞, then lim f(x)/g(x) = lim f'(x)/g'(x), provided the limit of derivatives exists." }
  ],
  "Physics": [
    { q: "State Newton's Second Law of Motion.", a: "The rate of change of momentum of a body is directly proportional to the applied force: F = dp/dt (or F = m*a for constant mass)." },
    { q: "What is Ohm's Law and its formula?", a: "The current through a conductor between two points is directly proportional to voltage: V = I * R." },
    { q: "What does the Doppler Effect describe?", a: "The change in observed frequency of a wave relative to an observer moving with respect to the wave source." }
  ],
  "Custom": [
    { q: "What is Active Recall and Spaced Repetition?", a: "Active Recall tests retrieval strength rather than passive reading. Spaced repetition schedules reviews at increasing intervals to solidify long-term memory." }
  ]
};

const DEFAULT_RESOURCES = [
  { id: "r1", title: "Google Scholar", category: "Research & Papers", icon: "🎓", url: "https://scholar.google.com", desc: "Search scholarly literature across disciplines, patents, and legal cases." },
  { id: "r2", title: "Wolfram Alpha", category: "Math & Science", icon: "🧮", url: "https://www.wolframalpha.com", desc: "Computational intelligence engine for calculus, algebra, chemistry, and physics." },
  { id: "r3", title: "MIT OpenCourseWare", category: "Library & Reference", icon: "🏛️", url: "https://ocw.mit.edu", desc: "Free lecture notes, exams, and videos from 2,500+ MIT courses." },
  { id: "r4", title: "GitHub Student Developer Pack", category: "Student Perks", icon: "💻", url: "https://education.github.com/pack", desc: "Free developer tools, cloud hosting credits, domains, and premium software for students." },
  { id: "r5", title: "arXiv Open Science Library", category: "Research & Papers", icon: "📄", url: "https://arxiv.org", desc: "2+ million open-access research preprints in Physics, Math, CS, and Biology." },
  { id: "r6", title: "Khan Academy", category: "Math & Science", icon: "🧠", url: "https://www.khanacademy.org", desc: "Interactive practice exercises, instructional videos, and personalized learning dashboard." }
];

const QUOTES = [
  { quote: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { quote: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
  { quote: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { quote: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
  { quote: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" }
];

const GRADE_POINTS = {
  "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7, "D+": 1.3, "D": 1.0, "F": 0.0
};

// ==========================================================================
// 2. Storage Helpers
// ==========================================================================
function loadStorage(key, defaultVal) {
  try {
    const saved = localStorage.getItem(`studysphere_${key}`);
    return saved ? JSON.parse(saved) : defaultVal;
  } catch (e) {
    console.error("Storage error:", e);
    return defaultVal;
  }
}

function saveStorage(key, val) {
  try {
    localStorage.setItem(`studysphere_${key}`, JSON.stringify(val));
  } catch (e) {
    console.error("Storage save error:", e);
  }
}

// App State
let state = {
  student: loadStorage("student", DEFAULT_STUDENT),
  tasks: loadStorage("tasks", DEFAULT_TASKS),
  schedule: loadStorage("schedule", DEFAULT_SCHEDULE),
  gpaCourses: loadStorage("gpaCourses", DEFAULT_GPA_COURSES),
  notes: loadStorage("notes", DEFAULT_NOTES),
  flashcards: loadStorage("flashcards", DEFAULT_FLASHCARDS),
  resources: loadStorage("resources", DEFAULT_RESOURCES),
  scratchpad: loadStorage("scratchpad", "Review Chapter 4 before Wednesday's lecture.\nOffice hours: Thursday 2 PM @ Room 304."),
  pomoStats: loadStorage("pomoStats", { sessions: 5, minutes: 125 }),
  currentDayTab: "Wednesday",
  currentDeck: "Computer Science",
  currentCardIndex: 0,
  taskFilter: "all",
  taskSubjectFilter: "all",
  noteTagFilter: "all"
};

// ==========================================================================
// 3. UI Elements & Setup
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initTimeAndGreeting();
  initNavigation();
  initProfile();
  initQuotes();
  initTasks();
  initSchedule();
  initPomodoro();
  initGpa();
  initNotes();
  initFlashcards();
  initResources();
  initModals();
  initGlobalSearch();
  updateDashboardOverview();
});

// Toast Helper
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : type === 'danger' ? '❌' : 'ℹ️'}</span> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ==========================================================================
// 4. Theme & Appearance
// ==========================================================================
function initTheme() {
  const savedTheme = localStorage.getItem("studysphere_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("studysphere_theme", next);
      showToast(`Switched to ${next.toUpperCase()} mode`);
    });
  }
}

// ==========================================================================
// 5. Live Clock & Dynamic Greeting
// ==========================================================================
function initTimeAndGreeting() {
  function updateClock() {
    const now = new Date();
    const clockEl = document.getElementById("liveClock");
    const dateEl = document.getElementById("currentDateDisplay");
    const greetingEl = document.getElementById("greetingText");

    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    }

    if (greetingEl) {
      const hour = now.getHours();
      let greeting = "Good Evening";
      if (hour < 12) greeting = "Good Morning";
      else if (hour < 17) greeting = "Good Afternoon";
      greetingEl.textContent = `${greeting}, ${state.student.name.split(' ')[0]}! 👋`;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

// ==========================================================================
// 6. Navigation System
// ==========================================================================
function initNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const panes = document.querySelectorAll(".tab-pane");
  const sidebar = document.getElementById("sidebar");
  const openSidebarBtn = document.getElementById("openSidebarBtn");
  const closeSidebarBtn = document.getElementById("closeSidebarBtn");

  function switchTab(tabId) {
    navItems.forEach(item => {
      item.classList.toggle("active", item.getAttribute("data-tab") === tabId);
    });

    panes.forEach(pane => {
      pane.classList.toggle("active", pane.id === `pane-${tabId}`);
    });

    if (window.innerWidth <= 900 && sidebar) {
      sidebar.classList.remove("open");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const tabId = item.getAttribute("data-tab");
      switchTab(tabId);
    });
  });

  // Overview CTA buttons
  document.getElementById("viewAllTasksBtn")?.addEventListener("click", () => switchTab("tasks"));
  document.getElementById("viewAllScheduleBtn")?.addEventListener("click", () => switchTab("timetable"));
  document.getElementById("quickStartTimerBtn")?.addEventListener("click", () => {
    switchTab("pomodoro");
    startPomodoroTimer();
  });
  document.getElementById("quickAddTaskBtn")?.addEventListener("click", () => openModal("taskModal"));

  // Mobile Drawer Toggle
  openSidebarBtn?.addEventListener("click", () => sidebar?.classList.add("open"));
  closeSidebarBtn?.addEventListener("click", () => sidebar?.classList.remove("open"));
}

// ==========================================================================
// 7. Student Profile
// ==========================================================================
function initProfile() {
  renderProfileUI();

  const editProfileBtn = document.getElementById("editProfileBtn");
  const profileForm = document.getElementById("profileForm");

  editProfileBtn?.addEventListener("click", () => {
    document.getElementById("profileNameInput").value = state.student.name;
    document.getElementById("profileMajorInput").value = state.student.major;
    document.getElementById("profileYearInput").value = state.student.year;
    document.getElementById("profileTargetGpaInput").value = state.student.targetGpa;
    openModal("profileModal");
  });

  profileForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    state.student.name = document.getElementById("profileNameInput").value.trim();
    state.student.major = document.getElementById("profileMajorInput").value.trim();
    state.student.year = document.getElementById("profileYearInput").value.trim();
    state.student.targetGpa = parseFloat(document.getElementById("profileTargetGpaInput").value) || 3.8;

    saveStorage("student", state.student);
    renderProfileUI();
    closeModal("profileModal");
    showToast("Profile settings updated successfully!");
  });
}

function renderProfileUI() {
  const nameParts = state.student.name.split(" ");
  const initials = nameParts.map(p => p[0]).slice(0, 2).join("").toUpperCase();

  const avatar = document.getElementById("sidebarAvatar");
  const nameEl = document.getElementById("sidebarStudentName");
  const majorEl = document.getElementById("sidebarStudentMajor");
  const streakEl = document.getElementById("streakDays");

  if (avatar) avatar.textContent = initials || "ST";
  if (nameEl) nameEl.textContent = state.student.name;
  if (majorEl) majorEl.textContent = `${state.student.major} · ${state.student.year}`;
  if (streakEl) streakEl.textContent = `${state.student.streakDays} Day Streak!`;
}

// ==========================================================================
// 8. Inspirational Quotes
// ==========================================================================
function initQuotes() {
  const randomIdx = Math.floor(Math.random() * QUOTES.length);
  const quoteEl = document.getElementById("dailyQuote");
  const authorEl = document.getElementById("dailyAuthor");
  if (quoteEl && authorEl) {
    quoteEl.textContent = `"${QUOTES[randomIdx].quote}"`;
    authorEl.textContent = `— ${QUOTES[randomIdx].author}`;
  }
}

// ==========================================================================
// 9. Tasks & Assignments Management
// ==========================================================================
function initTasks() {
  renderTasks();

  // Filter Pills
  document.querySelectorAll(".filter-pill[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill[data-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.taskFilter = btn.getAttribute("data-filter");
      renderTasks();
    });
  });

  // Course Filter
  document.getElementById("taskSubjectFilter")?.addEventListener("change", (e) => {
    state.taskSubjectFilter = e.target.value;
    renderTasks();
  });

  // Clear Completed
  document.getElementById("clearCompletedTasksBtn")?.addEventListener("click", () => {
    const beforeCount = state.tasks.length;
    state.tasks = state.tasks.filter(t => !t.completed);
    if (state.tasks.length < beforeCount) {
      saveStorage("tasks", state.tasks);
      renderTasks();
      updateDashboardOverview();
      showToast("Completed tasks cleared!");
    } else {
      showToast("No completed tasks to clear", "info");
    }
  });

  // Add Task Modal & Form
  document.getElementById("openAddTaskModalBtn")?.addEventListener("click", () => {
    document.getElementById("taskForm").reset();
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("taskDueDateInput").value = today;
    openModal("taskModal");
  });

  document.getElementById("taskForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTask = {
      id: "t_" + Date.now(),
      title: document.getElementById("taskTitleInput").value.trim(),
      course: document.getElementById("taskCourseInput").value.trim(),
      priority: document.getElementById("taskPriorityInput").value,
      dueDate: document.getElementById("taskDueDateInput").value,
      estHours: parseFloat(document.getElementById("taskEstHoursInput").value) || 1.0,
      notes: document.getElementById("taskNotesInput").value.trim(),
      completed: false
    };

    state.tasks.unshift(newTask);
    saveStorage("tasks", state.tasks);
    renderTasks();
    updateDashboardOverview();
    closeModal("taskModal");
    showToast("Assignment added to schedule!");
  });
}

function renderTasks() {
  const container = document.getElementById("taskListContainer");
  if (!container) return;

  // Filter Logic
  let filtered = state.tasks.filter(task => {
    if (state.taskFilter === "pending") return !task.completed;
    if (state.taskFilter === "completed") return task.completed;
    if (state.taskFilter === "high") return task.priority === "High";
    return true;
  });

  if (state.taskSubjectFilter !== "all") {
    filtered = filtered.filter(task => task.course.toLowerCase().includes(state.taskSubjectFilter.toLowerCase()));
  }

  // Update Counters
  const countAll = state.tasks.length;
  const countPending = state.tasks.filter(t => !t.completed).length;
  const countCompleted = state.tasks.filter(t => t.completed).length;
  const countHigh = state.tasks.filter(t => t.priority === "High" && !t.completed).length;

  document.getElementById("countAll").textContent = countAll;
  document.getElementById("countPending").textContent = countPending;
  document.getElementById("countCompleted").textContent = countCompleted;
  document.getElementById("countHigh").textContent = countHigh;

  const sidebarBadge = document.getElementById("sidebarTaskBadge");
  if (sidebarBadge) sidebarBadge.textContent = countPending;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="card p-4 text-center" style="padding: 2.5rem;">
        <p style="font-size: 2.5rem; margin-bottom: 0.5rem;">🎉</p>
        <h4>No assignments found!</h4>
        <p class="text-muted text-sm" style="margin-top: 0.25rem;">You are all caught up or no tasks match this filter.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(task => `
    <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
      <div class="task-left">
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTaskDone('${task.id}')" aria-label="Mark task done">
        <div class="task-content">
          <div class="task-title">${escapeHTML(task.title)}</div>
          <div class="task-meta">
            <span class="badge ${task.priority === 'High' ? 'badge-danger' : task.priority === 'Medium' ? 'badge-warning' : 'badge-subtle'}">
              ${task.priority} Priority
            </span>
            <span>📚 ${escapeHTML(task.course)}</span>
            <span>📅 Due: ${task.dueDate}</span>
            <span>⏱️ ${task.estHours}h est.</span>
          </div>
          ${task.notes ? `<p class="text-xs text-muted" style="margin-top: 4px;">📝 ${escapeHTML(task.notes)}</p>` : ''}
        </div>
      </div>
      <div class="task-right">
        <button class="btn btn-secondary btn-xs" onclick="deleteTask('${task.id}')" title="Delete Task">
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        </button>
      </div>
    </div>
  `).join("");
}

window.toggleTaskDone = function(id) {
  const task = state.tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveStorage("tasks", state.tasks);
    renderTasks();
    updateDashboardOverview();
    showToast(task.completed ? "Assignment marked as completed! 🎯" : "Assignment reopened");
  }
};

window.deleteTask = function(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveStorage("tasks", state.tasks);
  renderTasks();
  updateDashboardOverview();
  showToast("Assignment removed", "info");
};

// ==========================================================================
// 10. Class Timetable & Schedule
// ==========================================================================
function initSchedule() {
  renderSchedule();

  const dayTabs = document.querySelectorAll(".day-tab");
  dayTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      dayTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      state.currentDayTab = tab.getAttribute("data-day");
      renderSchedule();
    });
  });

  // Add Class Slot
  document.getElementById("openAddClassModalBtn")?.addEventListener("click", () => {
    document.getElementById("classForm").reset();
    document.getElementById("classDayInput").value = state.currentDayTab;
    openModal("classModal");
  });

  document.getElementById("classForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newClass = {
      id: "s_" + Date.now(),
      day: document.getElementById("classDayInput").value,
      code: document.getElementById("classCodeInput").value.trim(),
      name: document.getElementById("classNameInput").value.trim(),
      startTime: document.getElementById("classStartTimeInput").value,
      endTime: document.getElementById("classEndTimeInput").value,
      room: document.getElementById("classRoomInput").value.trim() || "Main Campus",
      instructor: document.getElementById("classInstructorInput").value.trim() || "TBD"
    };

    state.schedule.push(newClass);
    saveStorage("schedule", state.schedule);
    renderSchedule();
    updateDashboardOverview();
    closeModal("classModal");
    showToast("Class slot added to schedule!");
  });
}

function renderSchedule() {
  const container = document.getElementById("dayScheduleContainer");
  if (!container) return;

  const dayClasses = state.schedule.filter(s => s.day === state.currentDayTab);

  if (dayClasses.length === 0) {
    container.innerHTML = `
      <div class="card text-center" style="grid-column: 1 / -1; padding: 2.5rem;">
        <p style="font-size: 2.5rem; margin-bottom: 0.5rem;">🏖️</p>
        <h4>No classes on ${state.currentDayTab}</h4>
        <p class="text-muted text-sm" style="margin-top: 0.25rem;">Enjoy your study time or add a revision session slot!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = dayClasses.map(c => `
    <div class="class-card">
      <div class="class-time">${c.startTime} - ${c.endTime}</div>
      <div class="class-code">${escapeHTML(c.code)}</div>
      <div class="class-name">${escapeHTML(c.name)}</div>
      <div class="class-details">
        <span>📍 Room: ${escapeHTML(c.room)}</span>
        <span>👨‍🏫 Instructor: ${escapeHTML(c.instructor)}</span>
      </div>
      <div style="margin-top: 0.85rem; display: flex; justify-content: flex-end;">
        <button class="btn btn-secondary btn-xs" onclick="deleteClass('${c.id}')">Remove</button>
      </div>
    </div>
  `).join("");
}

window.deleteClass = function(id) {
  state.schedule = state.schedule.filter(s => s.id !== id);
  saveStorage("schedule", state.schedule);
  renderSchedule();
  updateDashboardOverview();
  showToast("Class slot deleted", "info");
};

// ==========================================================================
// 11. Pomodoro Focus Timer
// ==========================================================================
let timerInterval = null;
let timerSecondsLeft = 1500;
let timerTotalSeconds = 1500;
let isTimerRunning = false;
let currentTimerMode = "pomodoro";
let soundEnabled = true;

function initPomodoro() {
  const display = document.getElementById("timerDisplay");
  const progressCircle = document.getElementById("timerProgressCircle");
  const modeBtns = document.querySelectorAll(".pomo-mode-btn");
  const startPauseBtn = document.getElementById("timerStartPauseBtn");
  const resetBtn = document.getElementById("timerResetBtn");
  const soundToggleBtn = document.getElementById("timerSoundToggleBtn");

  updatePomoStatsUI();

  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      modeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentTimerMode = btn.getAttribute("data-mode");
      const duration = parseInt(btn.getAttribute("data-time"), 10);
      setTimerMode(currentTimerMode, duration);
    });
  });

  startPauseBtn?.addEventListener("click", () => {
    if (isTimerRunning) {
      pausePomodoroTimer();
    } else {
      startPomodoroTimer();
    }
  });

  resetBtn?.addEventListener("click", () => {
    resetPomodoroTimer();
  });

  soundToggleBtn?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.style.opacity = soundEnabled ? "1" : "0.4";
    showToast(soundEnabled ? "Timer chimes enabled 🔔" : "Timer chimes muted 🔕");
  });
}

function setTimerMode(mode, seconds) {
  clearInterval(timerInterval);
  isTimerRunning = false;
  timerTotalSeconds = seconds;
  timerSecondsLeft = seconds;
  updateTimerDisplay();
  updatePlayButtonUI();

  const labelEl = document.getElementById("timerStateLabel");
  if (labelEl) {
    labelEl.textContent = mode === "pomodoro" ? "Ready to Focus" : mode === "shortBreak" ? "Rest & Recharge" : "Extended Break";
  }
}

function startPomodoroTimer() {
  if (isTimerRunning) return;
  isTimerRunning = true;
  updatePlayButtonUI();

  const labelEl = document.getElementById("timerStateLabel");
  if (labelEl) {
    labelEl.textContent = currentTimerMode === "pomodoro" ? "Focusing..." : "On Break...";
  }

  timerInterval = setInterval(() => {
    if (timerSecondsLeft > 0) {
      timerSecondsLeft--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      isTimerRunning = false;
      playChime();
      handleTimerComplete();
    }
  }, 1000);
}

function pausePomodoroTimer() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  updatePlayButtonUI();
  const labelEl = document.getElementById("timerStateLabel");
  if (labelEl) labelEl.textContent = "Paused";
}

function resetPomodoroTimer() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  timerSecondsLeft = timerTotalSeconds;
  updateTimerDisplay();
  updatePlayButtonUI();
  const labelEl = document.getElementById("timerStateLabel");
  if (labelEl) labelEl.textContent = "Ready";
}

function updateTimerDisplay() {
  const display = document.getElementById("timerDisplay");
  const progressCircle = document.getElementById("timerProgressCircle");

  const mins = Math.floor(timerSecondsLeft / 60);
  const secs = timerSecondsLeft % 60;
  const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  if (display) display.textContent = timeStr;

  if (progressCircle) {
    const totalCircumference = 2 * Math.PI * 115; // ~722.5
    const progress = (timerTotalSeconds - timerSecondsLeft) / timerTotalSeconds;
    const offset = totalCircumference * (1 - progress);
    progressCircle.style.strokeDashoffset = offset;
  }
}

function updatePlayButtonUI() {
  const btnText = document.getElementById("timerBtnText");
  const playIcon = document.getElementById("timerPlayIcon");

  if (btnText) {
    btnText.textContent = isTimerRunning ? "Pause Session" : "Start Focus";
  }

  if (playIcon) {
    if (isTimerRunning) {
      playIcon.innerHTML = `<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>`;
    } else {
      playIcon.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
    }
  }
}

function handleTimerComplete() {
  updatePlayButtonUI();

  if (currentTimerMode === "pomodoro") {
    state.pomoStats.sessions += 1;
    state.pomoStats.minutes += Math.floor(timerTotalSeconds / 60);
    saveStorage("pomoStats", state.pomoStats);
    updatePomoStatsUI();
    updateDashboardOverview();
    showToast("🎉 Great job! Focus session completed! Take a well-earned break.");
  } else {
    showToast("Break finished! Ready to dive into the next session?");
  }
}

function updatePomoStatsUI() {
  const sessionCountEl = document.getElementById("pomoSessionCount");
  const totalMinsEl = document.getElementById("pomoTotalFocusMinutes");
  const goalEl = document.getElementById("pomoGoalPercent");

  if (sessionCountEl) sessionCountEl.textContent = state.pomoStats.sessions;
  if (totalMinsEl) totalMinsEl.textContent = `${state.pomoStats.minutes}m`;
  
  // Goal based on 4 hours (240 mins)
  const targetMins = 240;
  const pct = Math.min(100, Math.round((state.pomoStats.minutes / targetMins) * 100));
  if (goalEl) goalEl.textContent = `${pct}%`;
}

// Web Audio API Chime Synthesizer
function playChime() {
  if (!soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // Play a pleasant two-tone chime (E5 -> G#5 -> B5 chord)
    const notes = [659.25, 830.61, 987.77];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);

      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.12);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + i * 0.12 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.85);
    });
  } catch (e) {
    console.log("Audio not supported / autoplay restricted", e);
  }
}

// ==========================================================================
// 12. GPA Calculator
// ==========================================================================
function initGpa() {
  renderGpaTable();

  document.getElementById("addGpaCourseBtn")?.addEventListener("click", () => {
    const newCourse = {
      id: "g_" + Date.now(),
      code: "NEW101",
      title: "Elective Course",
      credits: 3.0,
      grade: "A"
    };
    state.gpaCourses.push(newCourse);
    saveStorage("gpaCourses", state.gpaCourses);
    renderGpaTable();
    showToast("Added new course row to GPA calculator");
  });
}

function renderGpaTable() {
  const tbody = document.getElementById("gpaTableBody");
  if (!tbody) return;

  tbody.innerHTML = state.gpaCourses.map((c, idx) => `
    <tr>
      <td>
        <input type="text" class="form-input form-input-sm" value="${escapeHTML(c.code)}: ${escapeHTML(c.title)}" onchange="updateGpaCourse(${idx}, 'title', this.value)" style="min-width: 180px;">
      </td>
      <td>
        <input type="number" class="form-input form-input-sm" min="0.5" max="10" step="0.5" value="${c.credits}" onchange="updateGpaCourse(${idx}, 'credits', this.value)" style="width: 80px;">
      </td>
      <td>
        <select class="form-select form-input-sm" onchange="updateGpaCourse(${idx}, 'grade', this.value)">
          ${Object.keys(GRADE_POINTS).map(g => `<option value="${g}" ${c.grade === g ? 'selected' : ''}>${g} (${GRADE_POINTS[g].toFixed(1)})</option>`).join("")}
        </select>
      </td>
      <td>
        <strong>${(c.credits * (GRADE_POINTS[c.grade] || 0)).toFixed(1)}</strong>
      </td>
      <td>
        <button class="btn btn-danger btn-xs" onclick="deleteGpaCourse(${idx})" title="Delete">✕</button>
      </td>
    </tr>
  `).join("");

  calculateGpaMetrics();
}

window.updateGpaCourse = function(idx, field, value) {
  if (field === "credits") {
    state.gpaCourses[idx].credits = parseFloat(value) || 0;
  } else if (field === "grade") {
    state.gpaCourses[idx].grade = value;
  } else if (field === "title") {
    state.gpaCourses[idx].title = value;
  }
  saveStorage("gpaCourses", state.gpaCourses);
  calculateGpaMetrics();
};

window.deleteGpaCourse = function(idx) {
  state.gpaCourses.splice(idx, 1);
  saveStorage("gpaCourses", state.gpaCourses);
  renderGpaTable();
  showToast("Course removed");
};

function calculateGpaMetrics() {
  let totalCredits = 0;
  let totalPoints = 0;

  state.gpaCourses.forEach(c => {
    const cred = parseFloat(c.credits) || 0;
    const pts = GRADE_POINTS[c.grade] || 0;
    totalCredits += cred;
    totalPoints += (cred * pts);
  });

  const gpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";

  document.getElementById("calculatedGpa").textContent = gpa;
  document.getElementById("gpaTotalCredits").textContent = totalCredits.toFixed(1);
  document.getElementById("gpaTotalPoints").textContent = totalPoints.toFixed(1);

  const previewEl = document.getElementById("statGpaPreview");
  if (previewEl) previewEl.textContent = gpa;

  // Honors Badge
  const honorEl = document.getElementById("gpaHonorStatus");
  if (honorEl) {
    const numGpa = parseFloat(gpa);
    if (numGpa >= 3.8) {
      honorEl.textContent = "First Class Honours (Dean's List)";
      honorEl.className = "badge badge-success";
    } else if (numGpa >= 3.5) {
      honorEl.textContent = "Second Class (Upper Division)";
      honorEl.className = "badge badge-accent";
    } else if (numGpa >= 3.0) {
      honorEl.textContent = "Good Standing";
      honorEl.className = "badge badge-subtle";
    } else {
      honorEl.textContent = "Needs Improvement";
      honorEl.className = "badge badge-warning";
    }
  }
}

// ==========================================================================
// 13. Study Notes & Scratchpad
// ==========================================================================
function initNotes() {
  renderNotes();

  // Notes Tag Filter
  document.querySelectorAll(".filter-pill[data-notetag]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill[data-notetag]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.noteTagFilter = btn.getAttribute("data-notetag");
      renderNotes();
    });
  });

  // Notes Search Filter
  document.getElementById("searchNotesInput")?.addEventListener("input", (e) => {
    renderNotes(e.target.value.toLowerCase());
  });

  // Add Note Modal
  document.getElementById("openAddNoteModalBtn")?.addEventListener("click", () => {
    document.getElementById("noteForm").reset();
    openModal("noteModal");
  });

  document.getElementById("noteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newNote = {
      id: "n_" + Date.now(),
      title: document.getElementById("noteTitleInput").value.trim(),
      tag: document.getElementById("noteTagInput").value,
      color: document.getElementById("noteColorInput").value,
      content: document.getElementById("noteContentInput").value.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    state.notes.unshift(newNote);
    saveStorage("notes", state.notes);
    renderNotes();
    closeModal("noteModal");
    showToast("Sticky note pinned to board!");
  });

  // Scratchpad logic
  const scratchEl = document.getElementById("quickScratchpad");
  if (scratchEl) {
    scratchEl.value = state.scratchpad;
    scratchEl.addEventListener("input", (e) => {
      state.scratchpad = e.target.value;
      saveStorage("scratchpad", state.scratchpad);
      const status = document.getElementById("scratchSavedStatus");
      if (status) status.textContent = "Saved...";
    });
  }

  document.getElementById("clearScratchpadBtn")?.addEventListener("click", () => {
    if (scratchEl) {
      scratchEl.value = "";
      state.scratchpad = "";
      saveStorage("scratchpad", "");
      showToast("Scratchpad cleared");
    }
  });
}

function renderNotes(searchQuery = "") {
  const container = document.getElementById("notesContainer");
  if (!container) return;

  let filtered = state.notes;
  if (state.noteTagFilter !== "all") {
    filtered = filtered.filter(n => n.tag === state.noteTagFilter);
  }

  if (searchQuery) {
    filtered = filtered.filter(n => n.title.toLowerCase().includes(searchQuery) || n.content.toLowerCase().includes(searchQuery));
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="card p-4 text-center" style="grid-column: 1 / -1; padding: 2.5rem;">
        <p style="font-size: 2.5rem; margin-bottom: 0.5rem;">📌</p>
        <h4>No sticky notes found</h4>
        <p class="text-muted text-sm">Pin key formulas, lecture takeaways, and exam tips here.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(note => `
    <div class="note-card ${note.color}">
      <span class="note-pin">📌</span>
      <div class="note-header">
        <div class="note-title">${escapeHTML(note.title)}</div>
        <span class="note-tag">${note.tag}</span>
      </div>
      <div class="note-body">${escapeHTML(note.content)}</div>
      <div class="note-footer">
        <span>${note.date}</span>
        <button class="btn btn-xs" style="background: rgba(0,0,0,0.1); border: none;" onclick="deleteNote('${note.id}')">Delete</button>
      </div>
    </div>
  `).join("");
}

window.deleteNote = function(id) {
  state.notes = state.notes.filter(n => n.id !== id);
  saveStorage("notes", state.notes);
  renderNotes();
  showToast("Note deleted", "info");
};

// ==========================================================================
// 14. Active Recall Flashcards Deck
// ==========================================================================
function initFlashcards() {
  renderFlashcardDeck();
  initMiniFlashcard();

  const deckSelect = document.getElementById("flashcardDeckSelect");
  deckSelect?.addEventListener("change", (e) => {
    state.currentDeck = e.target.value;
    state.currentCardIndex = 0;
    renderFlashcardDeck();
  });

  const mainCard = document.getElementById("mainFlashcard");
  mainCard?.addEventListener("click", () => {
    mainCard.classList.toggle("flipped");
  });

  document.getElementById("prevCardBtn")?.addEventListener("click", () => {
    const deck = state.flashcards[state.currentDeck] || [];
    if (deck.length === 0) return;
    state.currentCardIndex = (state.currentCardIndex - 1 + deck.length) % deck.length;
    renderFlashcardDeck();
  });

  document.getElementById("nextCardBtn")?.addEventListener("click", () => {
    const deck = state.flashcards[state.currentDeck] || [];
    if (deck.length === 0) return;
    state.currentCardIndex = (state.currentCardIndex + 1) % deck.length;
    renderFlashcardDeck();
  });

  // Self Evaluation Buttons
  document.getElementById("evalEasyBtn")?.addEventListener("click", () => {
    showToast("Great! Marked as Mastered 🌟");
    document.getElementById("nextCardBtn")?.click();
  });

  document.getElementById("evalMediumBtn")?.addEventListener("click", () => {
    showToast("Good recall! Scheduled for next review 👍");
    document.getElementById("nextCardBtn")?.click();
  });

  document.getElementById("evalHardBtn")?.addEventListener("click", () => {
    showToast("Will repeat this card soon! 🔄", "warning");
    document.getElementById("nextCardBtn")?.click();
  });

  // Add Flashcard Modal
  document.getElementById("openAddFlashcardModalBtn")?.addEventListener("click", () => {
    document.getElementById("flashcardForm").reset();
    document.getElementById("flashDeckInput").value = state.currentDeck;
    openModal("flashcardModal");
  });

  document.getElementById("flashcardForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const deckName = document.getElementById("flashDeckInput").value.trim() || "Custom";
    const q = document.getElementById("flashQuestionInput").value.trim();
    const a = document.getElementById("flashAnswerInput").value.trim();

    if (!state.flashcards[deckName]) {
      state.flashcards[deckName] = [];
    }

    state.flashcards[deckName].push({ q, a });
    saveStorage("flashcards", state.flashcards);

    state.currentDeck = deckName;
    state.currentCardIndex = state.flashcards[deckName].length - 1;
    renderFlashcardDeck();
    closeModal("flashcardModal");
    showToast("Flashcard added to deck!");
  });
}

function renderFlashcardDeck() {
  const mainCard = document.getElementById("mainFlashcard");
  if (!mainCard) return;

  mainCard.classList.remove("flipped");

  const deck = state.flashcards[state.currentDeck] || [];
  const counterEl = document.getElementById("cardCounterDisplay");
  const deckTagEl = document.getElementById("mainCardDeckTag");
  const qEl = document.getElementById("mainCardQuestion");
  const aEl = document.getElementById("mainCardAnswer");

  if (deck.length === 0) {
    if (qEl) qEl.textContent = "No cards in this deck yet!";
    if (aEl) aEl.textContent = "Click 'Add Flashcard' to create your first question and answer pair.";
    if (counterEl) counterEl.textContent = "0 / 0";
    return;
  }

  if (state.currentCardIndex >= deck.length) {
    state.currentCardIndex = 0;
  }

  const current = deck[state.currentCardIndex];
  if (deckTagEl) deckTagEl.textContent = state.currentDeck;
  if (qEl) qEl.textContent = current.q;
  if (aEl) aEl.textContent = current.a;
  if (counterEl) counterEl.textContent = `${state.currentCardIndex + 1} / ${deck.length}`;
}

// Mini Flashcard widget on overview
let miniIdx = 0;
function initMiniFlashcard() {
  const allCards = Object.values(state.flashcards).flat();
  const promptEl = document.getElementById("miniCardPrompt");
  const answerEl = document.getElementById("miniCardAnswer");
  const flipBtn = document.getElementById("miniFlipBtn");
  const nextBtn = document.getElementById("miniNextBtn");

  function updateMini() {
    if (allCards.length === 0) return;
    const card = allCards[miniIdx % allCards.length];
    if (promptEl) promptEl.textContent = card.q;
    if (answerEl) {
      answerEl.textContent = card.a;
      answerEl.classList.add("hidden");
    }
  }

  flipBtn?.addEventListener("click", () => {
    answerEl?.classList.toggle("hidden");
  });

  nextBtn?.addEventListener("click", () => {
    miniIdx++;
    updateMini();
  });

  updateMini();
}

// ==========================================================================
// 15. Resource Vault & Custom Links
// ==========================================================================
function initResources() {
  renderResources();

  document.getElementById("openAddResourceModalBtn")?.addEventListener("click", () => {
    document.getElementById("resourceForm").reset();
    openModal("resourceModal");
  });

  document.getElementById("resourceForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newRes = {
      id: "r_" + Date.now(),
      title: document.getElementById("resTitleInput").value.trim(),
      url: document.getElementById("resUrlInput").value.trim(),
      category: document.getElementById("resCategoryInput").value,
      icon: document.getElementById("resIconInput").value.trim() || "🔗",
      desc: document.getElementById("resDescInput").value.trim() || "Academic bookmark"
    };

    state.resources.unshift(newRes);
    saveStorage("resources", state.resources);
    renderResources();
    closeModal("resourceModal");
    showToast("Resource bookmark added!");
  });
}

function renderResources() {
  const container = document.getElementById("resourceVaultGrid");
  if (!container) return;

  container.innerHTML = state.resources.map(res => `
    <div class="resource-card">
      <div>
        <div class="resource-top">
          <div class="resource-icon">${res.icon}</div>
          <div>
            <div class="resource-title">${escapeHTML(res.title)}</div>
            <span class="badge badge-subtle text-xs">${res.category}</span>
          </div>
        </div>
        <p class="resource-desc">${escapeHTML(res.desc)}</p>
      </div>
      <div class="resource-footer">
        <a href="${escapeHTML(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">
          Open Link ↗
        </a>
        <button class="btn btn-secondary btn-xs" onclick="deleteResource('${res.id}')">Remove</button>
      </div>
    </div>
  `).join("");
}

window.deleteResource = function(id) {
  state.resources = state.resources.filter(r => r.id !== id);
  saveStorage("resources", state.resources);
  renderResources();
  showToast("Resource bookmark deleted");
};

// ==========================================================================
// 16. Dashboard Overview Aggregator
// ==========================================================================
function updateDashboardOverview() {
  // Stat Metrics
  const pendingTasks = state.tasks.filter(t => !t.completed);
  const pendingEl = document.getElementById("statPendingTasks");
  if (pendingEl) pendingEl.textContent = pendingTasks.length;

  const hoursEl = document.getElementById("statStudyHours");
  if (hoursEl) hoursEl.textContent = `${(state.pomoStats.minutes / 60).toFixed(1)} hrs`;

  // Upcoming / Urgent Task List on Overview
  const urgentList = document.getElementById("dashboardTaskList");
  if (urgentList) {
    if (pendingTasks.length === 0) {
      urgentList.innerHTML = `<p class="text-sm text-muted text-center p-3">🎉 All assignments complete for this week!</p>`;
    } else {
      urgentList.innerHTML = pendingTasks.slice(0, 3).map(task => `
        <div class="urgent-task-item ${task.priority === 'High' ? 'urgent-high' : ''}">
          <div>
            <strong class="text-sm" style="display: block;">${escapeHTML(task.title)}</strong>
            <span class="text-xs text-muted">📚 ${escapeHTML(task.course)} · 📅 Due ${task.dueDate}</span>
          </div>
          <button class="btn btn-secondary btn-xs" onclick="toggleTaskDone('${task.id}')">Done</button>
        </div>
      `).join("");
    }
  }

  // Today's Lectures on Overview (Wednesday by default)
  const schedList = document.getElementById("dashboardScheduleList");
  const todayClasses = state.schedule.filter(s => s.day === "Wednesday");
  if (schedList) {
    if (todayClasses.length === 0) {
      schedList.innerHTML = `<p class="text-sm text-muted text-center p-3">No lectures scheduled today.</p>`;
    } else {
      schedList.innerHTML = todayClasses.map(c => `
        <div class="timeline-item">
          <div class="timeline-time">${c.startTime}</div>
          <div>
            <strong class="text-sm" style="display: block;">${escapeHTML(c.name)} (${escapeHTML(c.code)})</strong>
            <span class="text-xs text-muted">📍 ${escapeHTML(c.room)} · 👨‍🏫 ${escapeHTML(c.instructor)}</span>
          </div>
        </div>
      `).join("");
    }
  }
}

// ==========================================================================
// 17. Modal Windows System
// ==========================================================================
function initModals() {
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-close");
      closeModal(modalId);
    });
  });

  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        overlay.classList.remove("active");
      }
    });
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("active");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("active");
}

// ==========================================================================
// 18. Global Search
// ==========================================================================
function initGlobalSearch() {
  const searchInput = document.getElementById("globalSearchInput");
  searchInput?.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) return;

    // Filter tasks and switch to tasks tab if searching tasks
    const hasMatchingTask = state.tasks.some(t => t.title.toLowerCase().includes(query) || t.course.toLowerCase().includes(query));
    if (hasMatchingTask) {
      document.getElementById("tabNavTasks")?.click();
      state.taskFilter = "all";
      renderTasks();
    }
  });
}

// Helper for XSS prevention
function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
