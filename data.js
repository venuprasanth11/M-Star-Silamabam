/* =========================================================
   M Star Silambam — Shared Data Store
   Reads/writes a single JSON object in localStorage so that
   changes made in admin.html immediately reflect on index.html
   (same browser, no server required).
   ========================================================= */

const STORAGE_KEY = "mstar_silambam_data_v1";

const DEFAULT_DATA = {
  siteName: "M Star Silambam Sports Association",
  tagline: "Place to turn Normal Humans like a Warriors",

  hero: {
    eyebrow: "TAMIL MARTIAL ARTS TRAINING",
    title: "Learn Silambam and Kalaripayattu with the Well-Trained Instructors",
    subtitle: "Programs, class information, and lessons — in both online and offline classes.",
    primaryBtn: "Start Learning",
    secondaryBtn: "Watch Lessons"
  },

  liveBatch: {
    show: true,
    label: "LIVE BATCH",
    title: "Beginner Footwork",
    time: "Today, 6:30 PM"
  },

  announcements: [],
  announcement_links: [], // New: For the dedicated announcement page
  achievements: [],        // New: For the dedicated achievement page

  paths: [
    { tag: "Learn First", title: "Programs &amp; Lessons", text: "Programs, class information, and lessons lead the student journey." },
    { tag: "Video Class", title: "Online Academy", text: "Instructors add lesson videos so students can watch and practice from home." },
    { tag: "Store Second", title: "Equipment Shop", text: "Training gear and uniforms are available after students choose their class path." }
  ],

  programs: [
    { level: "FOUNDATION", name: "Single Stick Basics", desc: "Stance, grip, and basic footwork for new students.", lessons: 6 },
    { level: "INTERMEDIATE", name: "Silambu Adi Patterns", desc: "Core staff-strike sequences and partner drills.", lessons: 8 },
    { level: "ADVANCED", name: "Sarakku &amp; Sword Forms", desc: "Advanced staff patterns and traditional sword work.", lessons: 10 }
  ],

  videos: [],

  gallery: [],
  galleryAutoAdjust: false,

  locations: [
    {
      tag: "CLASS 1",
      name: "Main Class &amp; Office of M Star Silambam Sports Association",
      address: "W42F+33P, Allapuram, Thorapadi, Vellore, Tamil Nadu 632002, India",
      mapQuery: "W42F+33P, Allapuram, Thorapadi, Vellore, Tamil Nadu",
      timings: "Mon–Sat · 6:00–8:00 AM &amp; 5:00–7:00 PM"
    },
    {
      tag: "CLASS 2",
      name: "Second Class",
      address: "V4PF+XR9, Thiruvalluvar Nagar, Ramset Nagar, Vellore, Tamil Nadu",
      mapQuery: "V4PF+XR9, Thiruvalluvar Nagar, Ramset Nagar, Vellore, Tamil Nadu",
      timings: "Tue–Sun · 6:30–8:30 AM"
    },
    {
      tag: "CLASS 3",
      name: "Class 3",
      address: "Vellore, Tamil Nadu, India",
      mapQuery: "Vellore, Tamil Nadu",
      timings: "Mon, Wed, Fri · 6:00–8:00 PM"
    }
  ],

  products: [],

  reviews: {
    overall: 0,
    count: 0,
    items: []
  },

  donation: {
    title: "Support M Star Silambam",
    text: "Your support helps class training, student practice, and academy events.",
    upi: "venuprasanth11-2@okicici"
  },

  contact: {
    intro: "Visitors can contact the academy directly through phone, WhatsApp, email, and location details. Shop orders open WhatsApp with full order details.",
    phone: "+91 99945 93130",
    whatsapp: "+91 99945 93130",
    email: "info@mstarsilambam.com",
    address: "W42F+33P, Allapuram, Thorapadi, Vellore, Tamil Nadu 632002, India",
    instagram: "#",
    youtube: "#",
    facebook: "#"
  }
};

function getData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    const parsed = JSON.parse(raw);
    // shallow-merge with defaults so new fields added later don't break old saved data
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT_DATA)), parsed);
  } catch (e) {
    console.error("Failed to read site data, using defaults", e);
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
}
