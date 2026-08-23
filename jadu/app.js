/**
 * StudySphere - Complete Student Dashboard & Productivity Hub
 * Multi-Profile Management System with 10 Pre-Loaded Workspaces
 * Modular, Accessible, and LocalStorage-Persisted Logic
 */

// ==========================================================================
// 1. Initial State & Seed Database (10 Pre-Loaded Student Profiles)
// ==========================================================================

const GRADE_POINTS = {
  "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7, "D+": 1.3, "D": 1.0, "F": 0.0
};

const QUOTES = [
  { quote: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { quote: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King" },
  { quote: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { quote: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
  { quote: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" }
];

const DEFAULT_PROFILES = [
  {
    id: "p1",
    name: "Alex Morgan",
    major: "Computer Science & AI",
    category: "Computer Science",
    year: "Year 2",
    email: "alex.morgan@university.edu",
    bio: "Specializing in Distributed Systems & Deep Learning algorithms. Open-source contributor.",
    status: "Active 🚀",
    palette: "indigo",
    targetGpa: 3.90,
    currentGpa: 3.85,
    streakDays: 7,
    avatar: "AM",
    createdAt: "2026-09-01",
    tasks: [
      { id: "t1_1", title: "CS201: Implement Red-Black Balanced Trees", course: "Computer Science", priority: "High", dueDate: "2026-10-16", estHours: 3.5, notes: "Include unit tests and edge cases for tree rotations.", completed: false },
      { id: "t1_2", title: "MATH204: Linear Algebra Problem Set #4", course: "Mathematics", priority: "Medium", dueDate: "2026-10-18", estHours: 2.0, notes: "Eigenvectors, eigenvalues, and diagonal matrices.", completed: false },
      { id: "t1_3", title: "PHYS102: Electromagnetism Lab Report", course: "Physics", priority: "High", dueDate: "2026-10-15", estHours: 2.5, notes: "Format in IEEE two-column format with circuit diagrams.", completed: false },
      { id: "t1_4", title: "ENG210: Literature Review Essay Draft", course: "English", priority: "Low", dueDate: "2026-10-22", estHours: 1.5, notes: "Topic: Technological Ethics in 21st Century Sci-Fi.", completed: true }
    ],
    schedule: [
      { id: "s1_1", day: "Monday", code: "CS201", name: "Data Structures & Algorithms", startTime: "09:00", endTime: "10:30", room: "Tech Hall 301", instructor: "Dr. Alan Turing" },
      { id: "s1_2", day: "Monday", code: "MATH204", name: "Linear Algebra & Matrix Analysis", startTime: "11:00", endTime: "12:30", room: "Math Science 104", instructor: "Prof. Katherine Johnson" },
      { id: "s1_3", day: "Wednesday", code: "CS201", name: "Data Structures Lab & Recitation", startTime: "10:00", endTime: "11:30", room: "Computing Lab B", instructor: "Dr. Alan Turing" },
      { id: "s1_4", day: "Wednesday", code: "PHYS102", name: "Physics: Fields & Waves", startTime: "13:00", endTime: "14:30", room: "Science Auditorium 2", instructor: "Dr. Richard Feynman" },
      { id: "s1_5", day: "Thursday", code: "ENG210", name: "Modern Academic Composition", startTime: "14:00", endTime: "15:30", room: "Humanities Hall 12", instructor: "Prof. Maya Angelou" },
      { id: "s1_6", day: "Friday", code: "CS205", name: "Computer Architecture & Logic Design", startTime: "09:30", endTime: "11:00", room: "Tech Hall 205", instructor: "Dr. Grace Hopper" }
    ],
    gpaCourses: [
      { id: "g1_1", code: "CS201", title: "Data Structures & Algorithms", credits: 4.0, grade: "A" },
      { id: "g1_2", code: "MATH204", title: "Linear Algebra", credits: 4.0, grade: "A-" },
      { id: "g1_3", code: "PHYS102", title: "Electromagnetism & Labs", credits: 4.0, grade: "B+" },
      { id: "g1_4", code: "ENG210", title: "Technical Writing", credits: 3.0, grade: "A" },
      { id: "g1_5", code: "CS205", title: "Computer Architecture", credits: 3.0, grade: "A" }
    ],
    notes: [
      { id: "n1_1", title: "⚡ Master Theorem for Recurrences", tag: "Exam Prep", color: "note-amber", content: "T(n) = aT(n/b) + f(n)\nCase 1: if f(n) = O(n^(log_b(a) - e)), then T(n) = Theta(n^(log_b a))\nCase 2: if f(n) = Theta(n^(log_b a)), then T(n) = Theta(n^(log_b a) * log n)", date: "Oct 12, 2026" },
      { id: "n1_2", title: "📐 Matrix Invertibility Conditions", tag: "Formulas", color: "note-blue", content: "A is invertible (non-singular) iff:\n1. det(A) != 0\n2. Nullity(A) = 0\n3. Columns are linearly independent\n4. Zero is NOT an eigenvalue", date: "Oct 10, 2026" },
      { id: "n1_3", title: "🔬 Maxwell's Equations Cheat Sheet", tag: "Reading", color: "note-emerald", content: "1. Gauss's Law: div(E) = rho / eps_0\n2. Gauss's Law for Magnetism: div(B) = 0\n3. Faraday's Law: curl(E) = -dB/dt\n4. Ampere-Maxwell: curl(B) = mu_0*J + mu_0*eps_0*dE/dt", date: "Oct 08, 2026" }
    ],
    flashcards: {
      "Computer Science": [
        { q: "What is the time complexity of searching in a Balanced BST (AVL/Red-Black)?", a: "O(log n) for search, insert, and delete operations." },
        { q: "What is the difference between a Process and a Thread?", a: "A process is an executing program with its own memory space. A thread is an execution unit inside a process that shares memory and file descriptors." },
        { q: "Explain the ACID properties in database management systems.", a: "Atomicity (all or nothing), Consistency (valid state transitions), Isolation (concurrent executions are decoupled), and Durability (committed data is saved)." }
      ],
      "Calculus": [
        { q: "What is the derivative of sin(x) and cos(x)?", a: "d/dx[sin(x)] = cos(x) and d/dx[cos(x)] = -sin(x)." },
        { q: "State the Fundamental Theorem of Calculus (Part 1).", a: "If f is continuous on [a, b] and F(x) = ∫_a^x f(t)dt, then F'(x) = f(x)." }
      ]
    },
    resources: [
      { id: "r1_1", title: "Google Scholar", category: "Research & Papers", icon: "🎓", url: "https://scholar.google.com", desc: "Search scholarly literature across disciplines, patents, and legal cases." },
      { id: "r1_2", title: "Wolfram Alpha", category: "Math & Science", icon: "🧮", url: "https://www.wolframalpha.com", desc: "Computational intelligence engine for calculus, algebra, and physics." },
      { id: "r1_3", title: "MIT OpenCourseWare", category: "Library & Reference", icon: "🏛️", url: "https://ocw.mit.edu", desc: "Free lecture notes, exams, and videos from 2,500+ MIT courses." }
    ],
    scratchpad: "Review Chapter 4 before Wednesday's lecture.\nOffice hours: Thursday 2 PM @ Room 304.",
    pomoStats: { sessions: 5, minutes: 125 }
  },
  {
    id: "p2",
    name: "Sophia Chen",
    major: "Biomedical Engineering & Pre-Med",
    category: "Medical",
    year: "Year 3",
    email: "sophia.chen@med.university.edu",
    bio: "Tissue engineering researcher and MCAT aspirant. Aspiring pediatric orthopedic surgeon.",
    status: "In Lab 🔬",
    palette: "emerald",
    targetGpa: 3.95,
    currentGpa: 3.92,
    streakDays: 14,
    avatar: "SC",
    createdAt: "2026-09-02",
    tasks: [
      { id: "t2_1", title: "BME301: Polymeric Scaffold Tensile Testing Analysis", course: "Biomedical Eng", priority: "High", dueDate: "2026-10-17", estHours: 3.0, notes: "Calculate Young's modulus and yield strength curves.", completed: false },
      { id: "t2_2", title: "CHEM220: Organic Synthesis Mechanism Problem Set 6", course: "Organic Chemistry", priority: "High", dueDate: "2026-10-19", estHours: 2.5, notes: "Aldol condensation and Michael addition mechanisms.", completed: false },
      { id: "t2_3", title: "BIO340: Action Potential Propagation Lab Report", course: "Physiology", priority: "Medium", dueDate: "2026-10-21", estHours: 2.0, notes: "Squid giant axon voltage clamp data interpretation.", completed: false },
      { id: "t2_4", title: "MCAT: Section Bank Biology/Biochem 60 Questions", course: "Pre-Med Prep", priority: "High", dueDate: "2026-10-24", estHours: 2.0, notes: "Focus on enzyme inhibition graphs and metabolic pathways.", completed: true }
    ],
    schedule: [
      { id: "s2_1", day: "Monday", code: "BME301", name: "Biomechanics & Biomaterials", startTime: "08:30", endTime: "10:00", room: "BioEng 201", instructor: "Dr. Robert Langer" },
      { id: "s2_2", day: "Monday", code: "CHEM220", name: "Organic Chemistry II Lecture", startTime: "13:00", endTime: "14:30", room: "Chem Science 102", instructor: "Prof. Carolyn Bertozzi" },
      { id: "s2_3", day: "Wednesday", code: "BIO340", name: "Cellular Physiology Lab", startTime: "09:00", endTime: "11:30", room: "Health Science 405", instructor: "Dr. Elizabeth Blackburn" },
      { id: "s2_4", day: "Thursday", code: "MATH215", name: "Biostatistics & Clinical Trials", startTime: "14:00", endTime: "15:30", room: "Med Quad 110", instructor: "Prof. Ronald Fisher" },
      { id: "s2_5", day: "Friday", code: "BME390", name: "Tissue Engineering Colloquium", startTime: "10:00", endTime: "12:00", room: "BioTech Hall 3", instructor: "Dr. Jennifer Doudna" }
    ],
    gpaCourses: [
      { id: "g2_1", code: "BME301", title: "Biomechanics & Biomaterials", credits: 4.0, grade: "A" },
      { id: "g2_2", code: "CHEM220", title: "Organic Chemistry II", credits: 4.0, grade: "A" },
      { id: "g2_3", code: "BIO340", title: "Cellular Physiology", credits: 4.0, grade: "A-" },
      { id: "g2_4", code: "MATH215", title: "Biostatistics", credits: 3.0, grade: "A" },
      { id: "g2_5", code: "BME390", title: "Tissue Engineering Seminar", credits: 2.0, grade: "A" }
    ],
    notes: [
      { id: "n2_1", title: "🧪 Michaelis-Menten Enzyme Kinetics", tag: "Formulas", color: "note-emerald", content: "v0 = (Vmax * [S]) / (Km + [S])\nLineweaver-Burk: 1/v0 = (Km/Vmax)*(1/[S]) + 1/Vmax\nCompetitive: Km increases, Vmax unchanged\nNon-competitive: Vmax decreases, Km unchanged", date: "Oct 14, 2026" },
      { id: "n2_2", title: "🩸 Henderson-Hasselbalch Buffer Equation", tag: "Exam Prep", color: "note-blue", content: "pH = pKa + log([A-] / [HA])\nBlood buffer system: CO2 + H2O <-> H2CO3 <-> HCO3- + H+\nNormal blood pH = 7.35 - 7.45", date: "Oct 11, 2026" }
    ],
    flashcards: {
      "Biochemistry": [
        { q: "What are the 3 irreversible rate-limiting steps of Glycolysis?", a: "1. Hexokinase (Glucose -> G6P)\n2. Phosphofructokinase-1 / PFK-1 (F6P -> F-1,6-BP)\n3. Pyruvate Kinase (PEP -> Pyruvate)" },
        { q: "Which amino acids contain aromatic side chains?", a: "Phenylalanine (Phe, F), Tyrosine (Tyr, Y), and Tryptophan (Trp, W)." }
      ],
      "Human Physiology": [
        { q: "What happens during cardiac ventricular isovolumetric contraction?", a: "Ventricles contract with both AV and semilunar valves closed; ventricular pressure rises rapidly with no change in volume." }
      ]
    },
    resources: [
      { id: "r2_1", title: "NCBI PubMed", category: "Research & Papers", icon: "🧬", url: "https://pubmed.ncbi.nlm.nih.gov", desc: "Biomedical literature and clinical life science articles." },
      { id: "r2_2", title: "UWorld MCAT Portal", category: "Study Tools", icon: "🩺", url: "https://www.uworld.com", desc: "Interactive medical question banks and detailed rationales." }
    ],
    scratchpad: "Order new collagen scaffold reagents before Friday.\nLab meeting at 9 AM Tuesday with Dr. Langer.",
    pomoStats: { sessions: 11, minutes: 275 }
  },
  {
    id: "p3",
    name: "Marcus Vance",
    major: "Mechanical & Aerospace Engineering",
    category: "Engineering",
    year: "Year 4",
    email: "m.vance@aero.university.edu",
    bio: "Formula SAE Chassis Lead & Propulsion Dynamics enthusiast. Rocketry team co-captain.",
    status: "CAD Designing ⚙️",
    palette: "amber",
    targetGpa: 3.75,
    currentGpa: 3.70,
    streakDays: 12,
    avatar: "MV",
    createdAt: "2026-09-03",
    tasks: [
      { id: "t3_1", title: "ME410: Supersonic De Laval Nozzle CFD Simulation", course: "Fluid Dynamics", priority: "High", dueDate: "2026-10-18", estHours: 4.0, notes: "ANSYS Fluent simulation for shockwave boundary interaction.", completed: false },
      { id: "t3_2", title: "AERO320: Hohmann Transfer Orbit Delta-V Calculation", course: "Orbital Mechanics", priority: "High", dueDate: "2026-10-20", estHours: 2.5, notes: "Earth-to-Mars synodic period and velocity impulses.", completed: false },
      { id: "t3_3", title: "CAPSTONE: Formula SAE Impact Attenuator FEA", course: "Senior Capstone", priority: "High", dueDate: "2026-10-23", estHours: 3.5, notes: "Crush deformation energy absorption compliance report.", completed: false }
    ],
    schedule: [
      { id: "s3_1", day: "Monday", code: "ME410", name: "Compressible Fluid Dynamics", startTime: "10:00", endTime: "11:30", room: "Aero Lab 101", instructor: "Dr. Theodore von Kármán" },
      { id: "s3_2", day: "Tuesday", code: "AERO320", name: "Orbital Mechanics & Astrodynamics", startTime: "09:00", endTime: "10:30", room: "Eng Hall 304", instructor: "Prof. Robert Goddard" },
      { id: "s3_3", day: "Wednesday", code: "ME450", name: "Applied Thermodynamics II", startTime: "11:00", endTime: "12:30", room: "Thermal Lab 202", instructor: "Dr. Sadi Carnot" },
      { id: "s3_4", day: "Thursday", code: "ME490", name: "Senior Capstone Design Studio", startTime: "13:00", endTime: "16:00", room: "MakerSpace Bay 4", instructor: "Prof. Kelly Johnson" }
    ],
    gpaCourses: [
      { id: "g3_1", code: "ME410", title: "Compressible Fluid Dynamics", credits: 4.0, grade: "A-" },
      { id: "g3_2", code: "AERO320", title: "Orbital Mechanics", credits: 3.5, grade: "A" },
      { id: "g3_3", code: "ME450", title: "Thermodynamics II", credits: 3.5, grade: "B+" },
      { id: "g3_4", code: "ME490", title: "Senior Capstone Design", credits: 4.0, grade: "A" }
    ],
    notes: [
      { id: "n3_1", title: "🚀 Tsiolkovsky Rocket Equation", tag: "Formulas", color: "note-amber", content: "Delta-V = Isp * g0 * ln(m0 / mf)\nwhere Isp = specific impulse (s), g0 = 9.80665 m/s2,\nm0 = initial wet mass, mf = dry mass.", date: "Oct 13, 2026" }
    ],
    flashcards: {
      "Aerodynamics": [
        { q: "What is the Mach Angle formula in supersonic flow?", a: "sin(mu) = 1 / M, where M is the Mach number (M > 1)." },
        { q: "Explain the purpose of boundary layer control (BLC).", a: "To delay flow separation, reduce pressure drag, and increase maximum lift coefficient." }
      ]
    },
    resources: [
      { id: "r3_1", title: "NASA Technical Reports Server", category: "Research", icon: "🛰️", url: "https://ntrs.nasa.gov", desc: "Aerospace papers, flight research, and propulsion specifications." }
    ],
    scratchpad: "CAD review with chassis subteam at 5 PM.\nPrint wind tunnel test coupons on Markforged.",
    pomoStats: { sessions: 8, minutes: 200 }
  },
  {
    id: "p4",
    name: "Elena Rostova",
    major: "Data Science & Quantitative Finance",
    category: "Finance",
    year: "Year 3",
    email: "elena.rostova@finance.university.edu",
    bio: "Algorithmic trading researcher, stochastic calculus fanatic, and fintech builder.",
    status: "Backtesting 📈",
    palette: "purple",
    targetGpa: 4.00,
    currentGpa: 3.98,
    streakDays: 21,
    avatar: "ER",
    createdAt: "2026-09-04",
    tasks: [
      { id: "t4_1", title: "STAT410: Itô's Lemma & Geometric Brownian Motion Proofs", course: "Stochastic Calc", priority: "High", dueDate: "2026-10-17", estHours: 3.0, notes: "Derive drift and diffusion terms for log-normal assets.", completed: false },
      { id: "t4_2", title: "FIN401: Black-Scholes Greeks Hedging Simulation", course: "Derivatives", priority: "High", dueDate: "2026-10-21", estHours: 2.5, notes: "Implement Delta-Gamma dynamic neutral hedging in Python.", completed: false }
    ],
    schedule: [
      { id: "s4_1", day: "Monday", code: "STAT410", name: "Stochastic Calculus for Finance", startTime: "11:00", endTime: "12:30", room: "Math Tower 402", instructor: "Dr. Kiyosi Itô" },
      { id: "s4_2", day: "Tuesday", code: "FIN401", name: "Derivatives & Option Pricing", startTime: "14:00", endTime: "15:30", room: "Business Hall 210", instructor: "Prof. Fischer Black" },
      { id: "s4_3", day: "Wednesday", code: "CS380", name: "Deep Learning for Sequence Modeling", startTime: "13:00", endTime: "14:30", room: "Tech Center 108", instructor: "Dr. Yann LeCun" }
    ],
    gpaCourses: [
      { id: "g4_1", code: "STAT410", title: "Stochastic Calculus", credits: 4.0, grade: "A" },
      { id: "g4_2", code: "FIN401", title: "Derivatives Pricing", credits: 4.0, grade: "A" },
      { id: "g4_3", code: "CS380", title: "Deep Learning", credits: 4.0, grade: "A" }
    ],
    notes: [
      { id: "n4_1", title: "📈 Black-Scholes Differential Equation", tag: "Formulas", color: "note-purple", content: "dF/dt + 0.5*sigma^2*S^2*(d2F/dS2) + r*S*(dF/dS) - r*F = 0\nCall Price = S*N(d1) - K*e^(-rT)*N(d2)", date: "Oct 12, 2026" }
    ],
    flashcards: {
      "Quantitative Finance": [
        { q: "What is Put-Call Parity?", a: "C - P = S - K * e^(-rT)\nWhere C = Call, P = Put, S = Spot, K = Strike." }
      ]
    },
    resources: [
      { id: "r4_1", title: "arXiv Quantitative Finance", category: "Research", icon: "📊", url: "https://arxiv.org/archive/q-fin", desc: "Pricing, portfolio management, and statistical finance preprints." }
    ],
    scratchpad: "Submit quant internship application before Friday 11:59 PM.",
    pomoStats: { sessions: 16, minutes: 400 }
  },
  {
    id: "p5",
    name: "David Kim",
    major: "Neuroscience & Cognitive Psychology",
    category: "Science",
    year: "Year 2",
    email: "david.kim@neuro.university.edu",
    bio: "Investigating neural correlates of memory consolidation and spatial navigation.",
    status: "Reading Papers 🧠",
    palette: "rose",
    targetGpa: 3.80,
    currentGpa: 3.78,
    streakDays: 5,
    avatar: "DK",
    createdAt: "2026-09-05",
    tasks: [
      { id: "t5_1", title: "NEUR201: Hippocampal Place Cells & Grid Cells Essay", course: "Neurobiology", priority: "High", dueDate: "2026-10-18", estHours: 2.5, notes: "Discuss Mosers' Nobel prize discovery of grid coordinate systems.", completed: false },
      { id: "t5_2", title: "PSYC305: Working Memory fMRI Preprocessing in Python", course: "Cognitive Psych", priority: "High", dueDate: "2026-10-22", estHours: 3.0, notes: "Motion correction, spatial smoothing, and GLM contrast mapping.", completed: false }
    ],
    schedule: [
      { id: "s5_1", day: "Monday", code: "NEUR201", name: "Cellular & Molecular Neurobiology", startTime: "09:30", endTime: "11:00", room: "Brain Science 101", instructor: "Dr. Eric Kandel" },
      { id: "s5_2", day: "Tuesday", code: "PSYC305", name: "Cognitive Psychology & Attention", startTime: "11:00", endTime: "12:30", room: "Psych Hall 204", instructor: "Prof. Daniel Kahneman" }
    ],
    gpaCourses: [
      { id: "g5_1", code: "NEUR201", title: "Cellular Neurobiology", credits: 4.0, grade: "A" },
      { id: "g5_2", code: "PSYC305", title: "Cognitive Psychology", credits: 3.5, grade: "A-" }
    ],
    notes: [
      { id: "n5_1", title: "🧠 Long-Term Potentiation (LTP) Pathway", tag: "Reading", color: "note-rose", content: "1. Glutamate binds to AMPA receptor -> Na+ influx\n2. Membrane depolarizes, ejecting Mg2+ plug from NMDA receptor\n3. Ca2+ enters via NMDA, activating CaMKII and PKC\n4. Retrograde NO messenger signals increased presynaptic vesicle release", date: "Oct 10, 2026" }
    ],
    flashcards: {
      "Neuroanatomy": [
        { q: "What is the primary function of the hippocampus?", a: "Consolidation of information from short-term to long-term memory and spatial navigation." }
      ]
    },
    resources: [
      { id: "r5_1", title: "BrainFacts.org", category: "Reference", icon: "🧠", url: "https://www.brainfacts.org", desc: "Authoritative neuroscience education portal by SfN." }
    ],
    scratchpad: "Read Kandel Chapters 65-68 on synaptic plasticity.",
    pomoStats: { sessions: 6, minutes: 150 }
  },
  {
    id: "p6",
    name: "Aaliyah Patel",
    major: "Cybersecurity & Cloud Systems",
    category: "Computer Science",
    year: "Year 3",
    email: "aaliyah.patel@security.university.edu",
    bio: "Offensive Security Certified, ethical hacker, and DevOps pipeline hardening specialist.",
    status: "CTF Practicing 🛡️",
    palette: "cyan",
    targetGpa: 3.85,
    currentGpa: 3.82,
    streakDays: 18,
    avatar: "AP",
    createdAt: "2026-09-06",
    tasks: [
      { id: "t6_1", title: "SEC301: Capture-The-Flag Binary Exploitation ROP Chain", course: "Security", priority: "High", dueDate: "2026-10-17", estHours: 3.5, notes: "Bypass ASLR and NX bit using return-oriented programming gadgets.", completed: false },
      { id: "t6_2", title: "CS340: Linux Kernel Module Driver for Character Devices", course: "Operating Systems", priority: "High", dueDate: "2026-10-21", estHours: 3.0, notes: "Implement read, write, open, and release file_operations.", completed: false }
    ],
    schedule: [
      { id: "s6_1", day: "Monday", code: "SEC301", name: "Applied Network Defense & Pentesting", startTime: "13:00", endTime: "14:30", room: "Cyber Range Lab", instructor: "Prof. Bruce Schneier" },
      { id: "s6_2", day: "Tuesday", code: "CS340", name: "Operating System Kernel Design", startTime: "10:00", endTime: "11:30", room: "Computing 202", instructor: "Dr. Linus Torvalds" }
    ],
    gpaCourses: [
      { id: "g6_1", code: "SEC301", title: "Applied Network Defense", credits: 4.0, grade: "A" },
      { id: "g6_2", code: "CS340", title: "Operating Systems Internals", credits: 4.0, grade: "A-" }
    ],
    notes: [
      { id: "n6_1", title: "🛡️ Diffie-Hellman Key Exchange", tag: "Formulas", color: "note-blue", content: "Alice: choose a, compute A = g^a mod p\nBob: choose b, compute B = g^b mod p\nShared Secret: K = B^a mod p = A^b mod p = g^(ab) mod p", date: "Oct 11, 2026" }
    ],
    flashcards: {
      "Cryptography": [
        { q: "What is the difference between Symmetric and Asymmetric Encryption?", a: "Symmetric uses the same key for encryption and decryption (AES). Asymmetric uses a public-private keypair (RSA, ECC)." }
      ]
    },
    resources: [
      { id: "r6_1", title: "OWASP Top 10", category: "Security", icon: "🛡️", url: "https://owasp.org", desc: "Standard awareness document for web application vulnerabilities." }
    ],
    scratchpad: "Defcon CTF qualifier team meeting tonight @ 8 PM.",
    pomoStats: { sessions: 14, minutes: 350 }
  },
  {
    id: "p7",
    name: "Lucas Silva",
    major: "Architecture & Urban Planning",
    category: "Design",
    year: "Year 4",
    email: "lucas.silva@arch.university.edu",
    bio: "Designing net-zero energy high-density urban housing. BIM and Parametric modeling.",
    status: "Studio Prototyping 🏛️",
    palette: "lime",
    targetGpa: 3.70,
    currentGpa: 3.68,
    streakDays: 9,
    avatar: "LS",
    createdAt: "2026-09-07",
    tasks: [
      { id: "t7_1", title: "ARCH401: Net-Zero Multi-Family Housing BIM Floor Plans", course: "Studio Design", priority: "High", dueDate: "2026-10-19", estHours: 5.0, notes: "Complete Revit detailed sections, elevations, and daylight analysis.", completed: false },
      { id: "t7_2", title: "URB310: Transit-Oriented Development Walkability Report", course: "Urban Planning", priority: "Medium", dueDate: "2026-10-23", estHours: 2.0, notes: "Analyze pedestrian accessibility within 800m of light rail stations.", completed: false }
    ],
    schedule: [
      { id: "s7_1", day: "Monday", code: "ARCH401", name: "Advanced Architectural Studio", startTime: "13:00", endTime: "17:00", room: "Studio A4", instructor: "Prof. Zaha Hadid" },
      { id: "s7_2", day: "Wednesday", code: "URB310", name: "Sustainable Urbanism & Transit", startTime: "10:00", endTime: "11:30", room: "Civic 204", instructor: "Prof. Jane Jacobs" }
    ],
    gpaCourses: [
      { id: "g7_1", code: "ARCH401", title: "Advanced Design Studio", credits: 5.0, grade: "A-" },
      { id: "g7_2", code: "URB310", title: "Sustainable Urbanism", credits: 3.5, grade: "A" }
    ],
    notes: [
      { id: "n7_1", title: "🏛️ Le Corbusier's 5 Points of Architecture", tag: "Reading", color: "note-emerald", content: "1. Pilotis (elevating mass off ground)\n2. Free plan (flexible load-bearing columns)\n3. Free facade (non-load-bearing exterior)\n4. Ribbon horizontal windows\n5. Roof garden / terrace", date: "Oct 09, 2026" }
    ],
    flashcards: {
      "Building Technology": [
        { q: "What is the difference between R-value and U-value in building envelopes?", a: "R-value measures thermal resistance (higher is better insulation). U-value measures thermal transmittance (lower is better)." }
      ]
    },
    resources: [
      { id: "r7_1", title: "ArchDaily", category: "Design", icon: "🏛️", url: "https://www.archdaily.com", desc: "Global architecture database, projects, materials, and competitions." }
    ],
    scratchpad: "Laser cutter slot booked Thursday 10:00 - 12:00.",
    pomoStats: { sessions: 7, minutes: 175 }
  },
  {
    id: "p8",
    name: "Zoe Washington",
    major: "International Relations & Pre-Law",
    category: "Humanities",
    year: "Year 1",
    email: "zoe.w@law.university.edu",
    bio: "Model UN delegate, constitutional law debater, and human rights advocacy lead.",
    status: "Mock Trial Prep ⚖️",
    palette: "pink",
    targetGpa: 3.90,
    currentGpa: 3.88,
    streakDays: 4,
    avatar: "ZW",
    createdAt: "2026-09-08",
    tasks: [
      { id: "t8_1", title: "POL101: UN Security Council Veto Reform Position Paper", course: "Global Politics", priority: "High", dueDate: "2026-10-18", estHours: 3.0, notes: "Examine African Union Ezulwini Consensus and G4 proposals.", completed: false },
      { id: "t8_2", title: "MOCK TRIAL: Direct Examination Opening Statement Outline", course: "Pre-Law", priority: "High", dueDate: "2026-10-20", estHours: 2.0, notes: "Draft questions establishing witness credibility and sequence of events.", completed: false }
    ],
    schedule: [
      { id: "s8_1", day: "Monday", code: "POL101", name: "International Relations & Diplomacy", startTime: "09:00", endTime: "10:30", room: "Law Hall A", instructor: "Prof. Hans Morgenthau" },
      { id: "s8_2", day: "Tuesday", code: "PHIL110", name: "Deductive Logic & Legal Ethics", startTime: "13:00", endTime: "14:30", room: "Philosophy 102", instructor: "Dr. John Rawls" }
    ],
    gpaCourses: [
      { id: "g8_1", code: "POL101", title: "International Relations", credits: 4.0, grade: "A" },
      { id: "g8_2", code: "PHIL110", title: "Deductive Logic", credits: 3.0, grade: "A" }
    ],
    notes: [
      { id: "n8_1", title: "⚖️ IRAC Case Briefing Framework", tag: "Exam Prep", color: "note-purple", content: "Issue: What legal question must the court decide?\nRule: What law/statute/precedent governs this issue?\nApplication: How does the rule apply to these specific facts?\nConclusion: What was the court's holding?", date: "Oct 13, 2026" }
    ],
    flashcards: {
      "Legal Precedents": [
        { q: "What was the landmark holding in Marbury v. Madison (1803)?", a: "It established the principle of Judicial Review, granting the Supreme Court the authority to declare legislative and executive acts unconstitutional." }
      ]
    },
    resources: [
      { id: "r8_1", title: "Oyez Supreme Court Archives", category: "Law", icon: "⚖️", url: "https://www.oyez.org", desc: "Multimedia archive devoted to the Supreme Court of the United States." }
    ],
    scratchpad: "Meet with Moot Court partner at 4 PM in Law Library.",
    pomoStats: { sessions: 4, minutes: 100 }
  },
  {
    id: "p9",
    name: "Liam O'Connor",
    major: "Game Dev & Realtime Graphics",
    category: "Design",
    year: "Year 2",
    email: "liam.oc@gamedev.university.edu",
    bio: "Unreal Engine 5 graphics programmer, realtime raytracing enthusiast, 3D animator.",
    status: "Shader Coding 🎮",
    palette: "orange",
    targetGpa: 3.65,
    currentGpa: 3.62,
    streakDays: 11,
    avatar: "LO",
    createdAt: "2026-09-09",
    tasks: [
      { id: "t9_1", title: "GAME201: HLSL Volumetric Cloud Raymarching Shader", course: "Graphics", priority: "High", dueDate: "2026-10-19", estHours: 3.5, notes: "Implement Beer-Lambert law absorption and Henyey-Greenstein phase function.", completed: false },
      { id: "t9_2", title: "CS220: Custom C++ Entity-Component-System (ECS)", course: "Engine Arch", priority: "High", dueDate: "2026-10-23", estHours: 4.0, notes: "Sparse set component storage with cache-friendly contiguous arrays.", completed: false }
    ],
    schedule: [
      { id: "s9_1", day: "Monday", code: "GAME201", name: "3D Graphics & Shader Programming", startTime: "10:00", endTime: "12:00", room: "VR Lab 1", instructor: "Dr. John Carmack" },
      { id: "s9_2", day: "Tuesday", code: "CS220", name: "High Performance C++ Game Systems", startTime: "14:00", endTime: "15:30", room: "Tech Hall 104", instructor: "Prof. Bjarne Stroustrup" }
    ],
    gpaCourses: [
      { id: "g9_1", code: "GAME201", title: "3D Shader Programming", credits: 4.0, grade: "A" },
      { id: "g9_2", code: "CS220", title: "High-Performance C++", credits: 4.0, grade: "B+" }
    ],
    notes: [
      { id: "n9_1", title: "🎮 GPU Graphics Rendering Pipeline", tag: "Exam Prep", color: "note-amber", content: "1. Vertex Specification (VBO / VAO)\n2. Vertex Shader (Model -> View -> Projection space)\n3. Primitive Assembly & Clipping\n4. Rasterization (Fragments generated)\n5. Fragment/Pixel Shader (PBR lighting & textures)\n6. Per-Sample Operations (Depth & Blending tests)", date: "Oct 12, 2026" }
    ],
    flashcards: {
      "Game Programming": [
        { q: "What is Gimbal Lock and how is it solved?", a: "Gimbal lock is the loss of one degree of freedom in 3D Euler angle rotations when two axes align. It is solved using Quaternions for orientation." }
      ]
    },
    resources: [
      { id: "r9_1", title: "LearnOpenGL", category: "Coding", icon: "🎮", url: "https://learnopengl.com", desc: "Comprehensive guides for modern graphics APIs and shader techniques." }
    ],
    scratchpad: "Profile memory allocations in Tracy profiler before build release.",
    pomoStats: { sessions: 9, minutes: 225 }
  },
  {
    id: "p10",
    name: "Maya Tanaka",
    major: "Environmental Science & Climate Policy",
    category: "Science",
    year: "Year 3",
    email: "maya.tanaka@env.university.edu",
    bio: "GIS spatial analyst studying carbon sequestration and renewable energy policy.",
    status: "Field Sampling 🌿",
    palette: "teal",
    targetGpa: 3.92,
    currentGpa: 3.89,
    streakDays: 15,
    avatar: "MT",
    createdAt: "2026-09-10",
    tasks: [
      { id: "t10_1", title: "ENV301: Landsat 9 Multi-Spectral NDVI Spatial Analysis", course: "GIS & Remote Sensing", priority: "High", dueDate: "2026-10-18", estHours: 3.0, notes: "Calculate forest canopy loss in QGIS using Near-Infrared bands.", completed: false },
      { id: "t10_2", title: "CLIM205: Atmospheric Radiative Forcing Carbon Budget", course: "Climate Physics", priority: "High", dueDate: "2026-10-22", estHours: 2.5, notes: "Model CO2 equivalent global warming potentials over 100-year horizon.", completed: false }
    ],
    schedule: [
      { id: "s10_1", day: "Monday", code: "ENV301", name: "GIS & Satellite Remote Sensing", startTime: "09:00", endTime: "10:30", room: "Geospatial Lab", instructor: "Dr. Sylvia Earle" },
      { id: "s10_2", day: "Tuesday", code: "CLIM205", name: "Atmospheric Physics & Climate Dynamics", startTime: "10:00", endTime: "11:30", room: "Earth Sci 103", instructor: "Prof. Syukuro Manabe" }
    ],
    gpaCourses: [
      { id: "g10_1", code: "ENV301", title: "GIS & Remote Sensing", credits: 4.0, grade: "A" },
      { id: "g10_2", code: "CLIM205", title: "Climate Dynamics", credits: 4.0, grade: "A" }
    ],
    notes: [
      { id: "n10_1", title: "🌿 Normalized Difference Vegetation Index", tag: "Formulas", color: "note-emerald", content: "NDVI = (NIR - Red) / (NIR + Red)\nValues range from -1 to +1.\nDense healthy vegetation: 0.6 to 0.9\nSparse vegetation: 0.2 to 0.5\nWater / Clouds: < 0", date: "Oct 14, 2026" }
    ],
    flashcards: {
      "Environmental Science": [
        { q: "What are the major greenhouse gases in order of abundance in Earth's atmosphere?", a: "1. Water vapor (H2O)\n2. Carbon dioxide (CO2)\n3. Methane (CH4)\n4. Nitrous oxide (N2O)\n5. Ozone (O3)" }
      ]
    },
    resources: [
      { id: "r10_1", title: "Copernicus Open Access Hub", category: "Science", icon: "🌍", url: "https://scihub.copernicus.eu", desc: "Free Sentinel satellite imagery and Earth observation products." }
    ],
    scratchpad: "Calibrate pH probes before Thursday morning marsh sampling.",
    pomoStats: { sessions: 12, minutes: 300 }
  }
];

// ==========================================================================
// 2. Storage Helpers & Multi-Profile State Management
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

// Global App State
let state = {
  profiles: loadStorage("multi_profiles", DEFAULT_PROFILES),
  activeProfileId: loadStorage("active_profile_id", "p1"),
  
  // Dynamic pointers to active student workspace
  student: null,
  tasks: [],
  schedule: [],
  gpaCourses: [],
  notes: [],
  flashcards: {},
  resources: [],
  scratchpad: "",
  pomoStats: { sessions: 0, minutes: 0 },
  
  // UI state
  currentDayTab: "Wednesday",
  currentDeck: "Computer Science",
  currentCardIndex: 0,
  taskFilter: "all",
  taskSubjectFilter: "all",
  noteTagFilter: "all",
  profileSearchQuery: "",
  profileCategoryFilter: "all",
  profileYearFilter: "all",
  profileSortOrder: "default",
  
  // Profile Delete state
  profilePendingDeleteId: null
};

// Sync active profile references
function syncActiveProfileData() {
  if (!state.profiles || state.profiles.length === 0) {
    state.profiles = JSON.parse(JSON.stringify(DEFAULT_PROFILES));
  }
  
  let active = state.profiles.find(p => p.id === state.activeProfileId);
  if (!active) {
    active = state.profiles[0];
    state.activeProfileId = active.id;
  }

  state.student = {
    id: active.id,
    name: active.name,
    major: active.major,
    category: active.category || "General",
    year: active.year,
    email: active.email || "",
    bio: active.bio || "",
    status: active.status || "Active 🚀",
    palette: active.palette || "indigo",
    targetGpa: active.targetGpa || 3.90,
    currentGpa: active.currentGpa || 3.85,
    streakDays: active.streakDays || 7,
    avatar: active.avatar || getInitials(active.name)
  };

  state.tasks = active.tasks || [];
  state.schedule = active.schedule || [];
  state.gpaCourses = active.gpaCourses || [];
  state.notes = active.notes || [];
  state.flashcards = active.flashcards || {};
  state.resources = active.resources || [];
  state.scratchpad = active.scratchpad || "";
  state.pomoStats = active.pomoStats || { sessions: 0, minutes: 0 };

  // Set default deck for flashcards
  const deckKeys = Object.keys(state.flashcards);
  if (deckKeys.length > 0 && !deckKeys.includes(state.currentDeck)) {
    state.currentDeck = deckKeys[0];
    state.currentCardIndex = 0;
  }

  // Update Scratchpad DOM if exists
  const pad = document.getElementById("quickScratchpad");
  if (pad) pad.value = state.scratchpad;
}

function persistActiveProfile() {
  const idx = state.profiles.findIndex(p => p.id === state.activeProfileId);
  if (idx !== -1) {
    state.profiles[idx] = {
      ...state.profiles[idx],
      name: state.student.name,
      major: state.student.major,
      category: state.student.category,
      year: state.student.year,
      email: state.student.email,
      bio: state.student.bio,
      status: state.student.status,
      palette: state.student.palette,
      targetGpa: state.student.targetGpa,
      currentGpa: state.student.currentGpa,
      streakDays: state.student.streakDays,
      avatar: state.student.avatar,
      tasks: state.tasks,
      schedule: state.schedule,
      gpaCourses: state.gpaCourses,
      notes: state.notes,
      flashcards: state.flashcards,
      resources: state.resources,
      scratchpad: state.scratchpad,
      pomoStats: state.pomoStats
    };
  }
  
  saveStorage("multi_profiles", state.profiles);
  saveStorage("active_profile_id", state.activeProfileId);
}

function getInitials(name) {
  if (!name) return "ST";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// ==========================================================================
// 3. UI Elements & Setup
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  syncActiveProfileData();
  initTheme();
  initTimeAndGreeting();
  initNavigation();
  initProfile();
  initProfilesHub();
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
  renderAllViews();
});

function renderAllViews() {
  renderProfileUI();
  renderHeaderProfileSwitcher();
  renderProfilesDirectory();
  renderTasks();
  renderSchedule();
  renderGpaCourses();
  renderNotes();
  renderDeckSelector();
  renderFlashcard();
  renderResources();
  updateDashboardOverview();
}

// ==========================================================================
// 4. Color Theme (Dark / Light)
// ==========================================================================

function initTheme() {
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const savedTheme = localStorage.getItem("studysphere_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  themeToggleBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("studysphere_theme", next);
    showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} mode`);
  });
}

// ==========================================================================
// 5. Clock & Greetings
// ==========================================================================

function initTimeAndGreeting() {
  const clockEl = document.getElementById("liveClock");
  const greetingEl = document.getElementById("greetingText");
  const dateEl = document.getElementById("currentDateDisplay");

  function updateClock() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    const secs = String(now.getSeconds()).padStart(2, "0");
    if (clockEl) clockEl.textContent = `${hrs}:${mins}:${secs}`;

    if (greetingEl && state.student) {
      let salute = "Good Morning";
      const h = now.getHours();
      if (h >= 12 && h < 17) salute = "Good Afternoon";
      else if (h >= 17) salute = "Good Evening";
      const firstName = state.student.name ? state.student.name.split(" ")[0] : "Student";
      greetingEl.textContent = `${salute}, ${firstName}! 👋`;
    }

    if (dateEl) {
      const options = { weekday: "long", month: "long", day: "numeric", year: "numeric" };
      dateEl.textContent = now.toLocaleDateString("en-US", options);
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

// ==========================================================================
// 6. Navigation Tabs
// ==========================================================================

function initNavigation() {
  const navItems = document.querySelectorAll(".nav-item[data-tab]");
  const tabPanes = document.querySelectorAll(".tab-pane");
  const sidebar = document.getElementById("sidebar");
  const openSidebarBtn = document.getElementById("openSidebarBtn");
  const closeSidebarBtn = document.getElementById("closeSidebarBtn");

  function switchTab(tabId) {
    navItems.forEach(item => {
      item.classList.toggle("active", item.getAttribute("data-tab") === tabId);
    });

    tabPanes.forEach(pane => {
      pane.classList.toggle("active", pane.id === `pane-${tabId}`);
    });

    if (window.innerWidth <= 1024 && sidebar) {
      sidebar.classList.remove("open");
    }

    if (tabId === "profiles") {
      renderProfilesDirectory();
    }
  }

  navItems.forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      if (tab) switchTab(tab);
    });
  });

  // Sidebar student mini card quick click -> switch to profiles tab
  const sidebarCard = document.getElementById("sidebarStudentCard");
  sidebarCard?.addEventListener("click", () => {
    switchTab("profiles");
  });

  // Quick Action Buttons on Dashboard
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

function switchTab(tabId) {
  const navItems = document.querySelectorAll(".nav-item[data-tab]");
  const tabPanes = document.querySelectorAll(".tab-pane");
  navItems.forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-tab") === tabId);
  });
  tabPanes.forEach(pane => {
    pane.classList.toggle("active", pane.id === `pane-${tabId}`);
  });
  if (tabId === "profiles") {
    renderProfilesDirectory();
  }
}

// ==========================================================================
// 7. Student Profile Management & Switcher Core
// ==========================================================================

function initProfile() {
  const editProfileBtn = document.getElementById("editProfileBtn");
  const profileForm = document.getElementById("profileForm");

  editProfileBtn?.addEventListener("click", () => {
    populateEditProfileModal(state.activeProfileId);
  });

  profileForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("editProfileIdInput").value || state.activeProfileId;
    const name = document.getElementById("profileNameInput").value.trim();
    const email = document.getElementById("profileEmailInput").value.trim();
    const major = document.getElementById("profileMajorInput").value.trim();
    const year = document.getElementById("profileYearInput").value;
    const targetGpa = parseFloat(document.getElementById("profileTargetGpaInput").value) || 3.8;
    const currentGpa = parseFloat(document.getElementById("profileCurrentGpaInput").value) || 3.7;
    const streakDays = parseInt(document.getElementById("profileStreakInput").value, 10) || 0;
    const status = document.getElementById("profileStatusInput").value.trim() || "Active 🚀";
    const bio = document.getElementById("profileBioInput").value.trim();

    const selectedPaletteRadio = document.querySelector('input[name="profilePalette"]:checked');
    const palette = selectedPaletteRadio ? selectedPaletteRadio.value : "indigo";

    updateProfile(editId, {
      name,
      email,
      major,
      year,
      targetGpa,
      currentGpa,
      streakDays,
      status,
      bio,
      palette,
      avatar: getInitials(name)
    });

    closeModal("profileModal");
    showToast(`Profile for ${name} updated successfully!`);
  });

  // Add Profile Form
  const addProfileForm = document.getElementById("addProfileForm");
  addProfileForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newProfileNameInput").value.trim();
    const email = document.getElementById("newProfileEmailInput").value.trim();
    const major = document.getElementById("newProfileMajorInput").value.trim();
    const year = document.getElementById("newProfileYearInput").value;
    const targetGpa = parseFloat(document.getElementById("newProfileTargetGpaInput").value) || 3.90;
    const currentGpa = parseFloat(document.getElementById("newProfileCurrentGpaInput").value) || 3.80;
    const streakDays = parseInt(document.getElementById("newProfileStreakInput").value, 10) || 1;
    const status = document.getElementById("newProfileStatusInput").value.trim() || "Ready to Learn 🚀";
    const bio = document.getElementById("newProfileBioInput").value.trim();

    const selectedPaletteRadio = document.querySelector('input[name="newProfilePalette"]:checked');
    const palette = selectedPaletteRadio ? selectedPaletteRadio.value : "indigo";

    const newId = "p_" + Date.now();
    const newProfile = {
      id: newId,
      name,
      email,
      major,
      category: categorizeMajor(major),
      year,
      targetGpa,
      currentGpa,
      streakDays,
      status,
      bio,
      palette,
      avatar: getInitials(name),
      createdAt: new Date().toISOString().split("T")[0],
      tasks: [
        { id: `t_${newId}_1`, title: `Welcome to ${major}: Intro Assignment`, course: major, priority: "Medium", dueDate: "2026-10-25", estHours: 2.0, notes: "Complete profile onboarding and syllabus review.", completed: false }
      ],
      schedule: [
        { id: `s_${newId}_1`, day: "Monday", code: "CORE101", name: `${major} Core Seminar`, startTime: "10:00", endTime: "11:30", room: "Main Campus 101", instructor: "Department Chair" }
      ],
      gpaCourses: [
        { id: `g_${newId}_1`, code: "CORE101", title: `${major} Foundations`, credits: 4.0, grade: "A" }
      ],
      notes: [
        { id: `n_${newId}_1`, title: `Welcome to ${name}'s Workspace`, tag: "Ideas", color: "note-blue", content: `Study goals for ${year}:\n1. Maintain ${targetGpa} Target GPA\n2. Build consistent focus routines\n3. Engage in collaborative projects`, date: "Today" }
      ],
      flashcards: {
        "General": [
          { q: "What is the goal of Spaced Repetition?", a: "To review materials at systematically increasing intervals, optimizing memory retention with minimal time investment." }
        ]
      },
      resources: [
        { id: `r_${newId}_1`, title: "University Library Portal", category: "Library & Reference", icon: "🏛️", url: "https://scholar.google.com", desc: "Access full-text research journals and textbooks." }
      ],
      scratchpad: "Plan this week's study sessions and project milestones.",
      pomoStats: { sessions: 0, minutes: 0 }
    };

    state.profiles.push(newProfile);
    state.activeProfileId = newId;
    syncActiveProfileData();
    persistActiveProfile();
    renderAllViews();
    closeModal("addProfileModal");
    addProfileForm.reset();
    showToast(`Created and activated profile for ${name}!`);
  });

  // Delete Profile Confirmation
  document.getElementById("confirmDeleteProfileBtn")?.addEventListener("click", () => {
    if (state.profilePendingDeleteId) {
      deleteProfile(state.profilePendingDeleteId);
      closeModal("deleteProfileModal");
    }
  });

  // Quick Switcher Header Dropdown Menu Controls
  initHeaderProfileDropdown();
}

function categorizeMajor(major) {
  const m = major.toLowerCase();
  if (m.includes("cs") || m.includes("comp") || m.includes("software") || m.includes("cyber") || m.includes("data") || m.includes("ai") || m.includes("game")) return "Computer Science";
  if (m.includes("eng") || m.includes("aero") || m.includes("mech") || m.includes("civil") || m.includes("elect")) return "Engineering";
  if (m.includes("med") || m.includes("bio") || m.includes("health") || m.includes("nurs") || m.includes("pharm")) return "Medical";
  if (m.includes("fin") || m.includes("econ") || m.includes("bus") || m.includes("account")) return "Finance";
  if (m.includes("law") || m.includes("pol") || m.includes("hist") || m.includes("phil") || m.includes("lit")) return "Humanities";
  if (m.includes("arch") || m.includes("art") || m.includes("design") || m.includes("music")) return "Design";
  return "Science";
}

function initHeaderProfileDropdown() {
  const wrapper = document.getElementById("headerProfileWrapper");
  const btn = document.getElementById("headerProfileBtn");
  const menu = document.getElementById("headerProfileMenu");
  const searchInput = document.getElementById("dropdownSearchInput");

  btn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = menu?.classList.contains("open");
    if (isOpen) {
      menu?.classList.remove("open");
      btn?.classList.remove("active");
    } else {
      menu?.classList.add("open");
      btn?.classList.add("active");
      renderHeaderProfileList();
      setTimeout(() => searchInput?.focus(), 50);
    }
  });

  document.addEventListener("click", (e) => {
    if (wrapper && !wrapper.contains(e.target)) {
      menu?.classList.remove("open");
      btn?.classList.remove("active");
    }
  });

  searchInput?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    renderHeaderProfileList(q);
  });

  document.getElementById("dropdownManageProfilesBtn")?.addEventListener("click", () => {
    menu?.classList.remove("open");
    btn?.classList.remove("active");
    switchTab("profiles");
  });

  document.getElementById("dropdownAddProfileBtn")?.addEventListener("click", () => {
    menu?.classList.remove("open");
    btn?.classList.remove("active");
    openModal("addProfileModal");
  });
}

function renderHeaderProfileSwitcher() {
  const avatar = document.getElementById("headerProfileAvatar");
  const nameEl = document.getElementById("headerProfileName");
  const statusEl = document.getElementById("headerProfileStatus");
  const badgeCount = document.getElementById("dropdownProfileCount");
  const sidebarCount = document.getElementById("sidebarProfilesBadge");

  if (state.student) {
    if (avatar) {
      avatar.textContent = state.student.avatar || getInitials(state.student.name);
      avatar.className = `header-profile-avatar palette-${state.student.palette || 'indigo'}`;
    }
    if (nameEl) nameEl.textContent = state.student.name;
    if (statusEl) statusEl.textContent = state.student.status || "Active 🚀";
  }

  const countStr = `${state.profiles.length} Active`;
  if (badgeCount) badgeCount.textContent = countStr;
  if (sidebarCount) sidebarCount.textContent = state.profiles.length;
}

function renderHeaderProfileList(filterQuery = "") {
  const listEl = document.getElementById("dropdownProfilesList");
  if (!listEl) return;

  const filtered = state.profiles.filter(p => {
    if (!filterQuery) return true;
    return p.name.toLowerCase().includes(filterQuery) ||
           p.major.toLowerCase().includes(filterQuery) ||
           (p.email && p.email.toLowerCase().includes(filterQuery));
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="padding: 1rem; text-align: center; color: var(--text-muted); font-size: 0.8rem;">No matching profiles found</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(p => {
    const isActive = p.id === state.activeProfileId;
    return `
      <button class="dropdown-profile-item ${isActive ? 'active' : ''}" onclick="switchProfile('${p.id}')">
        <div class="dropdown-item-left">
          <div class="dropdown-item-avatar palette-${p.palette || 'indigo'}" style="background: var(--profile-gradient, var(--primary));">
            ${p.avatar || getInitials(p.name)}
          </div>
          <div class="dropdown-item-info">
            <span class="dropdown-item-name">${escapeHTML(p.name)}</span>
            <span class="dropdown-item-sub">${escapeHTML(p.major)} · ${escapeHTML(p.year)}</span>
          </div>
        </div>
        ${isActive ? `
          <div class="dropdown-item-active-icon">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
        ` : `
          <span class="text-xs text-muted">⭐ ${p.targetGpa.toFixed(2)}</span>
        `}
      </button>
    `;
  }).join("");
}

function renderProfileUI() {
  if (!state.student) return;
  const initials = state.student.avatar || getInitials(state.student.name);

  const avatar = document.getElementById("sidebarAvatar");
  const nameEl = document.getElementById("sidebarStudentName");
  const majorEl = document.getElementById("sidebarStudentMajor");
  const streakEl = document.getElementById("streakDays");

  if (avatar) {
    avatar.textContent = initials;
    avatar.className = `avatar palette-${state.student.palette || 'indigo'}`;
    avatar.style.background = "var(--profile-gradient, var(--primary))";
  }
  if (nameEl) nameEl.textContent = state.student.name;
  if (majorEl) majorEl.textContent = `${state.student.major} · ${state.student.year}`;
  if (streakEl) streakEl.textContent = `${state.student.streakDays} Day Streak!`;
}

// ==========================================================================
// 8. Profiles Directory Hub & Management Tab
// ==========================================================================

function initProfilesHub() {
  // Search & Filter Listeners
  const searchInput = document.getElementById("profileSearchInput");
  const majorFilter = document.getElementById("profileMajorFilter");
  const yearFilter = document.getElementById("profileYearFilter");
  const sortSelect = document.getElementById("profileSortSelect");

  searchInput?.addEventListener("input", (e) => {
    state.profileSearchQuery = e.target.value.toLowerCase().trim();
    renderProfilesDirectory();
  });

  majorFilter?.addEventListener("change", (e) => {
    state.profileCategoryFilter = e.target.value;
    renderProfilesDirectory();
  });

  yearFilter?.addEventListener("change", (e) => {
    state.profileYearFilter = e.target.value;
    renderProfilesDirectory();
  });

  sortSelect?.addEventListener("change", (e) => {
    state.profileSortOrder = e.target.value;
    renderProfilesDirectory();
  });

  // Action Buttons
  document.getElementById("openAddProfileModalBtn")?.addEventListener("click", () => {
    openModal("addProfileModal");
  });

  document.getElementById("exportProfilesBtn")?.addEventListener("click", exportProfilesData);

  const importBtn = document.getElementById("importProfilesBtn");
  const fileInput = document.getElementById("importProfilesFileInput");
  importBtn?.addEventListener("click", () => fileInput?.click());
  fileInput?.addEventListener("change", handleImportProfilesFile);

  document.getElementById("resetProfilesBtn")?.addEventListener("click", () => {
    if (confirm("Reset all profiles back to the 10 original default student profiles? Any custom edits will be replaced.")) {
      resetProfilesToDefault();
    }
  });
}

function renderProfilesDirectory() {
  const grid = document.getElementById("profilesGrid");
  if (!grid) return;

  // Update Overview Statistics
  updateProfilesHubStats();

  let list = [...state.profiles];

  // Search query filter
  if (state.profileSearchQuery) {
    const q = state.profileSearchQuery;
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.major.toLowerCase().includes(q) ||
      (p.email && p.email.toLowerCase().includes(q)) ||
      (p.bio && p.bio.toLowerCase().includes(q))
    );
  }

  // Major / Category filter
  if (state.profileCategoryFilter !== "all") {
    const cf = state.profileCategoryFilter.toLowerCase();
    list = list.filter(p => {
      const cat = (p.category || categorizeMajor(p.major)).toLowerCase();
      const maj = p.major.toLowerCase();
      return cat.includes(cf) || maj.includes(cf);
    });
  }

  // Year filter
  if (state.profileYearFilter !== "all") {
    list = list.filter(p => p.year === state.profileYearFilter);
  }

  // Sort Order
  if (state.profileSortOrder === "name-asc") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.profileSortOrder === "name-desc") {
    list.sort((a, b) => b.name.localeCompare(a.name));
  } else if (state.profileSortOrder === "gpa-desc") {
    list.sort((a, b) => (b.targetGpa || 0) - (a.targetGpa || 0));
  } else if (state.profileSortOrder === "streak-desc") {
    list.sort((a, b) => (b.streakDays || 0) - (a.streakDays || 0));
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: var(--bg-card); border-radius: var(--radius-xl); border: 1px solid var(--border-color);">
        <span style="font-size: 2.5rem; display: block; margin-bottom: 0.75rem;">🔍</span>
        <h3 style="font-size: 1.15rem; margin-bottom: 0.35rem;">No student profiles match your filter criteria</h3>
        <p class="text-sm text-muted" style="margin-bottom: 1.25rem;">Try adjusting your search terms or clearing the major/year filters.</p>
        <button class="btn btn-secondary btn-sm" onclick="clearProfileFilters()">Reset Search Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isActive = p.id === state.activeProfileId;
    const taskCount = (p.tasks || []).filter(t => !t.completed).length;
    const classCount = (p.schedule || []).length;
    const currentGpa = p.currentGpa || 3.80;
    const targetGpa = p.targetGpa || 3.90;
    const gpaPercent = Math.min(100, Math.round((currentGpa / 4.0) * 100));

    return `
      <div class="profile-card palette-${p.palette || 'indigo'} ${isActive ? 'active' : ''}">
        <div class="profile-card-top">
          <div class="profile-card-user">
            <div class="profile-card-avatar">
              ${p.avatar || getInitials(p.name)}
            </div>
            <div class="profile-card-title">
              <span class="profile-card-name">
                ${escapeHTML(p.name)}
              </span>
              <span class="profile-card-major">${escapeHTML(p.major)}</span>
              <span class="profile-card-year">${escapeHTML(p.year)} ${p.email ? `· ${escapeHTML(p.email)}` : ''}</span>
            </div>
          </div>
          <div class="profile-card-badges">
            ${isActive ? `<span class="profile-active-tag">⭐ Active Now</span>` : ''}
            <span class="profile-status-badge">${escapeHTML(p.status || 'Active 🚀')}</span>
          </div>
        </div>

        ${p.bio ? `<div class="profile-card-bio">"${escapeHTML(p.bio)}"</div>` : ''}

        <!-- GPA Progress Bar -->
        <div class="profile-gpa-section">
          <div class="profile-gpa-header">
            <span class="profile-gpa-current">GPA: ${currentGpa.toFixed(2)} / 4.00</span>
            <span class="profile-gpa-target">Target: ${targetGpa.toFixed(2)}</span>
          </div>
          <div class="profile-gpa-bar-bg">
            <div class="profile-gpa-bar-fill" style="width: ${gpaPercent}%;"></div>
          </div>
        </div>

        <!-- Metric Chips -->
        <div class="profile-chips-row">
          <div class="profile-chip">
            <span class="profile-chip-val">🔥 ${p.streakDays || 0}</span>
            <span class="profile-chip-lbl">Streak</span>
          </div>
          <div class="profile-chip">
            <span class="profile-chip-val">📋 ${taskCount}</span>
            <span class="profile-chip-lbl">Tasks Due</span>
          </div>
          <div class="profile-chip">
            <span class="profile-chip-val">📅 ${classCount}</span>
            <span class="profile-chip-lbl">Courses</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="profile-card-actions">
          ${isActive ? `
            <button class="btn-activate" disabled>
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>Active Workspace</span>
            </button>
          ` : `
            <button class="btn-activate" onclick="switchProfile('${p.id}')">
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              <span>Switch Workspace</span>
            </button>
          `}

          <button class="btn-icon-action" onclick="populateEditProfileModal('${p.id}')" title="Edit Profile">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>

          <button class="btn-icon-action" onclick="duplicateProfile('${p.id}')" title="Duplicate Profile">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          </button>

          <button class="btn-icon-action danger" onclick="confirmDeleteProfile('${p.id}')" title="Delete Profile">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function updateProfilesHubStats() {
  const totalEl = document.getElementById("statsTotalProfiles");
  const activeNameEl = document.getElementById("statsActiveProfileName");
  const activeMajorEl = document.getElementById("statsActiveProfileMajor");
  const avgGpaEl = document.getElementById("statsAvgTargetGpa");
  const topStreakEl = document.getElementById("statsTopStreak");
  const topStreakUserEl = document.getElementById("statsTopStreakUser");

  if (totalEl) totalEl.textContent = state.profiles.length;
  if (activeNameEl && state.student) activeNameEl.textContent = state.student.name;
  if (activeMajorEl && state.student) activeMajorEl.textContent = state.student.major;

  if (state.profiles.length > 0) {
    const sumGpa = state.profiles.reduce((acc, p) => acc + (p.targetGpa || 3.8), 0);
    const avgGpa = (sumGpa / state.profiles.length).toFixed(2);
    if (avgGpaEl) avgGpaEl.textContent = avgGpa;

    let topStreakProfile = state.profiles.reduce((max, p) => ((p.streakDays || 0) > (max.streakDays || 0) ? p : max), state.profiles[0]);
    if (topStreakEl) topStreakEl.textContent = `${topStreakProfile.streakDays || 0} Days`;
    if (topStreakUserEl) topStreakUserEl.textContent = topStreakProfile.name;
  }
}

function clearProfileFilters() {
  state.profileSearchQuery = "";
  state.profileCategoryFilter = "all";
  state.profileYearFilter = "all";
  state.profileSortOrder = "default";
  
  const sInput = document.getElementById("profileSearchInput");
  const mFilter = document.getElementById("profileMajorFilter");
  const yFilter = document.getElementById("profileYearFilter");
  const sSelect = document.getElementById("profileSortSelect");
  
  if (sInput) sInput.value = "";
  if (mFilter) mFilter.value = "all";
  if (yFilter) yFilter.value = "all";
  if (sSelect) sSelect.value = "default";
  
  renderProfilesDirectory();
}

function switchProfile(profileId) {
  if (state.activeProfileId === profileId) return;
  
  // Persist current workspace before switching
  persistActiveProfile();

  state.activeProfileId = profileId;
  syncActiveProfileData();
  saveStorage("active_profile_id", profileId);

  // Close dropdown menu if open
  document.getElementById("headerProfileMenu")?.classList.remove("open");
  document.getElementById("headerProfileBtn")?.classList.remove("active");

  renderAllViews();
  showToast(`Switched workspace to ${state.student.name} (${state.student.major})`);
}

function updateProfile(profileId, updatedData) {
  const idx = state.profiles.findIndex(p => p.id === profileId);
  if (idx !== -1) {
    state.profiles[idx] = {
      ...state.profiles[idx],
      ...updatedData
    };

    if (state.activeProfileId === profileId) {
      syncActiveProfileData();
    }
    
    saveStorage("multi_profiles", state.profiles);
    renderAllViews();
  }
}

function populateEditProfileModal(profileId) {
  const profile = state.profiles.find(p => p.id === profileId);
  if (!profile) return;

  document.getElementById("editProfileIdInput").value = profile.id;
  document.getElementById("profileNameInput").value = profile.name;
  document.getElementById("profileEmailInput").value = profile.email || "";
  document.getElementById("profileMajorInput").value = profile.major;
  document.getElementById("profileYearInput").value = profile.year || "Year 2";
  document.getElementById("profileTargetGpaInput").value = profile.targetGpa || 3.90;
  document.getElementById("profileCurrentGpaInput").value = profile.currentGpa || 3.85;
  document.getElementById("profileStreakInput").value = profile.streakDays || 0;
  document.getElementById("profileStatusInput").value = profile.status || "Active 🚀";
  document.getElementById("profileBioInput").value = profile.bio || "";

  // Select matching palette radio
  const palette = profile.palette || "indigo";
  const radio = document.querySelector(`input[name="profilePalette"][value="${palette}"]`);
  if (radio) radio.checked = true;

  const modalTitle = document.getElementById("editProfileModalTitle");
  if (modalTitle) modalTitle.textContent = `Edit Profile: ${profile.name}`;

  openModal("profileModal");
}

function duplicateProfile(profileId) {
  const src = state.profiles.find(p => p.id === profileId);
  if (!src) return;

  const newId = "p_" + Date.now();
  const copy = JSON.parse(JSON.stringify(src));
  copy.id = newId;
  copy.name = `${src.name} (Copy)`;
  copy.avatar = getInitials(copy.name);
  copy.createdAt = new Date().toISOString().split("T")[0];

  state.profiles.push(copy);
  persistActiveProfile();
  renderProfilesDirectory();
  renderHeaderProfileSwitcher();
  showToast(`Duplicated profile as "${copy.name}"`);
}

function confirmDeleteProfile(profileId) {
  if (state.profiles.length <= 1) {
    alert("You cannot delete the only remaining student profile. Please add another profile first.");
    return;
  }

  const p = state.profiles.find(item => item.id === profileId);
  if (!p) return;

  state.profilePendingDeleteId = profileId;
  const nameTarget = document.getElementById("deleteProfileNameTarget");
  if (nameTarget) nameTarget.textContent = `"${p.name} (${p.major})"`;

  openModal("deleteProfileModal");
}

function deleteProfile(profileId) {
  const p = state.profiles.find(item => item.id === profileId);
  const pName = p ? p.name : "Profile";

  state.profiles = state.profiles.filter(item => item.id !== profileId);

  if (state.activeProfileId === profileId) {
    state.activeProfileId = state.profiles[0].id;
    syncActiveProfileData();
  }

  persistActiveProfile();
  renderAllViews();
  showToast(`Deleted profile "${pName}"`);
}

function resetProfilesToDefault() {
  state.profiles = JSON.parse(JSON.stringify(DEFAULT_PROFILES));
  state.activeProfileId = "p1";
  syncActiveProfileData();
  persistActiveProfile();
  renderAllViews();
  showToast("All 10 default student profiles restored successfully!");
}

function exportProfilesData() {
  persistActiveProfile();
  const dataStr = JSON.stringify(state.profiles, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement("a");
  a.href = url;
  a.download = `studysphere_10_profiles_backup_${new Date().toISOString().split("T")[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Exported all profiles to JSON backup!");
}

function handleImportProfilesFile(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const imported = JSON.parse(event.target.result);
      if (Array.isArray(imported) && imported.length > 0 && imported[0].name) {
        state.profiles = imported;
        state.activeProfileId = imported[0].id;
        syncActiveProfileData();
        persistActiveProfile();
        renderAllViews();
        showToast(`Successfully imported ${imported.length} student profiles!`);
      } else {
        alert("Invalid profiles JSON file structure. Expected an array of student profiles.");
      }
    } catch (err) {
      console.error("Import error:", err);
      alert("Failed to parse JSON file. Please verify the file format.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
}

// ==========================================================================
// 9. Quotes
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
// 10. Tasks Management
// ==========================================================================

function initTasks() {
  renderTasks();

  const taskForm = document.getElementById("taskForm");
  const openTaskModalBtn = document.getElementById("openAddTaskModalBtn");

  openTaskModalBtn?.addEventListener("click", () => {
    taskForm?.reset();
    document.getElementById("taskDueDateInput").value = new Date().toISOString().split("T")[0];
    openModal("taskModal");
  });

  taskForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("taskTitleInput").value.trim();
    const course = document.getElementById("taskCourseInput").value.trim();
    const priority = document.getElementById("taskPriorityInput").value;
    const dueDate = document.getElementById("taskDueDateInput").value;
    const estHours = parseFloat(document.getElementById("taskEstHoursInput").value) || 1.0;
    const notes = document.getElementById("taskNotesInput").value.trim();

    const newTask = {
      id: "t_" + Date.now(),
      title,
      course,
      priority,
      dueDate,
      estHours,
      notes,
      completed: false
    };

    state.tasks.unshift(newTask);
    persistActiveProfile();
    renderTasks();
    updateDashboardOverview();
    closeModal("taskModal");
    taskForm.reset();
    showToast("Assignment added to schedule!");
  });

  // Task Filter Tabs
  document.querySelectorAll(".task-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".task-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.taskFilter = btn.getAttribute("data-filter") || "all";
      renderTasks();
    });
  });

  // Task Subject Dropdown Filter
  const subjectFilter = document.getElementById("taskSubjectFilter");
  subjectFilter?.addEventListener("change", (e) => {
    state.taskSubjectFilter = e.target.value;
    renderTasks();
  });
}

function renderTasks() {
  const taskList = document.getElementById("tasksListContainer");
  const subjectFilter = document.getElementById("taskSubjectFilter");
  if (!taskList) return;

  // Update Subjects Dropdown Options dynamically
  if (subjectFilter) {
    const currentVal = state.taskSubjectFilter;
    const courses = [...new Set(state.tasks.map(t => t.course).filter(Boolean))];
    subjectFilter.innerHTML = `<option value="all">All Subjects</option>` +
      courses.map(c => `<option value="${escapeHTML(c)}" ${c === currentVal ? 'selected' : ''}>${escapeHTML(c)}</option>`).join("");
  }

  let filtered = state.tasks.filter(t => {
    if (state.taskFilter === "pending") return !t.completed;
    if (state.taskFilter === "completed") return t.completed;
    if (state.taskFilter === "high") return t.priority === "High" && !t.completed;
    return true;
  });

  if (state.taskSubjectFilter !== "all") {
    filtered = filtered.filter(t => t.course === state.taskSubjectFilter);
  }

  // Update task badge in sidebar
  const pendingCount = state.tasks.filter(t => !t.completed).length;
  const badge = document.getElementById("sidebarTaskBadge");
  if (badge) badge.textContent = pendingCount;

  if (filtered.length === 0) {
    taskList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">🎉</span>
        <h3>No assignments found!</h3>
        <p>You're all caught up on this filter category.</p>
      </div>
    `;
    return;
  }

  taskList.innerHTML = filtered.map(task => `
    <div class="task-card ${task.completed ? 'completed' : ''} priority-${task.priority.toLowerCase()}">
      <div class="task-checkbox-wrapper">
        <input type="checkbox" class="task-checkbox" id="check_${task.id}" ${task.completed ? 'checked' : ''} onchange="toggleTaskDone('${task.id}')">
        <label for="check_${task.id}" class="task-checkbox-custom"></label>
      </div>
      <div class="task-content">
        <div class="task-header-row">
          <span class="task-title">${escapeHTML(task.title)}</span>
          <span class="badge badge-${task.priority.toLowerCase()}">${task.priority} Priority</span>
        </div>
        <div class="task-meta-row">
          <span class="task-course">📚 ${escapeHTML(task.course)}</span>
          <span class="task-due">📅 Due: ${task.dueDate}</span>
          <span class="task-hours">⏱️ ${task.estHours}h study</span>
        </div>
        ${task.notes ? `<p class="task-notes">${escapeHTML(task.notes)}</p>` : ''}
      </div>
      <button class="task-delete-btn" onclick="deleteTask('${task.id}')" aria-label="Delete Task">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
      </button>
    </div>
  `).join("");
}

function toggleTaskDone(taskId) {
  const task = state.tasks.find(t => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
    persistActiveProfile();
    renderTasks();
    updateDashboardOverview();
    showToast(task.completed ? "Assignment marked completed! 🌟" : "Assignment marked pending");
  }
}

function deleteTask(taskId) {
  state.tasks = state.tasks.filter(t => t.id !== taskId);
  persistActiveProfile();
  renderTasks();
  updateDashboardOverview();
  showToast("Assignment removed");
}

// ==========================================================================
// 11. Timetable Schedule
// ==========================================================================

function initSchedule() {
  renderSchedule();

  const classForm = document.getElementById("classForm");
  const openAddClassModalBtn = document.getElementById("openAddClassModalBtn");

  openAddClassModalBtn?.addEventListener("click", () => {
    classForm?.reset();
    document.getElementById("classDayInput").value = state.currentDayTab;
    openModal("classModal");
  });

  classForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const day = document.getElementById("classDayInput").value;
    const code = document.getElementById("classCodeInput").value.trim().toUpperCase();
    const name = document.getElementById("classNameInput").value.trim();
    const startTime = document.getElementById("classStartTimeInput").value;
    const endTime = document.getElementById("classEndTimeInput").value;
    const room = document.getElementById("classRoomInput").value.trim() || "TBD";
    const instructor = document.getElementById("classInstructorInput").value.trim() || "Staff";

    const newClass = {
      id: "s_" + Date.now(),
      day,
      code,
      name,
      startTime,
      endTime,
      room,
      instructor
    };

    state.schedule.push(newClass);
    persistActiveProfile();
    state.currentDayTab = day;
    renderSchedule();
    updateDashboardOverview();
    closeModal("classModal");
    classForm.reset();
    showToast(`Added ${code} to ${day} schedule!`);
  });

  // Day filter pills
  document.querySelectorAll(".day-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".day-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.currentDayTab = btn.getAttribute("data-day") || "Monday";
      renderSchedule();
    });
  });
}

function renderSchedule() {
  const container = document.getElementById("scheduleGridContainer");
  if (!container) return;

  const dayClasses = state.schedule
    .filter(c => c.day === state.currentDayTab)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  if (dayClasses.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1;">
        <span class="empty-icon">☕</span>
        <h3>No classes scheduled for ${state.currentDayTab}</h3>
        <p>Use this time for self-study, assignments, or deep rest!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = dayClasses.map(c => `
    <div class="class-card">
      <div class="class-card-header">
        <span class="class-code">${escapeHTML(c.code)}</span>
        <span class="class-time">🕒 ${c.startTime} - ${c.endTime}</span>
      </div>
      <h3 class="class-name">${escapeHTML(c.name)}</h3>
      <div class="class-meta">
        <span>📍 ${escapeHTML(c.room)}</span>
        <span>👨‍🏫 ${escapeHTML(c.instructor)}</span>
      </div>
      <div class="class-actions">
        <button class="btn btn-secondary btn-xs" onclick="deleteClass('${c.id}')">Remove</button>
      </div>
    </div>
  `).join("");
}

function deleteClass(classId) {
  state.schedule = state.schedule.filter(c => c.id !== classId);
  persistActiveProfile();
  renderSchedule();
  updateDashboardOverview();
  showToast("Class removed from schedule");
}

// ==========================================================================
// 12. Pomodoro Timer
// ==========================================================================

let pomoTimer = null;
let pomoSecondsLeft = 25 * 60;
let pomoMode = "focus"; // "focus", "shortBreak", "longBreak"
let pomoIsRunning = false;

function initPomodoro() {
  const display = document.getElementById("pomoTimeDisplay");
  const startBtn = document.getElementById("pomoStartBtn");
  const resetBtn = document.getElementById("pomoResetBtn");
  const modeBtns = document.querySelectorAll(".pomo-mode-btn");

  function updatePomoDisplay() {
    const mins = Math.floor(pomoSecondsLeft / 60);
    const secs = pomoSecondsLeft % 60;
    if (display) display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      modeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      pomoMode = btn.getAttribute("data-mode");
      clearInterval(pomoTimer);
      pomoIsRunning = false;
      if (startBtn) startBtn.textContent = "Start Focus";

      if (pomoMode === "focus") pomoSecondsLeft = 25 * 60;
      else if (pomoMode === "shortBreak") pomoSecondsLeft = 5 * 60;
      else if (pomoMode === "longBreak") pomoSecondsLeft = 15 * 60;

      updatePomoDisplay();
    });
  });

  startBtn?.addEventListener("click", () => {
    if (pomoIsRunning) {
      clearInterval(pomoTimer);
      pomoIsRunning = false;
      startBtn.textContent = "Resume Focus";
    } else {
      startPomodoroTimer();
    }
  });

  resetBtn?.addEventListener("click", () => {
    clearInterval(pomoTimer);
    pomoIsRunning = false;
    if (startBtn) startBtn.textContent = "Start Focus";
    if (pomoMode === "focus") pomoSecondsLeft = 25 * 60;
    else if (pomoMode === "shortBreak") pomoSecondsLeft = 5 * 60;
    else if (pomoMode === "longBreak") pomoSecondsLeft = 15 * 60;
    updatePomoDisplay();
  });

  updatePomoDisplay();
}

function startPomodoroTimer() {
  const startBtn = document.getElementById("pomoStartBtn");
  const display = document.getElementById("pomoTimeDisplay");
  if (startBtn) startBtn.textContent = "Pause Focus";
  pomoIsRunning = true;

  clearInterval(pomoTimer);
  pomoTimer = setInterval(() => {
    if (pomoSecondsLeft > 0) {
      pomoSecondsLeft--;
      const mins = Math.floor(pomoSecondsLeft / 60);
      const secs = pomoSecondsLeft % 60;
      if (display) display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    } else {
      clearInterval(pomoTimer);
      pomoIsRunning = false;
      if (startBtn) startBtn.textContent = "Start Next Session";
      
      if (pomoMode === "focus") {
        state.pomoStats.sessions += 1;
        state.pomoStats.minutes += 25;
        persistActiveProfile();
        updateDashboardOverview();
        showToast("🎉 Great focus session completed! Take a 5 min break.");
      }
    }
  }, 1000);
}

// ==========================================================================
// 13. GPA Calculator
// ==========================================================================

function initGpa() {
  renderGpaCourses();

  const gpaForm = document.getElementById("gpaCourseForm");
  gpaForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("gpaCodeInput").value.trim().toUpperCase();
    const title = document.getElementById("gpaTitleInput").value.trim();
    const credits = parseFloat(document.getElementById("gpaCreditsInput").value) || 3.0;
    const grade = document.getElementById("gpaGradeInput").value;

    const newCourse = {
      id: "g_" + Date.now(),
      code,
      title,
      credits,
      grade
    };

    state.gpaCourses.push(newCourse);
    persistActiveProfile();
    renderGpaCourses();
    updateDashboardOverview();
    gpaForm.reset();
    showToast(`Added ${code} to GPA calculation!`);
  });
}

function renderGpaCourses() {
  const tbody = document.getElementById("gpaTableBody");
  const currentGpaDisplay = document.getElementById("currentGpaScore");
  const totalCreditsDisplay = document.getElementById("totalCreditsScore");
  const gpaStatusMsg = document.getElementById("gpaStatusMsg");

  if (!tbody) return;

  let totalPoints = 0;
  let totalCredits = 0;

  state.gpaCourses.forEach(c => {
    const pts = GRADE_POINTS[c.grade] || 0.0;
    totalPoints += pts * c.credits;
    totalCredits += c.credits;
  });

  const calculatedGpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";

  // Update profile's current GPA
  if (state.student) {
    state.student.currentGpa = parseFloat(calculatedGpa);
  }

  if (currentGpaDisplay) currentGpaDisplay.textContent = calculatedGpa;
  if (totalCreditsDisplay) totalCreditsDisplay.textContent = `${totalCredits} Credits`;
  
  if (gpaStatusMsg) {
    const gpaNum = parseFloat(calculatedGpa);
    if (gpaNum >= 3.8) gpaStatusMsg.textContent = "🌟 Summa Cum Laude / Dean's Honor Standing";
    else if (gpaNum >= 3.5) gpaStatusMsg.textContent = "✨ High Honor Standing";
    else if (gpaNum >= 3.0) gpaStatusMsg.textContent = "👍 Good Academic Standing";
    else gpaStatusMsg.textContent = "⚠️ Academic Recovery Attention Needed";
  }

  if (state.gpaCourses.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center p-3 text-muted">No courses added yet. Add your enrolled classes below.</td></tr>`;
    return;
  }

  tbody.innerHTML = state.gpaCourses.map(c => `
    <tr>
      <td><strong>${escapeHTML(c.code)}</strong></td>
      <td>${escapeHTML(c.title)}</td>
      <td>${c.credits}</td>
      <td><span class="grade-badge grade-${c.grade.replace('+', 'plus').replace('-', 'minus')}">${c.grade}</span></td>
      <td>
        <button class="btn btn-secondary btn-xs" onclick="deleteGpaCourse('${c.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function deleteGpaCourse(courseId) {
  state.gpaCourses = state.gpaCourses.filter(c => c.id !== courseId);
  persistActiveProfile();
  renderGpaCourses();
  updateDashboardOverview();
  showToast("Course removed from GPA calculation");
}

// ==========================================================================
// 14. Quick Notes
// ==========================================================================

function initNotes() {
  renderNotes();

  const noteForm = document.getElementById("noteForm");
  const openNoteModalBtn = document.getElementById("openAddNoteModalBtn");

  openNoteModalBtn?.addEventListener("click", () => {
    noteForm?.reset();
    openModal("noteModal");
  });

  noteForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("noteTitleInput").value.trim();
    const tag = document.getElementById("noteTagInput").value;
    const color = document.getElementById("noteColorInput").value;
    const content = document.getElementById("noteContentInput").value.trim();

    const newNote = {
      id: "n_" + Date.now(),
      title,
      tag,
      color,
      content,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    };

    state.notes.unshift(newNote);
    persistActiveProfile();
    renderNotes();
    closeModal("noteModal");
    noteForm.reset();
    showToast("Sticky note pinned!");
  });

  // Note Tag Filter
  document.querySelectorAll(".note-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".note-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.noteTagFilter = btn.getAttribute("data-tag") || "all";
      renderNotes();
    });
  });
}

function renderNotes() {
  const container = document.getElementById("notesGridContainer");
  if (!container) return;

  const filtered = state.notes.filter(n => {
    if (state.noteTagFilter === "all") return true;
    return n.tag === state.noteTagFilter;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1;">
        <span class="empty-icon">📝</span>
        <h3>No sticky notes in this tag</h3>
        <p>Click "New Sticky Note" to pin formulas, concepts, or exam reminders.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(n => `
    <div class="note-card ${n.color || 'note-amber'}">
      <div class="note-header">
        <span class="note-tag">${escapeHTML(n.tag)}</span>
        <button class="note-del-btn" onclick="deleteNote('${n.id}')" aria-label="Delete Note">✕</button>
      </div>
      <h3 class="note-title">${escapeHTML(n.title)}</h3>
      <div class="note-content">${escapeHTML(n.content).replace(/\n/g, '<br>')}</div>
      <div class="note-footer">${n.date}</div>
    </div>
  `).join("");
}

function deleteNote(noteId) {
  state.notes = state.notes.filter(n => n.id !== noteId);
  persistActiveProfile();
  renderNotes();
  showToast("Note unpinned");
}

// ==========================================================================
// 15. Flashcards
// ==========================================================================

function initFlashcards() {
  renderDeckSelector();
  renderFlashcard();

  const flashcardForm = document.getElementById("flashcardForm");
  const openFlashModalBtn = document.getElementById("openAddFlashcardModalBtn");
  const cardElement = document.getElementById("activeFlashcard");

  openFlashModalBtn?.addEventListener("click", () => {
    flashcardForm?.reset();
    document.getElementById("flashDeckInput").value = state.currentDeck || "Custom";
    openModal("flashcardModal");
  });

  cardElement?.addEventListener("click", () => {
    cardElement.classList.toggle("flipped");
  });

  document.getElementById("prevCardBtn")?.addEventListener("click", () => {
    const deck = state.flashcards[state.currentDeck] || [];
    if (deck.length > 0) {
      state.currentCardIndex = (state.currentCardIndex - 1 + deck.length) % deck.length;
      cardElement?.classList.remove("flipped");
      renderFlashcard();
    }
  });

  document.getElementById("nextCardBtn")?.addEventListener("click", () => {
    const deck = state.flashcards[state.currentDeck] || [];
    if (deck.length > 0) {
      state.currentCardIndex = (state.currentCardIndex + 1) % deck.length;
      cardElement?.classList.remove("flipped");
      renderFlashcard();
    }
  });

  flashcardForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const deck = document.getElementById("flashDeckInput").value.trim() || "Custom";
    const q = document.getElementById("flashQuestionInput").value.trim();
    const a = document.getElementById("flashAnswerInput").value.trim();

    if (!state.flashcards[deck]) {
      state.flashcards[deck] = [];
    }
    state.flashcards[deck].push({ q, a });

    state.currentDeck = deck;
    state.currentCardIndex = state.flashcards[deck].length - 1;
    persistActiveProfile();
    renderDeckSelector();
    renderFlashcard();
    closeModal("flashcardModal");
    flashcardForm.reset();
    showToast(`Added flashcard to ${deck}!`);
  });
}

function renderDeckSelector() {
  const container = document.getElementById("flashcardDeckTabs");
  if (!container) return;

  const decks = Object.keys(state.flashcards);
  if (decks.length === 0) {
    state.flashcards["General"] = [{ q: "What is Active Recall?", a: "Testing yourself on material to stimulate memory retrieval." }];
  }

  container.innerHTML = Object.keys(state.flashcards).map(deck => `
    <button class="deck-tab-btn ${deck === state.currentDeck ? 'active' : ''}" onclick="selectDeck('${escapeHTML(deck)}')">
      ${escapeHTML(deck)} (${state.flashcards[deck].length})
    </button>
  `).join("");
}

function selectDeck(deckName) {
  state.currentDeck = deckName;
  state.currentCardIndex = 0;
  document.getElementById("activeFlashcard")?.classList.remove("flipped");
  renderDeckSelector();
  renderFlashcard();
}

function renderFlashcard() {
  const deck = state.flashcards[state.currentDeck] || [];
  const qEl = document.getElementById("mainCardQuestion");
  const aEl = document.getElementById("mainCardAnswer");
  const countEl = document.getElementById("cardCounterDisplay");

  if (deck.length === 0) {
    if (qEl) qEl.textContent = "No cards in this deck yet.";
    if (aEl) aEl.textContent = "Click 'New Flashcard' to create recall cards.";
    if (countEl) countEl.textContent = "0 / 0";
    return;
  }

  const card = deck[state.currentCardIndex];
  if (qEl) qEl.textContent = card.q;
  if (aEl) aEl.textContent = card.a;
  if (countEl) countEl.textContent = `${state.currentCardIndex + 1} / ${deck.length}`;
}

// ==========================================================================
// 16. Resource Vault
// ==========================================================================

function initResources() {
  renderResources();

  const resourceForm = document.getElementById("resourceForm");
  const openResModalBtn = document.getElementById("openAddResourceModalBtn");

  openResModalBtn?.addEventListener("click", () => {
    resourceForm?.reset();
    openModal("resourceModal");
  });

  resourceForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("resTitleInput").value.trim();
    const url = document.getElementById("resUrlInput").value.trim();
    const category = document.getElementById("resCategoryInput").value;
    const icon = document.getElementById("resIconInput").value.trim() || "📚";
    const desc = document.getElementById("resDescInput").value.trim() || "Academic bookmark link";

    const newRes = {
      id: "r_" + Date.now(),
      title,
      url,
      category,
      icon,
      desc
    };

    state.resources.push(newRes);
    persistActiveProfile();
    renderResources();
    closeModal("resourceModal");
    resourceForm.reset();
    showToast("Bookmark added to Resource Vault!");
  });
}

function renderResources() {
  const grid = document.getElementById("resourceVaultGrid");
  if (!grid) return;

  if (state.resources.length === 0) {
    grid.innerHTML = `<p class="text-sm text-muted">No resource links added yet.</p>`;
    return;
  }

  grid.innerHTML = state.resources.map(r => `
    <div class="resource-card">
      <div class="resource-icon">${r.icon || '📚'}</div>
      <div class="resource-info">
        <h4 class="resource-title"><a href="${r.url}" target="_blank" rel="noopener noreferrer">${escapeHTML(r.title)} ↗</a></h4>
        <span class="resource-cat">${escapeHTML(r.category)}</span>
        <p class="resource-desc">${escapeHTML(r.desc)}</p>
      </div>
      <button class="btn btn-secondary btn-xs" onclick="deleteResource('${r.id}')" style="align-self: flex-start;">✕</button>
    </div>
  `).join("");
}

function deleteResource(resId) {
  state.resources = state.resources.filter(r => r.id !== resId);
  persistActiveProfile();
  renderResources();
  showToast("Bookmark removed");
}

// ==========================================================================
// 17. Overview Dashboard Summary
// ==========================================================================

function updateDashboardOverview() {
  const pendingTasks = state.tasks.filter(t => !t.completed);
  
  // Pending tasks count
  const pendingEl = document.getElementById("statPendingTasks");
  if (pendingEl) pendingEl.textContent = pendingTasks.length;

  // Study hours
  const totalHours = pendingTasks.reduce((acc, t) => acc + (t.estHours || 1.0), 0);
  const hoursEl = document.getElementById("statEstHours");
  if (hoursEl) hoursEl.textContent = `${totalHours.toFixed(1)}h`;

  // Focus Minutes
  const pomoEl = document.getElementById("statPomoMins");
  if (pomoEl) pomoEl.textContent = `${state.pomoStats.minutes || 0}m`;

  // GPA Preview
  const gpaPreview = document.getElementById("statGpaPreview");
  if (gpaPreview && state.student) {
    gpaPreview.textContent = (state.student.currentGpa || 3.85).toFixed(2);
  }

  // Today's Urgent Tasks on Overview
  const urgentList = document.getElementById("dashboardUrgentTasks");
  if (urgentList) {
    if (pendingTasks.length === 0) {
      urgentList.innerHTML = `<p class="text-sm text-muted text-center p-3">🎉 All assignments caught up! Great job!</p>`;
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
  const todayClasses = state.schedule.filter(s => s.day === state.currentDayTab || s.day === "Wednesday");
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
// 18. Modals System & Global Search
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

function initGlobalSearch() {
  const searchInput = document.getElementById("globalSearchInput");
  searchInput?.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) return;

    // Check if matching any student profile
    const hasProfileMatch = state.profiles.some(p => p.name.toLowerCase().includes(query) || p.major.toLowerCase().includes(query));
    if (hasProfileMatch && query.length > 2) {
      const pTab = document.getElementById("tabNavProfiles");
      pTab?.click();
      state.profileSearchQuery = query;
      const sInput = document.getElementById("profileSearchInput");
      if (sInput) sInput.value = query;
      renderProfilesDirectory();
      return;
    }

    // Filter tasks and switch to tasks tab if searching tasks
    const hasMatchingTask = state.tasks.some(t => t.title.toLowerCase().includes(query) || t.course.toLowerCase().includes(query));
    if (hasMatchingTask) {
      document.getElementById("tabNavTasks")?.click();
      state.taskFilter = "all";
      renderTasks();
    }
  });
}

// Scratchpad auto-save
document.getElementById("quickScratchpad")?.addEventListener("input", (e) => {
  state.scratchpad = e.target.value;
  persistActiveProfile();
});

// Toast notification helper
function showToast(msg) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = msg;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Helper for XSS prevention
function escapeHTML(str) {
  if (!str) return "";
  return String(str).replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
