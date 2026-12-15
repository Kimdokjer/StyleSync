/* StyleSync app prototype
 * Vanilla JS, no build step, no database. All makers, pieces, events, venues
 * and accounts below are SAMPLE DATA for demonstration.
 * Everything a visitor does (accounts, pop-ups, venues, stock, reservations,
 * notifications) is saved in this browser's localStorage.
 */

// ---------- Sample data ----------
const USER_LOC = { name: "WMSU Main Campus", lat: 6.9131, lng: 122.0626 };

const VENUE_TYPES = ["Mall or shopping center", "Café or restaurant", "School or university", "Park or plaza", "Market", "Event venue or hall", "Other public place"];

// Public venues only (never creators' homes). Coordinates are approximate.
const SEED_VENUES = [
  { id: "wmsu", name: "WMSU Grandstand", type: "School or university", street: "Normal Road", barangay: "Baliwasan", landmark: "Inside WMSU Main Campus", lat: 6.9126, lng: 122.0634 },
  { id: "kcc", name: "KCC Mall de Zamboanga, Activity Center", type: "Mall or shopping center", street: "Gov. Camins Avenue", barangay: "Canelar", landmark: "Ground floor activity area", lat: 6.9213, lng: 122.0797 },
  { id: "paseo", name: "Paseo del Mar", type: "Park or plaza", street: "Valderosa Street", barangay: "Pueblo", landmark: "Beside Fort Pilar", lat: 6.9018, lng: 122.0735 },
  { id: "plaza", name: "Plaza Pershing", type: "Park or plaza", street: "Gen. Vicente Alvarez Street", barangay: "Pueblo", landmark: "Across City Hall", lat: 6.9066, lng: 122.0766 },
  { id: "pasonanca", name: "Pasonanca Park", type: "Park or plaza", street: "Pasonanca Road", barangay: "Pasonanca", landmark: "Near the Scout Jamboree area", lat: 6.9531, lng: 122.0688 },
  { id: "tetuan", name: "Tetuan Café Meetup Point", type: "Café or restaurant", street: "Don Alfaro Street", barangay: "Tetuan", landmark: "Public café, ground floor", lat: 6.9182, lng: 122.088 }
];

const MAKERS = [
  { id: "m1", name: "Retaso Reworks", style: "Upcycled", color: "#2f4f7a", area: "Tumaga",
    bio: "Patchwork jackets, tote bags and skirts made from denim offcuts and fabric scraps (retaso).", pro: true, since: "2023" },
  { id: "m2", name: "Kalye Thread", style: "Streetwear", color: "#161514", area: "Sta. Maria",
    bio: "Small-batch streetwear tees and hoodies printed in Zamboanga. Drops of 20 pieces or less.", pro: false, since: "2022" },
  { id: "m3", name: "Puntada Crochet", style: "Crochet", color: "#b81d24", area: "Baliwasan",
    bio: "Hand-crocheted tops, bucket hats and bags. Every piece takes 6 to 15 hours to make.", pro: false, since: "2024" },
  { id: "m4", name: "Sulat Studio", style: "Hand-painted", color: "#ee6326", area: "Pasonanca",
    bio: "Hand-painted shirts and caps inspired by the vinta sails and Zamboanga's coastline.", pro: true, since: "2023" },
  { id: "m5", name: "Tela Atelier", style: "Filipiniana-inspired", color: "#7a4a2f", area: "Tetuan",
    bio: "Modern Filipiniana-inspired tops and blouses in breathable local fabrics.", pro: false, since: "2021" },
  { id: "m6", name: "Baybay Basics", style: "Basics", color: "#3f6b5a", area: "Canelar",
    bio: "Linen and cotton everyday basics, cut and sewn in small batches.", pro: false, since: "2024" }
];

// Stock is kept per size: { S: 2, M: 1 }
const ITEMS = {
  m1: [
    { id: "i11", name: "Patchwork denim jacket", price: 1200, type: "jacket", stock: { S: 1, M: 1, L: 1 } },
    { id: "i12", name: "Retaso tote bag", price: 350, type: "bag", stock: { "One size": 8 } },
    { id: "i13", name: "Upcycled denim skirt", price: 650, type: "skirt", stock: { S: 2, M: 2 } }
  ],
  m2: [
    { id: "i21", name: "Chavacano script tee", price: 450, type: "tee", stock: { S: 3, M: 4, L: 3, XL: 2 } },
    { id: "i22", name: "Heavyweight hoodie", price: 950, type: "hoodie", stock: { M: 2, L: 3, XL: 1 } },
    { id: "i23", name: "Boxy pocket tee", price: 420, type: "tee", stock: { S: 3, M: 3, L: 3 } }
  ],
  m3: [
    { id: "i31", name: "Crochet halter top", price: 680, type: "top", stock: { XS: 1, S: 2, M: 1 } },
    { id: "i32", name: "Bucket hat", price: 380, type: "hat", stock: { "One size": 7 } },
    { id: "i33", name: "Granny-square bag", price: 520, type: "bag", stock: { "One size": 5 } },
    { id: "i34", name: "Crochet cardigan", price: 1100, type: "jacket", stock: { S: 1, M: 1 } }
  ],
  m4: [
    { id: "i41", name: "Vinta sail painted tee", price: 550, type: "tee", stock: { S: 2, M: 2, L: 2 } },
    { id: "i42", name: "Hand-painted cap", price: 400, type: "hat", stock: { "One size": 10 } },
    { id: "i43", name: "Painted tote", price: 380, type: "bag", stock: { "One size": 7 } }
  ],
  m5: [
    { id: "i51", name: "Butterfly-sleeve blouse", price: 890, type: "top", stock: { S: 2, M: 2, L: 1 } },
    { id: "i52", name: "Modern baro top", price: 990, type: "top", stock: { M: 2, L: 1 } },
    { id: "i53", name: "Wrap skirt", price: 750, type: "skirt", stock: { S: 1, M: 2, L: 1 } }
  ],
  m6: [
    { id: "i61", name: "Linen button-down", price: 780, type: "shirt", stock: { S: 2, M: 2, L: 2, XL: 2 } },
    { id: "i62", name: "Cotton relaxed tee", price: 320, type: "tee", stock: { S: 4, M: 4, L: 4, XL: 3 } },
    { id: "i63", name: "Linen shorts", price: 520, type: "skirt", stock: { S: 2, M: 2, L: 2 } }
  ]
};

// Sample events. `day` is the weekday the event starts (0 = Sunday ... 6 = Saturday);
// `days` is how many days it runs. Dates are worked out fresh from today on every load.
const SEED_POPUPS = [
  { id: "p1", title: "WMSU Org Fair Bazaar", venue: "wmsu", day: 3, days: 3, start: "10:00", end: "17:00", makers: ["m1", "m3", "m5"],
    desc: "Student organizations' fair with a makers' row near the grandstand." },
  { id: "p2", title: "Sunset Makers Market", venue: "paseo", day: 6, days: 1, start: "16:00", end: "21:00", makers: ["m2", "m4", "m6"],
    desc: "Open-air evening market by the sea." },
  { id: "p3", title: "KCC Weekend Bazaar", venue: "kcc", day: 6, days: 2, start: "10:00", end: "20:00", makers: ["m1", "m2", "m6"],
    desc: "Two-day indoor bazaar at the mall's activity center." },
  { id: "p4", title: "Crochet and Coffee Trunk Show", venue: "tetuan", day: 0, days: 1, start: "14:00", end: "18:00", makers: ["m3"],
    desc: "Try on crochet pieces over coffee." },
  { id: "p5", title: "Pasonanca Sunday Market", venue: "pasonanca", day: 0, days: 1, start: "07:00", end: "12:00", makers: ["m4", "m5"],
    desc: "Morning market near the park entrance." },
  { id: "p6", title: "Plaza Pershing Night Pop-up", venue: "plaza", day: 4, days: 2, start: "17:00", end: "21:00", makers: ["m2", "m4"],
    desc: "Thursday and Friday night pop-up at the plaza." }
];
const STYLES = ["All", "Upcycled", "Streetwear", "Crochet", "Hand-painted", "Filipiniana-inspired", "Basics"];
const AREAS = ["Ayala", "Baliwasan", "Boalan", "Cabatangan", "Calarian", "Camino Nuevo", "Canelar", "Divisoria", "Guiwan", "Lunzuran", "Mercedes", "Pasonanca", "Pueblo", "Putik", "Recodo", "San Jose", "San Roque", "Sinunuc", "Sta. Barbara", "Sta. Catalina", "Sta. Maria", "Talon-Talon", "Tetuan", "Tugbungan", "Tumaga", "Other"];
const ITEM_TYPES = [["tee", "T-shirt"], ["shirt", "Button-down"], ["top", "Top or blouse"], ["hoodie", "Hoodie"], ["jacket", "Jacket or cardigan"], ["skirt", "Skirt or shorts"], ["bag", "Bag"], ["hat", "Hat or cap"]];
const SIZES = ["XS", "S", "M", "L", "XL", "One size"];
const COLORS = ["#2f4f7a", "#b81d24", "#ee6326", "#7a4a2f", "#3f6b5a", "#6b3f7a", "#1b2838", "#a0522d"];
const STORE_KEY = "stylesync-demo-v3";
const OLD_STORE_KEY = "stylesync-demo-v2";
const DEMO_PW = "demo1234";

// ---------- Demo password hashing ----------
// Prototype only: there is no server, so accounts live in this browser.
// Passwords are never stored as typed; they are salted and hashed (cyrb53).
// The production app will use a secure server with proper password hashing.
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}
const hashPw = (email, pw) => cyrb53("stylesync:" + email.toLowerCase() + ":" + pw, 7);

// ---------- Sample accounts ----------
// Shoppers follow makers; these follows are what creators see as their followers.
const SEED_SHOPPERS = [
  { id: "s1", name: "Crystal Dela Cruz", email: "crystal@stylesync.test", area: "Baliwasan", joined: "2025-08-14", color: "#b81d24",
    bio: "BS Accountancy student at WMSU. Always hunting for crochet tops and one-of-a-kind tees.", styles: ["Crochet", "Streetwear"],
    follows: { m3: "2025-09-02", m4: "2025-10-11", m2: "2025-11-20" } },
  { id: "s2", name: "Ana Reyes", email: "ana@stylesync.test", area: "Tetuan", joined: "2025-07-03", color: "#7a4a2f",
    bio: "Nursing student. I like Filipiniana-inspired pieces I can wear to class.", styles: ["Filipiniana-inspired", "Crochet"],
    follows: { m3: "2025-07-20", m1: "2025-08-01", m5: "2025-08-15" } },
  { id: "s3", name: "Joy Mendoza", email: "joy@stylesync.test", area: "Sta. Maria", joined: "2025-09-21", color: "#3f6b5a",
    bio: "Weekend bazaar regular. Basics and bucket hats.", styles: ["Basics", "Crochet"],
    follows: { m3: "2025-09-25", m6: "2025-10-02" } },
  { id: "s4", name: "Miguel Santos", email: "miguel@stylesync.test", area: "Canelar", joined: "2025-06-30", color: "#161514",
    bio: "Streetwear and hand-painted caps. Engineering student.", styles: ["Streetwear", "Hand-painted"],
    follows: { m2: "2025-07-02", m4: "2025-07-09" } },
  { id: "s5", name: "Rhea Lim", email: "rhea@stylesync.test", area: "Pasonanca", joined: "2025-10-05", color: "#6b3f7a",
    bio: "Thrift and upcycling fan. Trying to buy less fast fashion this year.", styles: ["Upcycled", "Crochet"],
    follows: { m3: "2025-10-06", m5: "2025-10-20", m1: "2025-11-03" } },
  { id: "s6", name: "Kenji Tan", email: "kenji@stylesync.test", area: "Tumaga", joined: "2025-11-12", color: "#2f4f7a",
    bio: "IT student. Hoodies, boxy tees and gifts for my sister.", styles: ["Streetwear", "Basics"],
    follows: { m2: "2025-11-12", m6: "2025-11-14", m3: "2025-11-30" } },
  { id: "s7", name: "Bea Cruz", email: "bea@stylesync.test", area: "Pueblo", joined: "2025-08-28", color: "#ee6326",
    bio: "I collect hand-painted totes from every bazaar I go to.", styles: ["Hand-painted", "Crochet"],
    follows: { m4: "2025-09-01", m3: "2025-12-01" } },
  { id: "s8", name: "Paolo Ramos", email: "paolo@stylesync.test", area: "San Jose", joined: "2025-12-02", color: "#a0522d",
    bio: "Denim and patchwork everything.", styles: ["Upcycled", "Streetwear"],
    follows: { m1: "2025-12-03", m2: "2025-12-03" } }
];
// One creator account per sample maker. The maker is the shop; the account is the person running it.
const SEED_CREATORS = [
  { id: "c1", makerId: "m1", name: "Lara Villanueva", email: "retaso@stylesync.test", joined: "2023-03-10" },
  { id: "c2", makerId: "m2", name: "Carlo Ignacio", email: "kalye@stylesync.test", joined: "2022-11-02" },
  { id: "c3", makerId: "m3", name: "Mara Gonzales", email: "puntada@stylesync.test", joined: "2024-01-18" },
  { id: "c4", makerId: "m4", name: "Jules Fernandez", email: "sulat@stylesync.test", joined: "2023-05-27" },
  { id: "c5", makerId: "m5", name: "Tessa Alvarez", email: "tela@stylesync.test", joined: "2021-09-09" },
  { id: "c6", makerId: "m6", name: "Nico Bautista", email: "baybay@stylesync.test", joined: "2024-04-04" }
];
// First, middle (optional), last name and birthday for each sample account
const SEED_PEOPLE = {
  s1: ["Crystal", "Santos", "Dela Cruz", "2006-03-14"], s2: ["Ana", "Lopez", "Reyes", "2005-07-22"],
  s3: ["Joy", "", "Mendoza", "2004-11-02"], s4: ["Miguel", "Ramos", "Santos", "2005-01-30"],
  s5: ["Rhea", "Go", "Lim", "2006-09-09"], s6: ["Kenji", "", "Tan", "2004-05-18"],
  s7: ["Bea", "Flores", "Cruz", "2007-02-11"], s8: ["Paolo", "Diaz", "Ramos", "2003-12-25"],
  c1: ["Lara", "Mae", "Villanueva", "1998-04-03"], c2: ["Carlo", "", "Ignacio", "1996-10-17"],
  c3: ["Mara", "Joy", "Gonzales", "2001-06-08"], c4: ["Jules", "", "Fernandez", "1999-08-21"],
  c5: ["Tessa", "Rose", "Alvarez", "1994-02-27"], c6: ["Nico", "", "Bautista", "2000-12-01"]
};
const MIN_AGE = { shopper: 13, creator: 18 };

const DEMO_LOGINS = [
  { email: "crystal@stylesync.test", label: "Shopper", who: "Crystal Dela Cruz" },
  { email: "puntada@stylesync.test", label: "Creator", who: "Puntada Crochet" }
];

// ---------- Dates ----------
function nextDateForDay(day) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  const diff = (day - d.getDay() + 7) % 7;
  d.setDate(d.getDate() + diff);
  return d;
}
function isoDate(d) {
  const z = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
function parseISO(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmtTime(t) {
  const [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const hh = ((h + 11) % 12) + 1;
  return m ? `${hh}:${String(m).padStart(2, "0")} ${ap}` : `${hh} ${ap}`;
}
function fmtDay(iso) {
  const d = parseISO(iso);
  return `${DAY[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`;
}
function fmtMonth(iso) {
  const d = parseISO(iso);
  return `${MON[d.getMonth()]} ${d.getFullYear()}`;
}


// ---------- More date helpers ----------
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const todayISO = () => isoDate(new Date());
function addDays(iso, n) {
  const d = parseISO(iso);
  d.setDate(d.getDate() + n);
  return isoDate(d);
}
function daysBetween(a, b) {
  return Math.round((parseISO(b) - parseISO(a)) / 86400000);
}
function daysInMonth(y, m) { // m is 1-12
  return new Date(y, m, 0).getDate();
}
function nowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function datesInRange(a, b) {
  const out = [];
  for (let d = a; d <= b; d = addDays(d, 1)) out.push(d);
  return out;
}
function fmtRange(a, b) {
  if (a === b) return fmtDay(a);
  const A = parseISO(a), B = parseISO(b);
  if (A.getMonth() === B.getMonth()) return `${DAY[A.getDay()]}–${DAY[B.getDay()]}, ${MON[A.getMonth()]} ${A.getDate()}–${B.getDate()}`;
  return `${DAY[A.getDay()]}, ${MON[A.getMonth()]} ${A.getDate()} – ${DAY[B.getDay()]}, ${MON[B.getMonth()]} ${B.getDate()}`;
}

// ---------- State ----------
function seedVenues() {
  return SEED_VENUES.map((v) => ({ ...v, status: "approved", addedBy: null }));
}
function seedReservations() {
  const sat = isoDate(nextDateForDay(6));
  const wed = isoDate(nextDateForDay(3));
  const lastSun = addDays(isoDate(nextDateForDay(0)), -7);
  return [
    { code: "SS-4821", itemId: "i31", makerId: "m3", size: "S", popupId: "p1", pickupDate: wed, shopperId: "s2", name: "Ana L. Reyes", status: "reserved", createdAt: addDays(todayISO(), -1) },
    { code: "SS-3307", itemId: "i32", makerId: "m3", size: "One size", popupId: "p4", pickupDate: lastSun, shopperId: "s3", name: "Joy Mendoza", status: "picked", createdAt: addDays(lastSun, -3) },
    { code: "SS-5190", itemId: "i33", makerId: "m3", size: "One size", popupId: "p4", pickupDate: lastSun, shopperId: "s5", name: "Rhea G. Lim", status: "picked", createdAt: addDays(lastSun, -2) },
    { code: "SS-6012", itemId: "i32", makerId: "m3", size: "One size", popupId: "p4", pickupDate: lastSun, shopperId: "s6", name: "Kenji Tan", status: "noshow", createdAt: addDays(lastSun, -2) },
    { code: "SS-2648", itemId: "i41", makerId: "m4", size: "M", popupId: "p2", pickupDate: sat, shopperId: "s1", name: "Crystal S. Dela Cruz", status: "reserved", createdAt: addDays(todayISO(), -2) }
  ];
}
function defaultState() {
  const accounts = [
    ...SEED_SHOPPERS.map((s) => ({ ...s, role: "shopper", pw: hashPw(s.email, DEMO_PW), sample: true })),
    ...SEED_CREATORS.map((c) => ({ ...c, role: "creator", pw: hashPw(c.email, DEMO_PW), sample: true }))
  ];
  return {
    version: 3,
    session: null,
    accounts,
    makers: MAKERS.map((m) => ({ ...m, verified: true, featured: null })),
    items: JSON.parse(JSON.stringify(ITEMS)),
    venues: seedVenues(),
    popups: [],          // pop-ups created by creators (fixed dates)
    joins: {},           // popupId -> makerIds that joined an event they didn't create
    leaves: {},          // popupId -> makerIds that left a sample event
    reservations: seedReservations(),
    notifs: [],
    views: { m3: 46, m1: 88, m4: 61 } // shop page views (sample counts)
  };
}

// Bring data saved by the previous version (v2) forward, so test accounts survive the update
function migrateV2(old) {
  const d = defaultState();
  if (Array.isArray(old.accounts)) d.accounts = old.accounts;
  d.session = old.session || null;
  if (Array.isArray(old.makers)) d.makers = old.makers.map((m) => ({ featured: null, ...m }));
  if (old.items) {
    const inv = old.inventory || {};
    d.items = {};
    Object.entries(old.items).forEach(([mid, list]) => {
      d.items[mid] = list.map((it) => {
        if (it.stock && typeof it.stock === "object") return it;
        const seeded = (ITEMS[mid] || []).find((x) => x.id === it.id);
        if (seeded && inv[it.id] == null) return { ...it, stock: { ...seeded.stock } };
        const total = inv[it.id] != null ? inv[it.id] : it.stock || 0;
        const sizes = it.sizes && it.sizes.length ? it.sizes : ["One size"];
        const stock = {};
        sizes.forEach((z, i) => { stock[z] = Math.floor(total / sizes.length) + (i < total % sizes.length ? 1 : 0); });
        const { sizes: _s, ...rest } = it;
        return { ...rest, stock };
      });
    });
  }
  if (Array.isArray(old.creatorPopups)) {
    d.popups = old.creatorPopups.map((p) => ({ id: p.id, title: p.title, venue: p.venue, startDate: p.date, endDate: p.date, start: p.start, end: p.end,
      makers: p.makers, createdBy: p.makers[0], status: "active", desc: "" }));
  }
  if (Array.isArray(old.reservations)) {
    const known = new Set(d.reservations.map((r) => r.code));
    old.reservations.filter((r) => !known.has(r.code) && r.shopperId).forEach((r) => {
      d.reservations.push({ ...r, pickupDate: r.pickupDate || r.date || todayISO(), createdAt: r.createdAt || todayISO() });
    });
  }
  return d;
}

let saved = null;
try {
  saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
  if (!saved) {
    const old = JSON.parse(localStorage.getItem(OLD_STORE_KEY) || "null");
    if (old) saved = migrateV2(old);
  }
} catch (e) { saved = null; }
const data = Object.assign(defaultState(), saved || {});
function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) {
    if (typeof toast === "function" && typeof ui !== "undefined") toast("Browser storage is full. Try a smaller photo.");
  }
}
// ---------- Names and birthdays ----------
const cleanName = (s) => String(s || "").trim().replace(/\s+/g, " ");
const validName = (s) => /^[\p{L}][\p{L} .'\-]*$/u.test(s) && s.length <= 30;
function fullName(a) {
  return [a.first, a.middle ? a.middle.trim()[0].toUpperCase() + "." : "", a.last].filter(Boolean).join(" ");
}
function ageOn(dob, today = new Date()) {
  const b = parseISO(dob);
  let age = today.getFullYear() - b.getFullYear();
  const m = today.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < b.getDate())) age--;
  return age;
}
function fmtLongDate(iso) {
  const d = parseISO(iso);
  return `${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}
function yearsAgo(n) {
  const d = new Date();
  d.setFullYear(d.getFullYear() - n);
  return isoDate(d);
}
// Give every account first / middle / last fields (older saved accounts only had one name)
data.accounts.forEach((a) => {
  if (a.first == null) {
    const seed = SEED_PEOPLE[a.id];
    if (seed) [a.first, a.middle, a.last, a.dob] = seed;
    else { const parts = cleanName(a.name).split(" "); a.last = parts.length > 1 ? parts.pop() : ""; a.first = parts.join(" "); a.middle = ""; a.dob = a.dob || null; }
  }
  a.name = fullName(a);
});

// ---------- Accounts ----------
const account = (id) => data.accounts.find((a) => a.id === id);
const me = () => (data.session ? account(data.session) : null);
const role = () => (me() ? me().role : "guest");
const myMakerId = () => (me() && me().role === "creator" ? me().makerId : null);
const followsOf = (acc) => (acc && acc.follows) || {};
function followersOf(makerId) {
  return data.accounts
    .filter((a) => a.role === "shopper" && followsOf(a)[makerId])
    .sort((a, b) => followsOf(b)[makerId].localeCompare(followsOf(a)[makerId]));
}
function homeView() {
  return role() === "creator" ? "creator-home" : role() === "shopper" ? "explore" : "welcome";
}

// UI-only state (not saved)
const ui = {
  view: homeView(),
  params: {},
  history: [],
  style: "All",
  sort: "distance",
  activePin: null,
  sheet: null, // { makerId, itemId, size, popupId }
  toast: null,
  form: {}, // values kept when a form re-renders with an error
  error: null,
  errorField: null
};


// ---------- Helpers ----------
const $app = document.getElementById("app");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const peso = (n) => "₱" + Number(n).toLocaleString("en-PH");
const maker = (id) => data.makers.find((m) => m.id === id);
const itemsOf = (makerId) => data.items[makerId] || [];
const item = (makerId, itemId) => itemsOf(makerId).find((i) => i.id === itemId);
const initials = (name) => name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const isPro = (m) => !!(m && m.pro);
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

function km(a, b) {
  const R = 6371, toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// ---------- Venues ----------
const venue = (id) => data.venues.find((v) => v.id === id);
const venueAddress = (v) => [v.street, v.barangay !== "Other" ? v.barangay : "", "Zamboanga City"].filter(Boolean).join(", ");
// Venues a creator can pick: every approved venue, plus the ones they added that are still in review
function venuesFor(makerId) {
  return data.venues.filter((v) => v.status === "approved" || v.addedBy === makerId).sort((a, b) => a.name.localeCompare(b.name));
}

// ---------- Stock (kept per size) ----------
const sizesOf = (it) => SIZES.filter((z) => it.stock && it.stock[z] != null);
const stockLeft = (it, size) => (it.stock && it.stock[size]) || 0;
const totalStock = (it) => sizesOf(it).reduce((n, z) => n + stockLeft(it, z), 0);
function changeStock(makerId, itemId, size, delta) {
  const it = item(makerId, itemId);
  if (!it) return;
  it.stock[size] = Math.max(0, stockLeft(it, size) + delta);
}
const activeRes = (r) => r.status === "reserved";
const reservedCount = (it, size) => data.reservations.filter((r) => r.itemId === it.id && activeRes(r) && (!size || r.size === size)).length;

// ---------- Pop-ups ----------
// Sample events get fresh dates every load; creator pop-ups keep the dates they were given.
function seededPopups() {
  return SEED_POPUPS.map((p) => {
    const startDate = isoDate(nextDateForDay(p.day));
    return { id: p.id, title: p.title, venue: p.venue, startDate, endDate: addDays(startDate, p.days - 1), start: p.start, end: p.end,
      makers: p.makers, createdBy: null, status: "active", desc: p.desc, sample: true };
  });
}
function makersOf(p) {
  const joined = data.joins[p.id] || [];
  const left = data.leaves[p.id] || [];
  return [...new Set([...p.makers, ...joined])].filter((id) => !left.includes(id) && maker(id));
}
function everyPopup() {
  return [...seededPopups(), ...data.popups].map((p) => {
    const v = venue(p.venue);
    return { ...p, makers: makersOf(p), distance: v ? km(USER_LOC, v) : 0 };
  });
}
const popupById = (id) => everyPopup().find((p) => p.id === id);
// Ends today but closing time already passed counts as over
function isOver(p) {
  const t = todayISO();
  return p.endDate < t || (p.endDate === t && p.end <= nowHHMM());
}
const isUpcoming = (p) => p.status === "active" && !isOver(p);
const isToday = (p) => p.startDate <= todayISO() && todayISO() <= p.endDate;
const isLiveNow = (p) => isToday(p) && p.start <= nowHHMM() && nowHHMM() < p.end;
// Next day a shopper can still go: today if it hasn't closed yet, otherwise the next day in range
function nextOpenDay(p) {
  const t = todayISO();
  if (p.startDate > t) return p.startDate;
  if (p.end > nowHHMM()) return t;
  return addDays(t, 1) <= p.endDate ? addDays(t, 1) : null;
}
function pickupDays(p) {
  const first = nextOpenDay(p);
  return first ? datesInRange(first, p.endDate) : [];
}
// Why a pop-up isn't on the shopper map (for the creator's own view)
function hiddenReason(p) {
  const v = venue(p.venue);
  if (p.status === "cancelled") return "Cancelled";
  if (isOver(p)) return "Ended";
  if (!v || v.status !== "approved") return "Venue in review";
  if (!p.makers.some((id) => maker(id).verified)) return "Shop not verified yet";
  return null;
}
// What shoppers see: upcoming pop-ups at approved venues, listing verified makers only
function visiblePopups() {
  return everyPopup()
    .filter((p) => isUpcoming(p) && venue(p.venue) && venue(p.venue).status === "approved")
    .map((p) => ({ ...p, makers: p.makers.filter((id) => maker(id).verified) }))
    .filter((p) => p.makers.length);
}
const sortKey = (p) => (nextOpenDay(p) || p.startDate) + p.start;
function rankedPopups() {
  let list = visiblePopups();
  if (ui.style === "For you") {
    const fol = me() ? followsOf(me()) : {}, styles = prefStyles();
    list = list.filter((p) => p.makers.some((id) => fol[id] || styles.includes(maker(id).style)));
  } else if (ui.style !== "All") list = list.filter((p) => p.makers.some((id) => maker(id).style === ui.style));
  list.sort(ui.sort === "distance" ? (a, b) => a.distance - b.distance || sortKey(a).localeCompare(sortKey(b)) : (a, b) => sortKey(a).localeCompare(sortKey(b)) || a.distance - b.distance);
  return list;
}
function popupsForMaker(id, includeHidden = false) {
  const list = includeHidden ? everyPopup().filter((p) => p.makers.includes(id)) : visiblePopups().filter((p) => p.makers.includes(id));
  return list.sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}
// Two pop-ups clash when their dates overlap and their daily hours overlap
function clashes(a, b) {
  return a.startDate <= b.endDate && b.startDate <= a.endDate && a.start < b.end && b.start < a.end;
}
function clashFor(makerId, draft, ignoreId) {
  return everyPopup().find((p) => p.id !== ignoreId && p.status === "active" && !isOver(p) && p.makers.includes(makerId) && clashes(p, draft));
}

// ---------- Reservations ----------
// A reservation whose pickup day has passed without being marked becomes "overdue" for the creator
function resState(r) {
  if (r.status === "reserved") return r.pickupDate < todayISO() ? "overdue" : "reserved";
  return r.status;
}
const RES_LABEL = { reserved: "Reserved", overdue: "Pickup day passed", picked: "Picked up", noshow: "Not picked up", cancelled: "Cancelled",
  "maker-cancelled": "Cancelled by maker", "popup-cancelled": "Pop-up cancelled" };
function endReservation(r, status) {
  if (activeRes(r) && status !== "picked") changeStock(r.makerId, r.itemId, r.size, +1);
  r.status = status;
  r.closedAt = todayISO();
}

// ---------- Notifications ----------
function notify(accountIds, text, view, params) {
  [...new Set(accountIds)].filter(Boolean).forEach((to) => {
    data.notifs.unshift({ id: uid("n"), to, text, view: view || null, params: params || {}, at: new Date().toISOString(), read: false });
  });
  data.notifs = data.notifs.slice(0, 300);
}
const creatorAccountOf = (makerId) => { const a = data.accounts.find((x) => x.role === "creator" && x.makerId === makerId); return a ? a.id : null; };
const unreadCount = () => (me() ? data.notifs.filter((n) => n.to === me().id && !n.read).length : 0);
function timeAgo(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return Math.floor(s / 60) + " min ago";
  if (s < 86400) return Math.floor(s / 3600) + " h ago";
  return Math.floor(s / 86400) + " d ago";
}

// ---------- Navigation ----------
function go(view, params = {}) {
  ui.history.push({ view: ui.view, params: ui.params });
  ui.view = view;
  ui.params = params;
  ui.sheet = null;
  ui.error = null; ui.errorField = null;
  render(true);
}
function back() {
  const prev = ui.history.pop();
  if (prev) { ui.view = prev.view; ui.params = prev.params; }
  else ui.view = homeView();
  ui.error = null; ui.errorField = null;
  render(true);
}
function tab(view, params = {}) {
  ui.history = [];
  ui.view = view;
  ui.params = params;
  ui.sheet = null;
  ui.error = null; ui.errorField = null;
  render(true);
}
function toast(msg) {
  ui.toast = msg;
  render();
  clearTimeout(toast.t);
  // Remove the toast without re-rendering, so nothing the user is typing gets reset
  toast.t = setTimeout(() => { ui.toast = null; const t = $app.querySelector(".toast"); if (t) t.remove(); }, 2600);
}
// Guests can browse, but following and reserving need a shopper account
function requireShopper(reason) {
  if (role() === "shopper") return true;
  if (role() === "creator") { toast("Log in with a shopper account to " + reason); return false; }
  go("login", { reason: "Log in or sign up to " + reason + "." });
  return false;
}

// ---------- Stores, posts, custom orders, plan limits ----------
const LIMITS = {
  pieces: (m) => (isPro(m) ? Infinity : 15),
  photos: (m) => (isPro(m) ? 5 : 1),
  stores: (m) => (isPro(m) ? 5 : 1)
};
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first

// A maker's permanent store or branch (shops open to the public, never a home)
const SEED_STORES = {
  m5: [{ id: "st51", name: "Tela Atelier Studio Store", street: "Don Alfaro Street", barangay: "Tetuan", landmark: "2nd floor, above the pharmacy",
    lat: 6.9195, lng: 122.0862, days: [1, 2, 3, 4, 5, 6], open: "10:00", close: "18:00", status: "approved" }],
  m1: [
    { id: "st11", name: "Retaso Reworks Shop", street: "Tumaga Road", barangay: "Tumaga", landmark: "Beside the barangay hall",
      lat: 6.9365, lng: 122.0745, days: [2, 3, 4, 5, 6], open: "09:00", close: "17:00", status: "approved" },
    { id: "st12", name: "Retaso Kiosk at Paseo", street: "Valderosa Street", barangay: "Pueblo", landmark: "Kiosk 4, Paseo del Mar",
      lat: 6.9022, lng: 122.0728, days: [5, 6, 0], open: "16:00", close: "21:00", status: "approved" }
  ]
};
function seedPosts() {
  const ago = (d) => new Date(Date.now() - d * 86400000).toISOString();
  return {
    m4: [{ id: "po41", kind: "New drop", title: "Vinta sail tees in 6 new colors", text: "They land at Sunset Makers Market this Saturday. Reserve early, only 2 per size.", at: ago(1) }],
    m1: [{ id: "po11", kind: "Restock", title: "Retaso totes are back", text: "Eight new patchwork totes from this month's denim offcuts.", at: ago(3) }]
  };
}
function seedRequests() {
  const t = todayISO();
  return [
    { id: "rq1", makerId: "m4", shopperId: "s4", type: "hat", basedOn: "i42", size: "One size", color: "Navy cap, white vinta sail", notes: "Can you paint my name (MIGUEL) on the side? It's a birthday gift.",
      budget: 600, neededBy: addDays(t, 12), pickup: "popup", status: "quoted", createdAt: addDays(t, -2),
      quote: { price: 550, readyDate: addDays(t, 7), note: "Name in white brush letters. Ready for pickup at my next pop-up." } },
    { id: "rq2", makerId: "m1", shopperId: "s2", type: "jacket", basedOn: "i11", size: "M", color: "Light denim with floral patches", notes: "Same style as your patchwork jacket but cropped, around 20 inches long.",
      budget: 1300, neededBy: addDays(t, 20), pickup: "store", status: "new", createdAt: addDays(t, -1) }
  ];
}
// Older saved data doesn't have these fields yet
function normalizeData() {
  if (!Array.isArray(data.requests)) data.requests = seedRequests();
  if (!data.stockWatch) data.stockWatch = {};
  const posts = seedPosts();
  data.makers.forEach((m) => {
    if (m.stores === undefined) m.stores = JSON.parse(JSON.stringify(SEED_STORES[m.id] || []));
    if (m.posts === undefined) m.posts = posts[m.id] || [];
    if (m.customOrders === undefined) m.customOrders = ["m1", "m4"].includes(m.id);
  });
  Object.values(data.items).forEach((list) => list.forEach((it) => {
    if (!Array.isArray(it.photos)) it.photos = it.photo ? [it.photo] : [];
    delete it.photo;
  }));
}
normalizeData();

// ---------- Stores ----------
const storesOf = (m, all) => (m.stores || []).filter((s) => all || s.status === "approved");
function fmtDays(days) {
  const ord = DAY_ORDER.filter((d) => days.includes(d));
  if (ord.length === 7) return "Daily";
  // Collapse consecutive runs (Mon–Sat)
  const idx = ord.map((d) => DAY_ORDER.indexOf(d));
  const runs = [];
  idx.forEach((i) => { const r = runs[runs.length - 1]; if (r && i === r[1] + 1) r[1] = i; else runs.push([i, i]); });
  return runs.map(([a, b]) => (a === b ? WEEK[DAY_ORDER[a]] : `${WEEK[DAY_ORDER[a]]}–${WEEK[DAY_ORDER[b]]}`)).join(", ");
}
function storeOpenNow(s) {
  const now = nowHHMM();
  return s.days.includes(new Date().getDay()) && s.open <= now && now < s.close;
}
const directionsUrl = (p) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;

// ---------- Recommendations and search ----------
const prefStyles = () => (me() && me().role === "shopper" && me().styles) || [];
function recommendedShops(limit = 6) {
  const u = me();
  const follows = u ? followsOf(u) : {};
  const styles = prefStyles();
  // Shops in the shopper's styles come first, then other popular shops they don't follow yet
  return data.makers
    .filter((m) => m.verified && !follows[m.id] && m.id !== myMakerId())
    .map((m) => ({ m, score: (styles.includes(m.style) ? 100 : 0) + followersOf(m.id).length + (popupsForMaker(m.id).length ? 5 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.m);
}
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const matches = (q, ...fields) => { const n = norm(q).trim(); return !n || fields.some((f) => norm(f).includes(n)); };
const typeLabel = (t) => (ITEM_TYPES.find(([v]) => v === t) || [t, t])[1];

// ---------- Back-in-stock alerts (free for every shopper) ----------
function afterStockChange(makerId, it, beforeTotal) {
  if (beforeTotal > 0 || totalStock(it) <= 0) return;
  const watchers = data.stockWatch[it.id] || [];
  if (watchers.length) notify(watchers, `${it.name} from ${maker(makerId).name} is back in stock.`, "piece", { maker: makerId, item: it.id });
  delete data.stockWatch[it.id];
}

// ---------- Calendar file for a pop-up ----------
function downloadICS(p, onlyDay) {
  const dt = (d, t) => d.replace(/-/g, "") + "T" + t.replace(":", "") + "00";
  const v = venue(p.venue);
  const start = onlyDay || p.startDate;
  const count = onlyDay ? 1 : daysBetween(p.startDate, p.endDate) + 1;
  const escI = (s) => String(s).replace(/[\\,;]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//StyleSync//Prototype//EN", "BEGIN:VEVENT",
    `UID:${p.id}-${start}@stylesync`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART:${dt(start, p.start)}`, `DTEND:${dt(start, p.end)}`, count > 1 ? `RRULE:FREQ=DAILY;COUNT=${count}` : null,
    `SUMMARY:${escI(p.title)}`, `LOCATION:${escI(v.name + ", " + venueAddress(v))}`, `DESCRIPTION:${escI("Found on StyleSync. " + (p.desc || ""))}`,
    "END:VEVENT", "END:VCALENDAR"].filter(Boolean);
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = p.title.replace(/[^\w]+/g, "-") + ".ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------- Contact link ----------
function cleanContact(raw) {
  const s = String(raw || "").trim();
  if (!s) return { value: "" };
  if (/^@[\w.]{2,30}$/.test(s)) return { value: "https://www.instagram.com/" + s.slice(1) };
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : "https://" + s);
    if (!/(^|\.)(facebook\.com|fb\.com|m\.me|messenger\.com|instagram\.com|tiktok\.com)$/i.test(u.hostname)) return { error: "Use a Facebook, Messenger, Instagram or TikTok link (or an @Instagram handle)." };
    return { value: u.href };
  } catch (e) { return { error: "That link doesn't look right. Try copying it from your browser." }; }
}
const contactLabel = (url) => (/instagram/.test(url) ? "Message on Instagram" : /tiktok/.test(url) ? "Open TikTok" : "Message on Facebook");

const REQ_LABEL = { new: "Waiting for quote", quoted: "Quote received", accepted: "Accepted", declined: "Declined by maker", rejected: "Quote declined", cancelled: "Cancelled", done: "Completed" };
function garment(type, color) {
  const c = color, s = "rgba(255,255,255,0.55)";
  const shapes = {
    tee: `<path d="M30 18 L42 12 Q50 18 58 12 L70 18 L80 34 L68 40 L66 36 L66 88 L34 88 L34 36 L32 40 L20 34 Z" fill="${c}"/><path d="M42 12 Q50 22 58 12" stroke="${s}" stroke-width="2.5" fill="none"/>`,
    shirt: `<path d="M30 18 L44 12 L50 20 L56 12 L70 18 L80 36 L68 40 L66 36 L66 88 L34 88 L34 36 L32 40 L20 36 Z" fill="${c}"/><path d="M50 20 L50 88" stroke="${s}" stroke-width="2"/><circle cx="54" cy="34" r="1.8" fill="${s}"/><circle cx="54" cy="48" r="1.8" fill="${s}"/><circle cx="54" cy="62" r="1.8" fill="${s}"/>`,
    hoodie: `<path d="M28 22 L40 14 Q50 4 60 14 L72 22 L82 46 L70 50 L68 44 L68 88 L32 88 L32 44 L30 50 L18 46 Z" fill="${c}"/><path d="M40 14 Q50 30 60 14" stroke="${s}" stroke-width="2.5" fill="none"/><rect x="38" y="62" width="24" height="12" rx="3" fill="none" stroke="${s}" stroke-width="2"/>`,
    jacket: `<path d="M28 18 L42 12 L50 26 L58 12 L72 18 L82 40 L70 44 L68 40 L68 88 L32 88 L32 40 L30 44 L18 40 Z" fill="${c}"/><path d="M50 26 L50 88" stroke="${s}" stroke-width="2.5"/><path d="M42 12 L46 34 M58 12 L54 34" stroke="${s}" stroke-width="2"/>`,
    top: `<path d="M38 14 L44 14 L46 28 Q50 32 54 28 L56 14 L62 14 L64 30 Q74 40 70 60 L70 82 L30 82 L30 60 Q26 40 36 30 Z" fill="${c}"/><path d="M32 58 L68 58 M32 68 L68 68" stroke="${s}" stroke-width="2" stroke-dasharray="3 3"/>`,
    skirt: `<path d="M36 20 L64 20 L66 30 L80 84 L20 84 L34 30 Z" fill="${c}"/><path d="M36 30 L64 30" stroke="${s}" stroke-width="2.5"/><path d="M44 30 L38 84 M56 30 L62 84" stroke="${s}" stroke-width="1.5"/>`,
    bag: `<path d="M38 34 Q38 14 50 14 Q62 14 62 34" stroke="${c}" stroke-width="5" fill="none"/><rect x="24" y="34" width="52" height="50" rx="6" fill="${c}"/><path d="M24 50 L76 50" stroke="${s}" stroke-width="2" stroke-dasharray="4 3"/>`,
    hat: `<path d="M30 56 Q32 26 50 26 Q68 26 70 56 Z" fill="${c}"/><path d="M16 60 Q50 48 84 60 Q86 68 50 68 Q14 68 16 60 Z" fill="${c}"/><path d="M31 50 Q50 44 69 50" stroke="${s}" stroke-width="2" fill="none"/>`
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${shapes[type] || shapes.tee}</svg>`;
}
function artBg(color) {
  return `background: linear-gradient(145deg, ${color}1f, ${color}38)`;
}
function avatar(m, cls = "") {
  return m.photo
    ? `<div class="avatar has-photo ${cls}"><img src="${m.photo}" alt="" /></div>`
    : `<div class="avatar ${cls}" style="background:${m.color}">${esc(initials(m.name))}</div>`;
}


// ---------- Stylized map ----------
const BOUNDS = { minLat: 6.897, maxLat: 6.959, minLng: 122.05, maxLng: 122.1 };
const MW = 400, MH = 340;
function proj(lat, lng) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * MW;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * MH;
  return [x, y];
}
function unproj(x, y) {
  return { lat: BOUNDS.maxLat - (y / MH) * (BOUNDS.maxLat - BOUNDS.minLat), lng: BOUNDS.minLng + (x / MW) * (BOUNDS.maxLng - BOUNDS.minLng) };
}
function mapBase() {
  const water = [
    [6.9062, 122.05], [6.9045, 122.058], [6.903, 122.066], [6.9005, 122.072], [6.9003, 122.078],
    [6.9025, 122.085], [6.907, 122.092], [6.912, 122.1]
  ].map(([la, ln]) => proj(la, ln));
  const waterPath = `M0 ${MH} L${water.map((p) => p.join(" ")).join(" L")} L${MW} ${MH} Z`;
  const roads = [
    [[6.904, 122.073], [6.912, 122.068], [6.922, 122.064], [6.936, 122.066], [6.955, 122.069]],
    [[6.905, 122.077], [6.913, 122.079], [6.9215, 122.0797], [6.93, 122.083], [6.94, 122.089]],
    [[6.906, 122.055], [6.9125, 122.063], [6.913, 122.075], [6.915, 122.088], [6.92, 122.099]],
    [[6.903, 122.066], [6.906, 122.077], [6.909, 122.09]]
  ].map((r) => "M" + r.map(([la, ln]) => proj(la, ln).join(" ")).join(" L"));
  const labels = [
    ["BALIWASAN", 6.909, 122.054], ["PUEBLO", 6.911, 122.0805], ["CANELAR", 6.926, 122.074],
    ["TETUAN", 6.922, 122.091], ["STA. MARIA", 6.94, 122.078], ["PASONANCA", 6.949, 122.058], ["BASILAN STRAIT", 6.8985, 122.088]
  ];
  return `<rect width="${MW}" height="${MH}" fill="#efe7d8"/>
    <g fill="#e6dccb">${[[40, 40, 70, 40], [150, 20, 90, 50], [270, 60, 80, 45], [60, 130, 60, 40], [300, 150, 70, 40], [170, 110, 60, 50]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join("")}</g>
    <path d="${waterPath}" fill="#cfdde6"/>
    <path d="M${water.map((p) => p.join(" ")).join(" L")}" stroke="#b9cbd6" stroke-width="2" fill="none"/>
    ${roads.map((d) => `<path d="${d}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
    ${labels.map(([t, la, ln]) => { const [x, y] = proj(la, ln); return `<text x="${x}" y="${y}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.includes("STRAIT") ? "#7f9bb0" : "#b3a68f"}">${t}</text>`; }).join("")}`;
}
function youMarker() {
  const [ux, uy] = proj(USER_LOC.lat, USER_LOC.lng);
  return `<g transform="translate(${ux} ${uy})"><circle r="14" fill="rgba(27,40,56,0.15)"/><circle r="6" fill="#1b2838" stroke="#fff" stroke-width="2.5"/></g>
    <text x="${ux - 58}" y="${uy + 20}" font-size="8.5" font-weight="700" fill="#1b2838">YOU · WMSU</text>`;
}
const pinPath = (fill) => `<path d="M0 4 C-9 -6 -10 -12 -10 -15 A10 10 0 1 1 10 -15 C10 -12 9 -6 0 4 Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;

function mapSVG(popups) {
  const ranked = popups.map((p) => p.id);
  const byVenue = {};
  popups.forEach((p) => { (byVenue[p.venue] = byVenue[p.venue] || []).push(p); });
  let pins = "";
  Object.entries(byVenue).forEach(([vid, list]) => {
    const v = venue(vid);
    if (!v) return;
    const [x, y] = proj(v.lat, v.lng);
    const first = list[0];
    const n = ranked.indexOf(first.id) + 1;
    const active = list.some((p) => p.id === ui.activePin);
    const live = list.some(isLiveNow);
    pins += `<g class="pin ${active ? "active" : ""}" data-action="pin" data-id="${first.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" role="button" aria-label="${esc(first.title)}">
      <circle class="halo" r="16"/>${pinPath(live ? "#1f7a4d" : "#b81d24")}
      <text y="-11.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${list.length > 1 ? n + "+" : n}</text>
    </g>`;
  });
  return `<svg viewBox="0 0 ${MW} ${MH}" role="img" aria-label="Map of pop-ups near ${esc(USER_LOC.name)}">${mapBase()}${youMarker()}${pins}</svg>`;
}

// Map used when a creator adds a new public place: tap to drop the pin
function pickMapSVG(lat, lng) {
  const known = data.venues.filter((v) => v.status === "approved").map((v) => {
    const [x, y] = proj(v.lat, v.lng);
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="0.45"><circle r="5" fill="#1b2838"/></g>`;
  }).join("");
  let pin = "";
  if (lat != null && lng != null && lat !== "" && lng !== "") {
    const [x, y] = proj(Number(lat), Number(lng));
    pin = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${pinPath("#ee6326")}</g>`;
  }
  return `<svg viewBox="0 0 ${MW} ${MH}" class="pick-map" data-action="pick-map" role="img" aria-label="Tap the map to place the pin">${mapBase()}${known}${pin}</svg>`;
}
function personColor(acc) {
  if (acc.color) return acc.color;
  const m = acc.makerId && maker(acc.makerId);
  return m ? m.color : COLORS[acc.name.length % COLORS.length];
}
function personPhoto(acc) {
  if (acc.photo) return acc.photo;
  const m = acc.makerId && maker(acc.makerId);
  return m && m.photo ? m.photo : null;
}
function personAvatar(acc, cls = "") {
  const ph = personPhoto(acc);
  return ph
    ? `<div class="avatar round has-photo ${cls}"><img src="${ph}" alt="" /></div>`
    : `<div class="avatar round ${cls}" style="background:${personColor(acc)}">${esc(initials(acc.first ? acc.first + " " + acc.last : acc.name))}</div>`;
}
function avatarStack(accs) {
  return `<span class="avatar-stack">${accs.slice(0, 4).map((a) => personPhoto(a)
    ? `<span><img src="${personPhoto(a)}" alt="" /></span>`
    : `<span style="background:${personColor(a)}">${esc(initials(a.first ? a.first + " " + a.last : a.name))}</span>`).join("")}</span>`;
}


// ---------- Views ----------
function topbar(title, opts = {}) {
  const left = opts.back
    ? `<button class="icon-btn" data-action="back" aria-label="Back">←</button>`
    : `<a href="../" class="logo-link" title="Go to the StyleSync website" aria-label="Go to the StyleSync website"><img src="Assets/STYLESYNCLOGO.png" alt="" class="mini-logo" /></a>`;
  const u = me();
  const n = unreadCount();
  const right = u
    ? `<div class="top-actions"><button class="bell" data-action="open-messages" aria-label="Messages${msgUnread() ? `, ${msgUnread()} unread` : ""}">💬${msgUnread() ? `<span class="dot">${msgUnread() > 9 ? "9+" : msgUnread()}</span>` : ""}</button>
       <button class="bell" data-action="go" data-view="notifications" aria-label="Notifications${n ? `, ${n} unread` : ""}">🔔${n ? `<span class="dot">${n > 9 ? "9+" : n}</span>` : ""}</button>
       <button class="me-btn" data-action="tab" data-view="profile" aria-label="My profile">${personAvatar(u, "xs")}</button></div>`
    : `<span class="demo-pill">Demo</span>`;
  return `<header class="topbar">${left}<h2>${title}${opts.sub ? `<span class="sub">${opts.sub}</span>` : ""}</h2>${right}</header>`;
}

function tabbar() {
  const r = role();
  const u = me();
  const myRes = u ? data.reservations.filter((x) => x.shopperId === u.id && x.status === "reserved").length : 0;
  const mid = myMakerId();
  const creatorPending = mid ? data.reservations.filter((x) => x.makerId === mid && x.status === "reserved").length : 0;
  const tabs = r === "creator"
    ? [["creator-home", "▦", "Dashboard", creatorPending], ["creator-popups", "📍", "Pop-ups", 0], ["creator-pieces", "👕", "Pieces", 0], ["creator-pro", "★", "Pro", 0], ["profile", "☺", "Profile", 0]]
    : r === "shopper"
      ? [["explore", "◎", "Explore", 0], ["search", "🔍", "Search", 0], ["following", "♥", "Following", 0], ["reservations", "▤", "Reserved", myRes + data.requests.filter((q) => q.shopperId === u.id && q.status === "quoted").length], ["profile", "☺", "Profile", 0]]
      : [["explore", "◎", "Explore", 0], ["search", "🔍", "Search", 0], ["login", "→", "Log in", 0], ["signup", "＋", "Sign up", 0]];
  const map = {
    popup: r === "creator" ? "creator-popups" : "explore", maker: r === "creator" ? "creator-pieces" : "explore",
    followers: r === "creator" ? "profile" : "explore", user: r === "creator" ? "creator-home" : "explore",
    "edit-profile": "profile", "change-password": "profile", "delete-account": "profile", reserved: "reservations",
    "popup-form": "creator-popups", "venue-form": "creator-popups", "creator-join": "creator-popups", "popup-cancel": "creator-popups",
    "piece-form": "creator-pieces", "picklist": "creator-pro",
    piece: r === "creator" ? "creator-pieces" : "explore", stores: "profile", "store-form": "profile",
    "request-form": "explore", requests: "creator-pro", request: r === "creator" ? "creator-pro" : "reservations", "post-form": "creator-pro"
  };
  const current = map[ui.view] || ui.view;
  return `<nav class="tabbar ${tabs.length > 4 ? "five" : ""}" aria-label="App sections">${tabs.map(([v, i, l, c]) =>
    `<button class="tab ${current === v ? "active" : ""}" data-action="tab" data-view="${v}">
      <span class="ti" aria-hidden="true">${i}</span>${l}${c ? `<span class="count">${c}</span>` : ""}</button>`).join("")}</nav>`;
}

// ----- Broken-down date and time fields -----
// Dates are entered as Month / Day / Year and times as Hour / Minute / AM-PM,
// the same way names are split into first / middle / last.
function dateParts(prefix, iso, opts = {}) {
  const f = ui.form;
  const [y0, m0, d0] = iso ? iso.split("-").map(Number) : [null, null, null];
  const y = f[prefix + "_y"] != null ? Number(f[prefix + "_y"]) : y0;
  const m = f[prefix + "_m"] != null ? Number(f[prefix + "_m"]) : m0;
  const d = f[prefix + "_d"] != null ? Number(f[prefix + "_d"]) : d0;
  const years = [];
  if (opts.descending) for (let k = opts.maxYear; k >= opts.minYear; k--) years.push(k);
  else for (let k = opts.minYear; k <= opts.maxYear; k++) years.push(k);
  const maxDay = y && m ? daysInMonth(y, m) : 31;
  const days = [];
  for (let k = 1; k <= maxDay; k++) days.push(k);
  return `<div class="date-parts" role="group" aria-label="${esc(opts.label || "Date")}">
    <div class="field dp-m"><label for="${prefix}_m">Month</label><select id="${prefix}_m" name="${prefix}_m" data-action="date-part">
      <option value="">Month</option>${MONTHS.map((nm, i) => `<option value="${i + 1}" ${m === i + 1 ? "selected" : ""}>${nm}</option>`).join("")}</select></div>
    <div class="field dp-d"><label for="${prefix}_d">Day</label><select id="${prefix}_d" name="${prefix}_d">
      <option value="">Day</option>${days.map((k) => `<option value="${k}" ${d === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
    <div class="field dp-y"><label for="${prefix}_y">Year</label><select id="${prefix}_y" name="${prefix}_y" data-action="date-part">
      <option value="">Year</option>${years.map((k) => `<option value="${k}" ${y === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
  </div>`;
}
// Returns { iso } or { error, field }
function readDate(f, prefix, label) {
  const m = Number(f.get(prefix + "_m")), d = Number(f.get(prefix + "_d")), y = Number(f.get(prefix + "_y"));
  if (!m) return { error: `Please choose the month for the ${label}.`, field: prefix + "_m" };
  if (!d) return { error: `Please choose the day for the ${label}.`, field: prefix + "_d" };
  if (!y) return { error: `Please choose the year for the ${label}.`, field: prefix + "_y" };
  if (d > daysInMonth(y, m)) return { error: `${MONTHS[m - 1]} ${y} only has ${daysInMonth(y, m)} days.`, field: prefix + "_d" };
  return { iso: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}` };
}
// One dropdown per time, every 30 minutes (keeps an older 15-minute value if a pop-up already has one)
function timeParts(prefix, hhmm, label) {
  const f = ui.form;
  const cur = f[prefix + "_t"] != null ? f[prefix + "_t"] : hhmm || "";
  const opts = [];
  for (let k = 0; k < 48; k++) opts.push(`${String(Math.floor(k / 2)).padStart(2, "0")}:${k % 2 ? "30" : "00"}`);
  if (cur && !opts.includes(cur)) { opts.push(cur); opts.sort(); }
  return `<div class="field time-one"><label class="sr-only" for="${prefix}_t">${esc(label)}</label>
    <select id="${prefix}_t" name="${prefix}_t" aria-label="${esc(label)}">${opts.map((t) => `<option value="${t}" ${t === cur ? "selected" : ""}>${fmtTime(t)}</option>`).join("")}</select></div>`;
}
function readTime(f, prefix) {
  return String(f.get(prefix + "_t") || "00:00");
}

// ----- Notifications -----
function viewNotifications() {
  const u = me();
  if (!u) return viewLogin();
  const list = data.notifs.filter((n) => n.to === u.id);
  const html = `${topbar("Notifications", { back: true })}
  <main class="screen">
    ${list.length ? list.map((n) => `<button class="notif ${n.read ? "" : "unread"}" ${n.view ? `data-action="open-notif" data-id="${n.id}"` : "disabled"}>
      <span class="nt">${esc(n.text)}</span><small>${timeAgo(n.at)}</small></button>`).join("")
      : `<div class="empty"><span class="ei">🔔</span>No notifications yet.</div>`}
  </main>`;
  // Opening the inbox marks everything as read
  if (list.some((n) => !n.read)) { list.forEach((n) => { n.read = true; }); persist(); }
  return html;
}
function viewWelcome() {
  return `<div class="welcome">
    <div class="welcome-hero">
      <img src="Assets/STYLESYNCLOGO.png" alt="StyleSync logo" />
      <h1>Good style lives closer than you think.</h1>
      <p>Find Zamboanga's local clothing makers and their pop-ups near you, ranked by distance, not ad spend.</p>
    </div>
    <div class="welcome-body">
      <button class="btn btn-primary btn-block" data-action="go" data-view="signup">Create an account</button>
      <button class="btn btn-outline btn-block" data-action="go" data-view="login">Log in</button>
      <button class="link-btn center" data-action="tab" data-view="explore">Browse pop-ups as a guest</button>
      <p class="fine">Prototype with sample data. Free for shoppers.</p>
      <a class="site-link" href="../">ⓘ About StyleSync: visit our website</a>
    </div>
  </div>`;
}

// ----- Auth -----
function nameFields(f, u) {
  const v = (k) => esc(f[k] != null ? f[k] : (u && u[k]) || "");
  return `<div class="form-group"><span class="group-title">Your name</span>
    <div class="field"><label for="fFirst">First name</label><input id="fFirst" name="first" autocomplete="given-name" maxlength="30" value="${v("first")}" required /></div>
    <div class="field"><label for="fMiddle">Middle name <span class="opt">(optional)</span></label><input id="fMiddle" name="middle" autocomplete="additional-name" maxlength="30" value="${v("middle")}" /></div>
    <div class="field"><label for="fLast">Last name</label><input id="fLast" name="last" autocomplete="family-name" maxlength="30" value="${v("last")}" required /></div>
    <small class="hint">Shown as <strong id="namePreview">${esc(fullName({ first: f.first != null ? f.first : (u && u.first) || "First", middle: f.middle != null ? f.middle : (u && u.middle) || "", last: f.last != null ? f.last : (u && u.last) || "Last" }))}</strong> on StyleSync.</small>
  </div>`;
}
function dobField(f, u, r) {
  const y = new Date().getFullYear();
  return `<div class="form-group"><span class="group-title">Date of birth</span>
    ${dateParts("dob", u && u.dob, { minYear: y - 100, maxYear: y - MIN_AGE[r], descending: true, label: "Date of birth" })}
    <small class="hint">🔒 Private: only you can see it. ${r === "creator" ? "Creators must be 18 or older." : "You must be 13 or older to join."}</small>
  </div>`;
}
function pwMeter(id) {
  return `<div class="pw-meter" aria-hidden="true"><span id="${id}Bar"></span></div><small class="hint" id="${id}Hint">At least 8 characters, with a letter and a number.</small>`;
}
function photoPicker(current, label) {
  const ph = ui.form.photo != null ? ui.form.photo : current;
  return `<div class="photo-row">
    ${ph ? `<div class="avatar xl round has-photo"><img src="${ph}" alt="" /></div>` : `<div class="avatar xl round photo-empty">📷</div>`}
    <div class="photo-actions"><span class="group-title">${label}</span>
      <label class="btn btn-outline btn-sm">Upload photo<input type="file" accept="image/png, image/jpeg, image/webp" data-action="photo" hidden /></label>
      ${ph ? `<button type="button" class="link-btn sm" data-action="remove-photo">Remove photo</button>` : `<small class="hint">JPG or PNG, up to 5 MB</small>`}
    </div>
  </div>`;
}

function errorBox() {
  return ui.error ? `<div class="form-error" role="alert">${esc(ui.error)}</div>` : "";
}
function viewLogin() {
  const f = ui.form;
  return `${topbar("Log in", { back: true })}
  <main class="screen">
    <div class="auth-head"><h1>Welcome back</h1><p>${esc(ui.params.reason || "Log in to follow makers, reserve pieces and manage your shop.")}</p></div>
    ${errorBox()}
    ${googleBlock()}
    <form id="loginForm" novalidate>
      <div class="field"><label for="liEmail">Email</label><input id="liEmail" name="email" type="email" autocomplete="email" value="${esc(f.email || "")}" required /></div>
      <div class="field"><label for="liPw">Password</label>
        <div class="pw-wrap"><input id="liPw" name="password" type="password" autocomplete="current-password" value="${esc(f.password || "")}" required />
        <button type="button" class="pw-toggle" data-action="toggle-pw" data-for="liPw">Show</button></div></div>
      <button class="btn btn-primary btn-block" type="submit">Log in</button>
    </form>
    <p class="switch-auth">New to StyleSync? <button class="link-btn" data-action="go-replace" data-view="signup">Create an account</button></p>
    <div class="demo-box">
      <strong>Demo accounts</strong>
      <span>Tap one to log in. Password for every sample account: <code>${DEMO_PW}</code></span>
      ${DEMO_LOGINS.map((d) => `<button class="demo-login" data-action="demo-login" data-email="${d.email}">
        <span class="badge ${d.label === "Creator" ? "badge-pro" : "badge-soft"}">${d.label}</span><span><strong>${esc(d.who)}</strong><small>${d.email}</small></span><span class="chev">›</span></button>`).join("")}
    </div>
  </main>`;
}

function viewSignup() {
  const r = ui.params.role;
  if (!r) {
    return `${topbar("Create an account", { back: true })}
    <main class="screen">
      <div class="auth-head"><h1>How will you use StyleSync?</h1><p>You can't change this later, so pick the one that fits you.</p></div>
      <div class="role-list">
        <button class="role-card" data-action="signup-role" data-role="shopper">
          <span class="ri" aria-hidden="true">🛍️</span>
          <span><strong>I'm a shopper</strong><span>Find this week's pop-ups, follow makers and reserve local pieces. Always free. Ages 13 and up.</span></span>
        </button>
        <button class="role-card" data-action="signup-role" data-role="creator">
          <span class="ri" aria-hidden="true">🧵</span>
          <span><strong>I'm a creator</strong><span>I make my own clothes. Put my pop-ups on the map and manage reservations. Ages 18 and up.</span></span>
        </button>
      </div>
      <p class="switch-auth">Already have an account? <button class="link-btn" data-action="go-replace" data-view="login">Log in</button></p>
    </main>`;
  }
  const f = ui.form;
  const styles = f.styles || [];
  const creator = r === "creator";
  return `${topbar(creator ? "Creator sign-up" : "Shopper sign-up", { back: true })}
  <main class="screen">
    <div class="auth-head"><h1>${creator ? "Set up your shop" : "Create your account"}</h1>
      <p>${creator ? "Basic is free: a verified profile, pop-up listings and reservations." : "Free forever. Follow makers and reserve pieces for pickup."}</p></div>
    ${errorBox()}
    ${creator ? "" : googleBlock()}
    <form id="signupForm" novalidate>
      ${nameFields(f)}
      ${dobField(f, null, r)}
      ${creator ? `<div class="form-group"><span class="group-title">Your shop</span>
        <div class="field"><label for="suShop">Shop or brand name</label><input id="suShop" name="shop" maxlength="30" placeholder="e.g. Hilo Handmade" value="${esc(f.shop || "")}" required /></div>
        <div class="field"><label for="suStyle">Main style</label><select id="suStyle" name="style">
          ${STYLES.slice(1).map((s) => `<option ${f.style === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
        <div class="field"><label for="suBio">About your work <span class="opt">(optional)</span></label><textarea id="suBio" name="bio" rows="2" maxlength="140" placeholder="What do you make, and how?">${esc(f.bio || "")}</textarea></div>
      </div>` : ""}
      <div class="form-group"><span class="group-title">${creator ? "Where you sell" : "About you"}</span>
        <div class="field"><label for="suArea">Area in Zamboanga City</label><select id="suArea" name="area">
          ${AREAS.map((a) => `<option ${f.area === a ? "selected" : ""}>${esc(a)}</option>`).join("")}</select></div>
        ${creator ? "" : `<div class="field"><span class="lbl">Styles you like <span class="opt">(optional)</span></span><div class="chips wrap">
          ${STYLES.slice(1).map((s) => `<button type="button" class="chip ${styles.includes(s) ? "on" : ""}" data-action="pick-style" data-style="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`}
      </div>
      <div class="form-group"><span class="group-title">Login details</span>
        <div class="field"><label for="suEmail">Email</label><input id="suEmail" name="email" type="email" autocomplete="email" value="${esc(f.email || "")}" required /></div>
        <div class="field"><label for="suPw">Password</label>
          <div class="pw-wrap"><input id="suPw" name="password" type="password" autocomplete="new-password" minlength="8" value="${esc(f.password || "")}" required />
          <button type="button" class="pw-toggle" data-action="toggle-pw" data-for="suPw">Show</button></div>
          ${pwMeter("suPw")}</div>
        <div class="field"><label for="suPw2">Confirm password</label><input id="suPw2" name="password2" type="password" autocomplete="new-password" value="${esc(f.password2 || "")}" required /></div>
      </div>
      ${creator ? `<label class="check-row"><input type="checkbox" name="maker" ${f.maker ? "checked" : ""}/> <span>I make or upcycle the pieces I sell myself. I don't resell mass-produced items.</span></label>` : ""}
      <label class="check-row"><input type="checkbox" name="terms" ${f.terms ? "checked" : ""}/> <span>I agree that this demo saves my account only in this browser, and that StyleSync handles my data under the Data Privacy Act of 2012.</span></label>
      <button class="btn btn-primary btn-block" type="submit">${creator ? "Create my shop" : "Create my account"}</button>
    </form>
    ${creator ? `<p class="note-sm">New creators are verified by the StyleSync team before their pop-ups appear on the shopper map.</p>` : ""}
  </main>`;
}

// ----- Profiles -----
function profileStats(pairs) {
  return `<div class="stats">${pairs.map(([n, l, action]) => action
    ? `<button class="stat stat-btn" ${action}><strong>${n}</strong><span>${l}</span></button>`
    : `<div class="stat"><strong>${n}</strong><span>${l}</span></div>`).join("")}</div>`;
}
function followedMakersList(acc) {
  const ids = Object.keys(followsOf(acc)).filter((id) => maker(id));
  return ids.length
    ? ids.map((id) => { const m = maker(id); return `<button class="maker-row" data-action="open-maker" data-id="${m.id}">${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong><span>${esc(m.style)} · following since ${fmtMonth(followsOf(acc)[id])}</span></div><span class="chev">›</span></button>`; }).join("")
    : `<p class="empty">Not following any makers yet.</p>`;
}

function accountSection(u) {
  const age = u.dob ? ageOn(u.dob) : null;
  return `<div class="section-title" style="margin-top:1rem"><h3>Account</h3><span>Only you can see this</span></div>
      <div class="info-grid">
        <div class="info-row"><span class="ii">👤</span><div><strong>${esc([u.first, u.middle, u.last].filter(Boolean).join(" "))}</strong><small>Full name · shown as ${esc(u.name)}</small></div></div>
        <div class="info-row"><span class="ii">🎂</span><div>${u.dob ? `<strong>${fmtLongDate(u.dob)}</strong><small>${age} years old · private</small>` : `<strong>No birthday yet</strong><small><button class="link-btn sm" data-action="go" data-view="edit-profile">Add your birthday</button></small>`}</div></div>
        <div class="info-row"><span class="ii">✉️</span><div><strong>${esc(u.email)}</strong><small>${u.pw ? "Login email" : `<span class="g-mark sm" aria-hidden="true">G</span> Google account`} · joined ${fmtMonth(u.joined)}</small></div></div>
      </div>
      <div class="account-actions">
        ${u.pw ? `<button class="btn btn-outline" data-action="go" data-view="change-password">🔑 Change password</button>` : `<span class="g-linked"><span class="g-mark sm" aria-hidden="true">G</span> Google sign-in</span>`}
        <button class="btn btn-outline logout-btn" data-action="logout">Log out</button>
      </div>
      <button class="link-btn danger" data-action="go" data-view="delete-account">Delete my account</button>`;
}

function viewProfile() {
  const u = me();
  if (!u) return viewLogin();
  if (u.role === "creator") return viewCreatorProfile(u);
  const mine = data.reservations.filter((r) => r.shopperId === u.id);
  return `${topbar("My profile")}
  <main class="screen no-pad">
    <div class="profile-band">
      ${personAvatar(u, "xl")}
      <div><span class="badge">Shopper</span><h1>${esc(u.name)}</h1><p>📍 ${esc(u.area)}, Zamboanga City · Joined ${fmtMonth(u.joined)}</p></div>
    </div>
    <div class="pad">
      <p class="bio">${u.bio ? esc(u.bio) : `<span class="muted">No bio yet. Tell makers what you like.</span>`}</p>
      ${u.styles && u.styles.length ? `<div class="chips wrap tags">${u.styles.map((s) => `<span class="chip on">${esc(s)}</span>`).join("")}</div>` : ""}
      ${profileStats([[Object.keys(followsOf(u)).length, "Following", `data-action="tab" data-view="following"`], [mine.filter((r) => r.status === "reserved").length, "Reserved", `data-action="tab" data-view="reservations"`], [mine.filter((r) => r.status === "picked").length, "Picked up", `data-action="tab" data-view="reservations"`]])}
      <button class="btn btn-outline btn-block" data-action="go" data-view="edit-profile">✎ Edit profile</button>
      <div class="section-title" style="margin-top:1.2rem"><h3>Makers you follow</h3><span>They can see your public profile</span></div>
      ${followedMakersList(u)}
      <div class="visibility-note">🔒 Makers you follow see your name, photo, area, bio and styles. Never your email or birthday.</div>
      ${accountSection(u)}
    </div>
  </main>`;
}

function viewCreatorProfile(u) {
  const m = maker(u.makerId);
  const fs = followersOf(m.id);
  return `${topbar("My profile")}
  <main class="screen no-pad">
    <div class="profile-band">
      ${avatar(m, "xl")}
      <div><span class="badge">${m.verified ? "✓ Verified creator" : "⏳ Verification pending"}</span>${isPro(m) ? ` <span class="badge badge-pro">PRO</span>` : ""}
        <h1>${esc(m.name)}</h1><p>Run by ${esc(u.name)} · ${esc(m.style)} · ${esc(m.area)}</p></div>
    </div>
    <div class="pad">
      <p class="bio">${m.bio ? esc(m.bio) : `<span class="muted">No shop description yet.</span>`}</p>
      ${profileStats([[fs.length, "Followers", `data-action="open-followers" data-id="${m.id}"`], [itemsOf(m.id).length, "Pieces", `data-action="tab" data-view="creator-pieces"`], [popupsForMaker(m.id, true).filter(isUpcoming).length, "Upcoming pop-ups", `data-action="tab" data-view="creator-popups"`]])}
      <button class="btn btn-outline btn-block" data-action="go" data-view="edit-profile">✎ Edit shop profile</button>
      ${m.verified ? `<button class="btn btn-outline btn-block" style="margin-top:0.5rem" data-action="preview-shop" data-id="${m.id}">👁 See my shop as shoppers do</button>` : ""}
      <button class="tool-row" style="margin-top:0.8rem" data-action="go" data-view="stores"><span class="ii">🏬</span><span><strong>Store locations</strong><small>${storesOf(m, true).length ? storesOf(m, true).map((x) => esc(x.name)).join(" · ") : "Add your physical store so shoppers get directions"}</small></span><span class="chev">›</span></button>
      <div class="info-row" style="margin-top:0.4rem"><span class="ii">💬</span><div><strong>${m.contact ? esc(contactLabel(m.contact)) : "No contact link yet"}</strong><small>${m.contact ? esc(m.contact) : "Add your Facebook, Messenger or Instagram link in Edit shop profile"}</small></div></div>
      <div class="section-title" style="margin-top:1.2rem"><h3>Followers</h3><button class="link-btn sm" data-action="open-followers" data-id="${m.id}">See all</button></div>
      ${fs.length ? fs.slice(0, 3).map(followerRow(m.id)).join("") : `<p class="empty">No followers yet. Share your shop at your next pop-up.</p>`}
      ${accountSection(u)}
    </div>
  </main>`;
}

function viewEditProfile() {
  const u = me();
  if (!u) return viewLogin();
  const creator = u.role === "creator";
  const m = creator ? maker(u.makerId) : null;
  const f = ui.form;
  const styles = f.styles || u.styles || [];
  const val = (k, fallback) => esc(f[k] != null ? f[k] : fallback || "");
  return `${topbar(creator ? "Edit shop profile" : "Edit profile", { back: true })}
  <main class="screen">
    ${errorBox()}
    <form id="editForm" novalidate>
      ${photoPicker(creator ? m.photo : u.photo, creator ? "Shop logo or photo" : "Profile photo")}
      ${nameFields(f, u)}
      ${dobField(f, u, u.role)}
      ${creator ? `<div class="form-group"><span class="group-title">Your shop</span>
        <div class="field"><label for="edShop">Shop or brand name</label><input id="edShop" name="shop" maxlength="30" value="${val("shop", m.name)}" required /></div>
        <div class="field"><label for="edStyle">Main style</label><select id="edStyle" name="style">
          ${STYLES.slice(1).map((s) => `<option ${(f.style || m.style) === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
        <div class="field"><label for="edContact">Facebook, Messenger or Instagram link <span class="opt">(optional)</span></label><input id="edContact" name="contact" maxlength="120" placeholder="e.g. facebook.com/puntadacrochet or @puntada" value="${val("contact", m.contact)}" /></div>
      </div>` : ""}
      <div class="form-group"><span class="group-title">${creator ? "About your shop" : "About you"}</span>
        <div class="field"><label for="edArea">Area in Zamboanga City</label><select id="edArea" name="area">
          ${AREAS.map((a) => `<option ${(f.area || (creator ? m.area : u.area)) === a ? "selected" : ""}>${esc(a)}</option>`).join("")}</select></div>
        <div class="field"><label for="edBio">${creator ? "About your work" : "Bio"} <span class="opt">(optional)</span></label><textarea id="edBio" name="bio" rows="3" maxlength="140" data-count="bioCount">${val("bio", creator ? m.bio : u.bio)}</textarea>
          <small class="hint right"><span id="bioCount">${(f.bio != null ? f.bio : (creator ? m.bio : u.bio) || "").length}</span>/140</small></div>
        ${creator ? "" : `<div class="field"><span class="lbl">Styles you like</span><div class="chips wrap">
          ${STYLES.slice(1).map((s) => `<button type="button" class="chip ${styles.includes(s) ? "on" : ""}" data-action="pick-style" data-style="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`}
      </div>
      <button class="btn btn-primary btn-block" type="submit">Save changes</button>
    </form>
  </main>`;
}

function viewChangePassword() {
  if (!me()) return viewLogin();
  if (!me().pw) return `${topbar("Change password", { back: true })}<main class="screen"><div class="empty"><span class="ei">🔐</span>You sign in with Google, so there's no StyleSync password to change.</div></main>`;
  const f = ui.form;
  return `${topbar("Change password", { back: true })}
  <main class="screen">
    ${errorBox()}
    <form id="pwForm" novalidate>
      <div class="field"><label for="cpOld">Current password</label><input id="cpOld" name="current" type="password" autocomplete="current-password" value="${esc(f.current || "")}" required /></div>
      <div class="field"><label for="cpNew">New password</label>
        <div class="pw-wrap"><input id="cpNew" name="password" type="password" autocomplete="new-password" value="${esc(f.password || "")}" required />
        <button type="button" class="pw-toggle" data-action="toggle-pw" data-for="cpNew">Show</button></div>
        ${pwMeter("cpNew")}</div>
      <div class="field"><label for="cpNew2">Confirm new password</label><input id="cpNew2" name="password2" type="password" autocomplete="new-password" value="${esc(f.password2 || "")}" required /></div>
      <button class="btn btn-primary btn-block" type="submit">Update password</button>
    </form>
  </main>`;
}

function viewDeleteAccount() {
  const u = me();
  if (!u) return viewLogin();
  const creator = u.role === "creator";
  const f = ui.form;
  return `${topbar("Delete account", { back: true })}
  <main class="screen">
    <div class="danger-card">
      <strong>This can't be undone.</strong>
      <span>Deleting your account removes ${creator ? "your shop, pieces, pop-ups and the reservations shoppers made with you" : "your profile, follows and reservations"} from this browser.</span>
    </div>
    ${errorBox()}
    <form id="deleteForm" novalidate>
      ${u.pw ? `<div class="field"><label for="dlPw">Enter your password to confirm</label><input id="dlPw" name="password" type="password" autocomplete="current-password" value="${esc(f.password || "")}" required /></div>`
        : `<div class="field"><label for="dlWord">Type DELETE to confirm</label><input id="dlWord" name="confirmword" autocomplete="off" autocapitalize="characters" value="${esc(f.confirmword || "")}" required /></div>`}
      <label class="check-row"><input type="checkbox" name="sure" ${f.sure ? "checked" : ""}/> <span>I understand my account will be permanently deleted.</span></label>
      <button class="btn btn-danger btn-block" type="submit">Delete my account</button>
    </form>
  </main>`;
}

const followerRow = (makerId) => (a) => `<button class="maker-row" data-action="open-user" data-id="${a.id}">${personAvatar(a)}
  <div class="body"><strong>${esc(a.name)}</strong><span>${esc(a.area)} · following since ${fmtMonth(followsOf(a)[makerId])}</span></div>
  ${a.styles && a.styles[0] ? `<span class="badge badge-soft">${esc(a.styles[0])}</span>` : ""}<span class="chev">›</span></button>`;

function viewFollowers() {
  const m = maker(ui.params.id);
  if (!m) return viewExplore();
  const fs = followersOf(m.id);
  const own = m.id === myMakerId();
  const styleCount = {};
  fs.forEach((a) => (a.styles || []).forEach((s) => { styleCount[s] = (styleCount[s] || 0) + 1; }));
  const top = Object.entries(styleCount).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return `${topbar("Followers", { back: true, sub: esc(m.name) })}
  <main class="screen">
    <div class="followers-head">${avatar(m)}<div><strong>${fs.length} ${fs.length === 1 ? "follower" : "followers"}</strong><span>${own ? "Shoppers who get an alert when you post a pop-up" : `Shoppers following ${esc(m.name)}`}</span></div></div>
    ${own && top.length ? (isPro(m) ? `<div class="insight"><strong>What your followers like <span class="badge badge-pro">PRO</span></strong>${top.map(([s, n]) => `<span>${esc(s)} <b>${n}</b></span>`).join("")}</div>`
      : `<button class="pro-teaser" data-action="tab" data-view="creator-pro">★ <span><strong>See what your followers like</strong>Their favorite styles and areas, with Pro.</span><span class="chev">›</span></button>`) : ""}
    ${fs.length ? fs.map(followerRow(m.id)).join("") : `<div class="empty"><span class="ei">♥</span>No followers yet.</div>`}
  </main>`;
}

function viewUser() {
  const a = account(ui.params.id);
  if (!a || a.role !== "shopper") return viewExplore();
  const mid = myMakerId();
  const withMe = mid ? data.reservations.filter((r) => r.shopperId === a.id && r.makerId === mid) : [];
  const followsMe = mid && followsOf(a)[mid];
  const picked = data.reservations.filter((r) => r.shopperId === a.id && r.status === "picked").length;
  return `${topbar("Profile", { back: true })}
  <main class="screen no-pad">
    <div class="profile-band">
      ${personAvatar(a, "xl")}
      <div><span class="badge">Shopper</span><h1>${esc(a.name)}</h1><p>📍 ${esc(a.area)}, Zamboanga City · Joined ${fmtMonth(a.joined)}</p></div>
    </div>
    <div class="pad">
      ${followsMe ? `<div class="follows-you">♥ Follows ${esc(maker(mid).name)} since ${fmtDay(followsOf(a)[mid])}</div>` : ""}
      <p class="bio">${a.bio ? esc(a.bio) : `<span class="muted">No bio yet.</span>`}</p>
      ${a.styles && a.styles.length ? `<div class="chips wrap tags">${a.styles.map((s) => `<span class="chip on">${esc(s)}</span>`).join("")}</div>` : ""}
      ${profileStats([[Object.keys(followsOf(a)).length, "Following"], [picked, "Pieces picked up"], [mid ? withMe.length : fmtMonth(a.joined).split(" ")[1], mid ? "Reservations with you" : "Member since"]])}
      ${mid && withMe.length ? `<div class="section-title"><h3>Reservations with your shop</h3><span>${withMe.length}</span></div>${withMe.slice().reverse().map((r) => resCard(r, true, true)).join("")}` : ""}
      <div class="section-title" style="margin-top:0.6rem"><h3>Makers ${esc(a.name.split(" ")[0])} follows</h3><span>${Object.keys(followsOf(a)).length}</span></div>
      ${followedMakersList(a)}
      <p class="note-sm">Emails and reservation details with other shops are never shown on profiles.</p>
    </div>
  </main>`;
}


// ----- Shopper side -----
function dateTile(p) {
  const d = parseISO(nextOpenDay(p) || p.startDate);
  const multi = p.startDate !== p.endDate;
  return `<div class="date-tile ${multi ? "multi" : ""}"><span class="d">${DAY[d.getDay()]}</span><span class="n">${d.getDate()}</span>${multi ? `<span class="r">${daysBetween(p.startDate, p.endDate) + 1} days</span>` : ""}</div>`;
}
function popupBadges(p) {
  const b = [];
  if (p.status === "cancelled") b.push(`<span class="badge badge-wait">Cancelled</span>`);
  else if (isLiveNow(p)) b.push(`<span class="badge badge-live">● Open now</span>`);
  else if (isToday(p) && !isOver(p)) b.push(`<span class="badge badge-new">Today</span>`);
  return b.join("");
}
function popupCard(p, rank, opts = {}) {
  const v = venue(p.venue) || { name: "Unknown venue" };
  const reason = opts.owner ? hiddenReason(p) : null;
  return `<button class="popup-card ${p.status === "cancelled" || (opts.owner && isOver(p)) ? "dim" : ""}" data-action="open-popup" data-id="${p.id}">
    ${dateTile(p)}
    <div class="body">
      <h4>${esc(p.title)}</h4>
      <div class="meta">${fmtRange(p.startDate, p.endDate)} · ${fmtTime(p.start)}–${fmtTime(p.end)}</div>
      <div class="meta">${esc(v.name)}</div>
      <div class="row">
        ${popupBadges(p)}
        ${reason && reason !== "Cancelled" ? `<span class="badge badge-wait">${reason === "Ended" ? "Ended" : "Hidden: " + reason}</span>` : ""}
        ${opts.owner ? (p.createdBy === opts.owner ? `<span class="badge badge-soft">Your pop-up</span>` : `<span class="badge badge-soft">Joined event</span>`) :
          p.makers.filter(maker).slice(0, 3).map((id) => `<span class="badge badge-soft">${esc(maker(id).style)}</span>`).join("")}
      </div>
    </div>
    <div style="text-align:right"><div class="dist">${p.distance.toFixed(1)} km</div>${rank ? `<div class="rank">#${rank}</div>` : ""}</div>
  </button>`;
}

function viewExplore() {
  const list = rankedPopups();
  const u = me();
  const shopper = u && u.role === "shopper";
  const recs = role() !== "creator" ? recommendedShops() : [];
  const styles = prefStyles();
  const chips = (shopper ? ["For you"] : []).concat(STYLES);
  return `${topbar(shopper ? `Hi, ${esc(u.first || u.name.split(" ")[0])}` : "This week near you", { sub: `${list.length} upcoming pop-ups · Zamboanga City` })}
  <main class="screen">
    ${role() === "guest" ? `<div class="guest-banner"><span>Browsing as a guest.</span><button class="link-btn" data-action="go" data-view="signup">Sign up</button> to follow and reserve.</div>` : ""}
    ${role() === "creator" ? `<div class="guest-banner"><span>Shopper preview of the map.</span><button class="link-btn" data-action="tab" data-view="creator-home">Back to dashboard</button></div>` : ""}
    <button class="search-bar" data-action="tab" data-view="search">🔍 <span>Search shops, pop-ups and pieces</span></button>
    ${recs.length ? `<div class="section-title"><h3>${styles.length ? "Recommended for you" : "Popular local shops"}</h3>${styles.length ? `<span>Based on ${esc(styles.slice(0, 2).join(", "))}</span>` : ""}</div>
      <div class="shop-scroller">${recs.map((m) => `<button class="shop-card" data-action="open-maker" data-id="${m.id}">${avatar(m, "lg")}
        <strong>${esc(m.name)}</strong><span>${esc(m.style)}${styles.includes(m.style) ? " ✨" : ""}</span><small>${followersOf(m.id).length} followers${storesOf(m).length ? " · has a store" : ""}</small></button>`).join("")}</div>`
      : shopper && !styles.length ? `<button class="pro-teaser" data-action="go" data-view="edit-profile">✨ <span><strong>Get shop recommendations</strong>Pick the styles you like on your profile.</span><span class="chev">›</span></button>` : ""}
    ${shopper && !styles.length && recs.length ? `<button class="link-btn sm" style="margin:-0.3rem 0 0.8rem" data-action="go" data-view="edit-profile">✨ Pick your styles for better recommendations</button>` : ""}
    <div class="loc-row">📍 Showing distance from <strong>${esc(USER_LOC.name)}</strong></div>
    <div class="map-wrap">${mapSVG(list)}<span class="map-caption">Stylized map · approximate locations · green = open now</span></div>
    <div class="chips" role="group" aria-label="Filter by style">
      ${chips.map((c) => `<button class="chip ${ui.style === c ? "on" : ""} ${c === "For you" ? "foryou" : ""}" data-action="style" data-style="${esc(c)}">${c === "For you" ? "✨ " : ""}${esc(c)}</button>`).join("")}
    </div>
    ${ui.style === "For you" ? `<p class="note-sm" style="margin:-0.2rem 0 0.6rem;text-align:left">Pop-ups with makers you follow${styles.length ? " or in your styles: " + esc(styles.join(", ")) : ""}.</p>` : ""}
    <div class="fair-banner"><span aria-hidden="true">⚖️</span> Ranked by distance and date only. No one can pay to rank higher.</div>
    <div class="section-title">
      <h3>Pop-ups</h3>
      <select class="select-sm" data-action="sort" aria-label="Sort pop-ups">
        <option value="distance" ${ui.sort === "distance" ? "selected" : ""}>Nearest first</option>
        <option value="date" ${ui.sort === "date" ? "selected" : ""}>Soonest first</option>
      </select>
    </div>
    ${list.length ? list.map((p, i) => popupCard(p, i + 1)).join("") : `<div class="empty"><span class="ei">🔍</span>${ui.style === "For you" ? "No pop-ups match your follows or styles yet. Try All." : "No upcoming pop-ups for this style. Try another filter."}</div>`}
  </main>`;
}

function viewPopup() {
  const p = popupById(ui.params.id);
  if (!p) return viewExplore();
  const v = venue(p.venue);
  const mid = myMakerId();
  const mine = mid && p.makers.includes(mid);
  const maps = `https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}`;
  const ms = p.makers.map(maker).filter((m) => m && (m.verified || m.id === mid));
  const days = daysBetween(p.startDate, p.endDate) + 1;
  const reason = mine ? hiddenReason(p) : null;
  const myRes = mid ? data.reservations.filter((r) => r.popupId === p.id && r.makerId === mid && activeRes(r)).length : 0;
  return `${topbar("Pop-up", { back: true })}
  <main class="screen no-pad">
    <div class="hero-band">
      ${popupBadges(p)} <span class="badge">${p.distance.toFixed(1)} km away</span>
      <h1>${esc(p.title)}</h1>
      <p>${fmtRange(p.startDate, p.endDate)}${days > 1 ? ` · ${days} days` : ""}</p>
      <p>${days > 1 ? "Daily, " : ""}${fmtTime(p.start)} to ${fmtTime(p.end)}</p>
    </div>
    <div class="pad">
      ${reason ? `<div class="owner-note">${reason === "Ended" || reason === "Cancelled" ? `This pop-up is ${reason.toLowerCase()}.` : `Not on the shopper map yet: ${reason.toLowerCase()}.`}</div>` : ""}
      ${p.desc ? `<p class="bio">${esc(p.desc)}</p>` : ""}
      <div class="info-grid">
        <div class="info-row"><span class="ii">📍</span><div><strong>${esc(v.name)}</strong><small>${esc(venueAddress(v))}${v.landmark ? ` · ${esc(v.landmark)}` : ""}</small><small>${esc(v.type)}${v.status !== "approved" ? " · in review" : ""}</small></div></div>
        <div class="info-row"><span class="ii">💳</span><div><strong>Pay at the pop-up</strong><small>GCash or cash, directly to the maker</small></div></div>
      </div>
      <p class="safety">🛡️ StyleSync only maps public venues and meetup points, never a creator's home address.</p>
      <div class="two-btn"><a class="btn btn-outline" href="${maps}" target="_blank" rel="noopener">🧭 Get directions</a>
        <button class="btn btn-outline" data-action="ics" data-id="${p.id}">📅 Add to calendar</button></div>
      ${mine && p.status === "active" && !isOver(p) ? `<div class="two-btn" style="margin-top:0.6rem">
        ${p.createdBy === mid ? `<button class="btn btn-outline" data-action="go" data-view="popup-form" data-id="${p.id}">✎ Edit</button>
          <button class="btn btn-outline danger-text" data-action="go" data-view="popup-cancel" data-id="${p.id}">Cancel pop-up</button>`
          : `<button class="btn btn-outline danger-text" data-action="go" data-view="popup-cancel" data-id="${p.id}" data-leave="1">Leave this event</button>`}
      </div>${myRes ? `<p class="note-sm">${myRes} active ${myRes === 1 ? "reservation is" : "reservations are"} set for pickup here.</p>` : ""}` : ""}
      <div class="section-title" style="margin-top:1.2rem"><h3>Makers at this pop-up</h3><span>${ms.filter((m) => m.verified).length} verified</span></div>
      ${ms.map((m) => `<button class="maker-row" data-action="open-maker" data-id="${m.id}">
        ${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong><span>${esc(m.style)} · ${itemsOf(m.id).length} pieces</span></div>
        ${m.verified ? `<span class="badge badge-verified">✓ Verified</span>` : `<span class="badge badge-wait">Pending</span>`}<span class="chev">›</span></button>`).join("")}
    </div>
  </main>`;
}

function itemCard(m, it, own) {
  const total = totalStock(it);
  const featured = isPro(m) && m.featured === it.id;
  const photo = it.photos && it.photos[0];
  return `<button class="item-card ${featured ? "featured" : ""} ${total <= 0 ? "soldout" : ""}" data-action="${own ? "edit-piece" : "open-piece"}" data-maker="${m.id}" data-item="${it.id}">
    <div class="item-art" style="${artBg(m.color)}">${photo ? `<img src="${photo}" alt="" />` : garment(it.type, m.color)}${featured ? `<span class="feat">★ Featured</span>` : ""}${it.photos && it.photos.length > 1 ? `<span class="photo-count">📷 ${it.photos.length}</span>` : ""}</div>
    <div class="ib"><strong>${esc(it.name)}</strong><span class="price">${peso(it.price)}</span>
      <div class="stock">${total > 0 ? sizesOf(it).map((z) => `<span class="sz ${stockLeft(it, z) ? "" : "out"}">${esc(z === "One size" ? "1 size" : z)}</span>`).join("") : `<span class="sold">Sold out</span>`}</div></div>
  </button>`;
}

function viewMaker() {
  const m = maker(ui.params.id);
  if (!m) return viewExplore();
  const u = me();
  const own = m.id === myMakerId();
  const following = !!(u && followsOf(u)[m.id]);
  const ups = popupsForMaker(m.id, own).filter(isUpcoming);
  const fs = followersOf(m.id);
  const stores = storesOf(m, own);
  const posts = (m.posts || []).slice().sort((a, b) => b.at.localeCompare(a.at));
  let its = itemsOf(m.id).slice();
  if (isPro(m) && m.featured) its.sort((a, b) => (b.id === m.featured) - (a.id === m.featured));
  const custom = isPro(m) && m.customOrders && !own;
  return `${topbar(esc(m.name), { back: true })}
  <main class="screen no-pad">
    <div class="hero-band">
      <div class="maker-head">${avatar(m, "lg")}<div>
        <span class="badge">${m.verified ? "✓ Verified local maker" : "⏳ Verification pending"}</span>${isPro(m) ? ` <span class="badge badge-pro">PRO</span>` : ""}
        <h1 style="margin-bottom:0.1rem">${esc(m.name)}</h1>
        <p>${esc(m.style)} · ${esc(m.area)}, Zamboanga City</p>
      </div></div>
      <p style="margin-top:0.8rem">${esc(m.bio || "")}</p>
      <button class="followers-link" data-action="open-followers" data-id="${m.id}">${fs.length ? avatarStack(fs) : ""}<span><strong>${fs.length}</strong> ${fs.length === 1 ? "follower" : "followers"} ›</span></button>
      ${own ? `<div class="follow-row"><button class="btn btn-light" data-action="tab" data-view="creator-pieces">Manage your pieces</button></div>` : `<div class="follow-row">
        <button class="btn ${following ? "btn-ghost" : "btn-light"}" data-action="follow" data-id="${m.id}">${following ? "✓ Following" : "♥ Follow for pop-up alerts"}</button>
        ${role() !== "creator" ? `<button class="btn btn-ghost" data-action="open-chat" data-maker="${m.id}">💬 Message</button>` : ""}
        ${m.contact ? `<a class="btn btn-ghost" href="${esc(m.contact)}" target="_blank" rel="noopener">↗ ${contactLabel(m.contact)}</a>` : ""}
      </div>`}
    </div>
    <nav class="jump-row" aria-label="Jump to section">
      <button data-action="jump" data-target="sec-popups">📍 Pop-ups <b>${ups.length}</b></button>
      <button data-action="jump" data-target="sec-pieces">👕 Pieces <b>${its.length}</b></button>
      <button data-action="jump" data-target="sec-store">🏬 Store <b>${stores.length}</b></button>
      ${posts.length ? `<button data-action="jump" data-target="sec-news">📣 News <b>${posts.length}</b></button>` : ""}
    </nav>
    <div class="pad">
      ${custom ? `<button class="custom-cta" data-action="go" data-view="request-form" data-maker="${m.id}"><span class="ci">✂️</span><span><strong>Request a custom piece</strong>Tell ${esc(m.name)} your size, color and idea. They'll send you a price.</span><span class="chev">›</span></button>` : ""}
      <div class="section-title" id="sec-popups"><h3>Next pop-ups</h3><span>${ups.length}</span></div>
      ${ups.map((p) => popupCard(p)).join("") || `<p class="empty">No pop-ups scheduled right now.${following ? "" : " Follow to get an alert when they post one."}</p>`}
      <div class="section-title" style="margin-top:0.8rem" id="sec-pieces"><h3>Pieces</h3><span>${own ? "Tap to edit" : "Tap to see details"}</span></div>
      ${its.length ? `<div class="item-grid">${its.map((it) => itemCard(m, it, own)).join("")}</div>` : `<p class="empty">No pieces listed yet.</p>`}
      <div class="section-title" style="margin-top:1rem" id="sec-store"><h3>${stores.length > 1 ? "Stores" : "Store"}</h3><span>${stores.length ? "Open to walk-ins" : ""}</span></div>
      ${stores.length ? stores.map((st) => storeCard(st, own)).join("") : `<p class="empty">No physical store. ${ups.length ? "Find them at their pop-ups above." : "Follow to know when they pop up next."}</p>`}
      ${posts.length ? `<div class="section-title" style="margin-top:1rem" id="sec-news"><h3>News from ${esc(m.name)}</h3><span>${posts.length}</span></div>${posts.slice(0, 5).map((po) => postCard(m, po, false)).join("")}` : ""}
    </div>
  </main>`;
}

function storeCard(st, own) {
  const open = storeOpenNow(st);
  return `<div class="store-card">
    <div class="st-top"><strong>🏬 ${esc(st.name)}</strong>${st.status !== "approved" ? `<span class="badge badge-wait">In review</span>` : open ? `<span class="badge badge-live">● Open now</span>` : `<span class="badge badge-wait">Closed now</span>`}</div>
    <div class="muted small">${esc(venueAddress(st))}${st.landmark ? " · " + esc(st.landmark) : ""}</div>
    <div class="muted small">🕒 ${fmtDays(st.days)}, ${fmtTime(st.open)}–${fmtTime(st.close)}</div>
    <a class="btn btn-outline btn-block" href="${directionsUrl(st)}" target="_blank" rel="noopener">🧭 Get directions</a>
  </div>`;
}
function postCard(m, po, withMaker) {
  return `<div class="post-card">${withMaker ? `<button class="post-maker" data-action="open-maker" data-id="${m.id}">${avatar(m)}<span><strong>${esc(m.name)}</strong><small>${timeAgo(po.at)}</small></span></button>` : ""}
    <span class="badge badge-soft">${esc(po.kind)}</span>
    <strong class="pt">${esc(po.title)}</strong><p>${esc(po.text)}</p>
    ${po.popupId && popupById(po.popupId) ? `<button class="link-btn sm" data-action="open-popup" data-id="${po.popupId}">📍 ${esc(popupById(po.popupId).title)} ›</button>` : ""}
    ${withMaker ? "" : `<small class="muted">${timeAgo(po.at)}</small>`}
  </div>`;
}

function viewPiece() {
  const m = maker(ui.params.maker), it = m && item(m.id, ui.params.item);
  if (!it) return viewExplore();
  const own = m.id === myMakerId();
  const total = totalStock(it);
  const u = me();
  const watching = u && (data.stockWatch[it.id] || []).includes(u.id);
  const ups = popupsForMaker(m.id).filter((p) => pickupDays(p).length);
  const stores = storesOf(m);
  const photos = it.photos && it.photos.length ? it.photos : null;
  return `${topbar(esc(it.name), { back: true })}
  <main class="screen no-pad">
    <div class="gallery">${photos ? photos.map((ph) => `<img src="${ph}" alt="${esc(it.name)}" />`).join("") : `<div class="item-art big" style="${artBg(m.color)}">${garment(it.type, m.color)}</div>`}</div>
    ${photos && photos.length > 1 ? `<p class="note-sm" style="margin:0.3rem 0 0">Swipe for ${photos.length} photos</p>` : ""}
    <div class="pad">
      <h1 class="piece-title">${esc(it.name)}</h1>
      <div class="piece-price">${peso(it.price)} <span class="muted small">· ${esc(typeLabel(it.type))}</span></div>
      <button class="maker-row" data-action="open-maker" data-id="${m.id}">${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong><span>${esc(m.style)} · ${m.verified ? "✓ Verified" : "Pending"}</span></div><span class="chev">›</span></button>
      ${it.desc ? `<p class="bio">${esc(it.desc)}</p>` : ""}
      <div class="section-title"><h3>Sizes</h3><span>${total ? total + " available" : "Sold out"}</span></div>
      <div class="size-row">${sizesOf(it).map((z) => { const n = stockLeft(it, z); return `<span class="size static ${n ? "" : "out"}">${esc(z)}<small>${n ? n + " left" : "sold out"}</small></span>`; }).join("")}</div>
      <div class="piece-actions">
        ${own ? `<button class="btn btn-primary btn-block" data-action="edit-piece" data-item="${it.id}">✎ Edit this piece</button>`
          : total > 0 ? (ups.length ? `<button class="btn btn-primary btn-block" data-action="open-item" data-maker="${m.id}" data-item="${it.id}">Reserve for pickup</button>` : `<p class="owner-note">No upcoming pop-up to pick this up from yet.${stores.length ? " You can visit their store below." : ""}</p>`)
          : `<button class="btn ${watching ? "btn-outline" : "btn-primary"} btn-block" data-action="watch-stock" data-item="${it.id}" data-maker="${m.id}">${watching ? "✓ We'll tell you when it's back · Undo" : "🔔 Notify me when it's back in stock"}</button>`}
        ${!own && isPro(m) && m.customOrders ? `<button class="btn btn-outline btn-block" data-action="go" data-view="request-form" data-maker="${m.id}" data-item="${it.id}">✂️ Request a custom version</button>` : ""}
        ${!own && role() !== "creator" ? `<button class="btn btn-ghost btn-block" data-action="open-chat" data-maker="${m.id}" data-kind="piece" data-ref="${it.id}">💬 Ask ${esc(m.name)} about this piece</button>` : ""}
      </div>
      <div class="section-title" style="margin-top:1rem"><h3>Where to get it</h3></div>
      ${ups.map((p) => popupCard(p)).join("")}
      ${stores.map((st) => storeCard(st, false)).join("")}
      ${!ups.length && !stores.length ? `<p class="empty">No pop-ups or store right now. Follow ${esc(m.name)} to hear when they post one.</p>` : ""}
    </div>
  </main>`;
}

function sheetReserve() {
  const s = ui.sheet;
  const m = maker(s.makerId), it = item(s.makerId, s.itemId);
  const ups = popupsForMaker(m.id).filter((p) => pickupDays(p).length);
  if (!s.popupId && ups.length) s.popupId = ups[0].id;
  const p = ups.find((x) => x.id === s.popupId);
  const days = p ? pickupDays(p) : [];
  if (!days.includes(s.day)) s.day = days[0] || null;
  const sizes = sizesOf(it);
  if (!s.size && sizes.length === 1 && stockLeft(it, sizes[0]) > 0) s.size = sizes[0];
  const ready = s.size && stockLeft(it, s.size) > 0 && s.popupId && s.day;
  const already = data.reservations.find((r) => r.shopperId === me().id && r.itemId === it.id && activeRes(r));
  return `<div class="sheet-backdrop" data-action="close-sheet">
    <div class="sheet" role="dialog" aria-modal="true" aria-label="Reserve ${esc(it.name)}" data-stop>
      <div class="grab"></div>
      <div class="sheet-item">
        <div class="item-art" style="${artBg(m.color)}">${it.photos && it.photos[0] ? `<img src="${it.photos[0]}" alt="" />` : garment(it.type, m.color)}</div>
        <div><h3>${esc(it.name)}</h3><div class="price" style="color:var(--crimson);font-weight:700">${peso(it.price)}</div><small style="color:var(--muted)">by ${esc(m.name)}</small>
        ${it.desc ? `<small class="item-desc">${esc(it.desc)}</small>` : ""}</div>
      </div>
      ${already ? `<p class="form-error">You already reserved this piece (${already.size}, code ${already.code}). Cancel that one first if you want a different size.</p>` : ""}
      <div class="field"><span class="lbl">Size</span><div class="size-row">
        ${sizes.map((z) => { const n = stockLeft(it, z); return `<button class="size ${s.size === z ? "on" : ""}" data-action="size" data-size="${esc(z)}" ${n ? "" : "disabled"}>${esc(z)}<small>${n ? n + " left" : "sold out"}</small></button>`; }).join("")}
      </div></div>
      <div class="field"><span class="lbl">Pick up at</span>
        ${ups.length ? ups.map((x) => `<label class="radio-card ${s.popupId === x.id ? "on" : ""}">
          <input type="radio" name="pickup" value="${x.id}" data-action="pickup" ${s.popupId === x.id ? "checked" : ""}/>
          <span><strong>${esc(x.title)}</strong><small>${fmtRange(x.startDate, x.endDate)} · ${fmtTime(x.start)}–${fmtTime(x.end)} · ${esc(venue(x.venue).name)}</small></span></label>`).join("")
          : `<p class="empty">This maker has no upcoming pop-up you can still pick up from.</p>`}
      </div>
      ${days.length > 1 ? `<div class="field"><span class="lbl">Which day will you pick it up?</span><div class="size-row">
        ${days.map((d) => `<button class="size day ${s.day === d ? "on" : ""}" data-action="pick-day" data-day="${d}">${fmtDay(d)}</button>`).join("")}</div></div>` : ""}
      <div class="reserve-as">${personAvatar(me(), "xs")}<span>Reserving as <strong>${esc(me().name)}</strong></span></div>
      <p class="pay-note">💳 No payment now. Pay the maker at the pop-up by GCash or cash. Your reservation is held until closing time on the day you pick.</p>
      <button class="btn btn-primary btn-block" data-action="confirm-reserve" ${ready && !already ? "" : "disabled"}>Reserve for pickup${s.day ? " on " + fmtDay(s.day) : ""}</button>
    </div>
  </div>`;
}

function viewReserved() {
  const r = data.reservations.find((x) => x.code === ui.params.code);
  if (!r) return viewExplore();
  const m = maker(r.makerId), it = item(r.makerId, r.itemId), p = popupById(r.popupId);
  return `${topbar("Reserved", { back: true })}
  <main class="screen">
    <div class="confirm">
      <div class="check">✓</div>
      <h2>You're all set!</h2>
      <p>${esc(it.name)} (${esc(r.size)}) is reserved with <strong>${esc(m.name)}</strong>.</p>
      <div class="code">${r.code}</div>
      <p>Show this code at <strong>${esc(p ? p.title : "the pop-up")}</strong> on <strong>${fmtDay(r.pickupDate)}</strong>${p ? `, ${fmtTime(p.start)}–${fmtTime(p.end)} at ${esc(venue(p.venue).name)}` : ""}. Pay ${peso(it.price)} by GCash or cash when you pick it up.</p>
      <button class="btn btn-primary btn-block" data-action="tab" data-view="reservations">See my reservations</button>
      ${p ? `<button class="btn btn-outline btn-block" style="margin-top:0.5rem" data-action="ics" data-id="${p.id}" data-day="${r.pickupDate}">📅 Add pickup to calendar</button>` : ""}
      <p class="note-sm">Tip: log out and log in as the creator (${esc(m.name)}) to see this reservation arrive on their dashboard.</p>
    </div>
  </main>`;
}

function resCard(r, forCreator, compact) {
  const m = maker(r.makerId), it = item(r.makerId, r.itemId), p = popupById(r.popupId);
  if (!m) return "";
  const st = resState(r);
  const buyer = account(r.shopperId);
  const name = it ? it.name : "Removed piece";
  const who = forCreator
    ? (buyer && !compact ? `Reserved by <button class="link-btn inline" data-action="open-user" data-id="${buyer.id}">${esc(buyer.name)}</button>` : `Reserved by ${esc(r.name)}`)
    : esc(m.name);
  let actions = "";
  if (!compact && (st === "reserved" || st === "overdue")) {
    actions = forCreator
      ? `<button class="btn btn-primary" data-action="res-picked" data-code="${r.code}">Picked up and paid</button>
         ${st === "overdue" ? `<button class="btn btn-outline" data-action="res-noshow" data-code="${r.code}">Didn't come</button>` : `<button class="btn btn-outline" data-action="res-maker-cancel" data-code="${r.code}">Cancel</button>`}`
      : st === "reserved" ? `<button class="btn btn-outline" data-action="cancel-res" data-code="${r.code}">Cancel reservation</button>` : "";
  }
  return `<div class="res-card ${st}">
    <div class="top"><div><strong>${esc(name)}</strong> · ${esc(r.size)}<div class="muted">${who}${it ? " · " + peso(it.price) : ""}</div></div>
      <span class="status ${st}">${RES_LABEL[st]}</span></div>
    <div class="muted" style="margin-top:0.35rem">📍 ${esc(p ? p.title : "Pop-up")} · pickup ${fmtDay(r.pickupDate)}${p ? " · " + fmtTime(p.start) + "–" + fmtTime(p.end) : ""}</div>
    <div class="muted">Code <strong style="color:var(--ink)">${r.code}</strong>${!forCreator && st === "reserved" && p ? ` · <a class="link-btn inline" href="${directionsUrl(venue(p.venue))}" target="_blank" rel="noopener">Directions</a>` : ""}${!compact && buyer && (st === "reserved" || st === "overdue") ? ` · <button class="link-btn inline" data-action="open-chat" data-maker="${r.makerId}" data-shopper="${r.shopperId}" data-kind="reservation" data-ref="${r.code}">💬 Message</button>` : ""}</div>
    ${!forCreator && st === "overdue" ? `<p class="note-sm" style="margin:0.4rem 0 0">The pickup day has passed. The maker will mark it as picked up or not picked up.</p>` : ""}
    ${actions ? `<div class="res-actions">${actions}</div>` : ""}
  </div>`;
}

function viewReservations() {
  const u = me();
  if (!u) return viewLogin();
  const mine = data.reservations.filter((r) => r.shopperId === u.id);
  const open = mine.filter((r) => activeRes(r)).sort((a, b) => a.pickupDate.localeCompare(b.pickupDate));
  const done = mine.filter((r) => !activeRes(r)).reverse();
  const reqs = data.requests.filter((q) => q.shopperId === u.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return `${topbar("My reservations", { sub: "Pay and pick up at the pop-up" })}
  <main class="screen">
    <div class="section-title"><h3>Active</h3><span>${open.length}</span></div>
    ${open.length ? open.map((r) => resCard(r, false)).join("") : `<div class="empty"><span class="ei">🧺</span>No active reservations.<br/>Open a maker on the Explore tab and reserve a piece.</div>`}
    ${reqs.length ? `<div class="section-title" style="margin-top:1rem"><h3>Custom orders</h3><span>${reqs.length}</span></div>${reqs.map(requestRow).join("")}` : ""}
    ${done.length ? `<div class="section-title" style="margin-top:1rem"><h3>History</h3><span>${done.length}</span></div>${done.map((r) => resCard(r, false)).join("")}` : ""}
  </main>`;
}
function requestRow(q) {
  const m = maker(q.makerId), sh = account(q.shopperId);
  if (!m) return "";
  const forCreator = myMakerId() === q.makerId;
  return `<button class="req-row" data-action="go" data-view="request" data-id="${q.id}">
    <span class="ri">✂️</span>
    <span class="body"><strong>${esc(typeLabel(q.type))}${q.basedOn && item(q.makerId, q.basedOn) ? " · like " + esc(item(q.makerId, q.basedOn).name) : ""}</strong>
      <small>${forCreator ? "From " + esc(sh ? sh.name : "a shopper") : esc(m.name)} · needed by ${fmtDay(q.neededBy)}</small></span>
    <span class="status req-${q.status}">${REQ_LABEL[q.status]}${q.status === "quoted" ? " · " + peso(q.quote.price) : ""}</span></button>`;
}

function viewFollowing() {
  const u = me();
  if (!u) return viewLogin();
  const ms = Object.keys(followsOf(u)).map(maker).filter(Boolean)
    .sort((x, y) => (popupsForMaker(y.id).length ? 1 : 0) - (popupsForMaker(x.id).length ? 1 : 0));
  const alerts = ms.flatMap((m) => popupsForMaker(m.id).map((p) => ({ m, p })));
  alerts.sort((a, b) => sortKey(a.p).localeCompare(sortKey(b.p)));
  const news = ms.flatMap((m) => (m.posts || []).map((po) => ({ m, po }))).sort((a, b) => b.po.at.localeCompare(a.po.at)).slice(0, 8);
  return `${topbar("Following", { sub: "Pop-ups and news from makers you follow" })}
  <main class="screen">
    <div class="section-title"><h3>Makers you follow</h3><span>${ms.length}</span></div>
    ${ms.length ? `<div class="follow-strip">${ms.map((m) => `<button class="fs-item" data-action="open-maker" data-id="${m.id}">
        <span class="fs-av">${avatar(m)}${popupsForMaker(m.id).length ? `<i class="fs-dot" title="Has an upcoming pop-up"></i>` : ""}</span><span class="fs-name">${esc(m.name)}</span></button>`).join("")}
        <button class="fs-item" data-action="tab" data-view="search"><span class="fs-av"><span class="avatar fs-plus">＋</span></span><span class="fs-name">Find more</span></button></div>`
      : `<div class="empty"><span class="ei">💛</span>You're not following any makers yet.</div><button class="btn btn-outline btn-block" data-action="tab" data-view="search">🔍 Find shops to follow</button>`}
    <div class="section-title" style="margin-top:1rem"><h3>Upcoming pop-ups</h3><span>${alerts.length}</span></div>
    ${alerts.length ? alerts.map(({ m, p }) => `<button class="alert-card" data-action="open-popup" data-id="${p.id}">
      ${avatar(m)}<span><strong>${esc(m.name)}</strong> will be at <strong>${esc(p.title)}</strong>
      <small>${fmtRange(p.startDate, p.endDate)} · ${fmtTime(p.start)} · ${p.distance.toFixed(1)} km away</small></span></button>`).join("")
      : `<div class="empty"><span class="ei">🔔</span>${ms.length ? "None of the makers you follow have an upcoming pop-up yet." : "Follow makers to get alerts when they post a pop-up."}</div>`}
    ${news.length ? `<div class="section-title" style="margin-top:1rem"><h3>News and drops</h3><span>${news.length}</span></div>${news.map(({ m, po }) => postCard(m, po, true)).join("")}` : ""}
  </main>`;
}

function viewSearch() {
  const u = me();
  const q = ui.q || "";
  const tabSel = ui.searchTab || "shops";
  const follows = u && u.role === "shopper" ? followsOf(u) : {};
  const styles = prefStyles();
  const shopsAll = data.makers.filter((m) => m.verified && matches(q, m.name, m.style, m.area, m.bio, ...itemsOf(m.id).map((i) => i.name)));
  const followed = shopsAll.filter((m) => follows[m.id]);
  const suggested = shopsAll.filter((m) => !follows[m.id] && styles.includes(m.style));
  const others = shopsAll.filter((m) => !follows[m.id] && !styles.includes(m.style)).sort((a, b) => followersOf(b.id).length - followersOf(a.id).length);
  const pops = visiblePopups().filter((p) => { const v = venue(p.venue); return matches(q, p.title, p.desc, v.name, v.barangay, v.street, ...p.makers.map((id) => maker(id).name), ...p.makers.map((id) => maker(id).style)); })
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const pieces = data.makers.filter((m) => m.verified).flatMap((m) => itemsOf(m.id).map((it) => ({ m, it })))
    .filter(({ m, it }) => matches(q, it.name, it.desc, typeLabel(it.type), m.name, m.style));
  const shopRow = (m) => `<button class="maker-row" data-action="open-maker" data-id="${m.id}">${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong>
    <span>${esc(m.style)} · ${esc(m.area)} · ${followersOf(m.id).length} followers</span></div>${follows[m.id] ? `<span class="badge badge-verified">Following</span>` : ""}<span class="chev">›</span></button>`;
  const counts = { shops: shopsAll.length, popups: pops.length, pieces: pieces.length };
  let body = "";
  if (tabSel === "shops") {
    body = (followed.length ? `<div class="section-title"><h3>Shops you follow</h3><span>${followed.length}</span></div>${followed.map(shopRow).join("")}` : "")
      + (suggested.length ? `<div class="section-title" style="margin-top:0.8rem"><h3>Suggested for you</h3><span>${esc(styles.join(", "))}</span></div>${suggested.map(shopRow).join("")}` : "")
      + (others.length ? `<div class="section-title" style="margin-top:0.8rem"><h3>${followed.length || suggested.length ? "More shops" : "Shops"}</h3><span>${others.length}</span></div>${others.map(shopRow).join("")}` : "")
      + (!shopsAll.length ? `<div class="empty"><span class="ei">🔍</span>No shops match "${esc(q)}".</div>` : "");
  } else if (tabSel === "popups") {
    body = pops.length ? pops.map((p) => popupCard(p)).join("") : `<div class="empty"><span class="ei">🔍</span>No upcoming pop-ups match "${esc(q)}".</div>`;
  } else {
    body = pieces.length ? `<div class="item-grid">${pieces.slice(0, 40).map(({ m, it }) => itemCard(m, it, false)).join("")}</div>` : `<div class="empty"><span class="ei">🔍</span>No pieces match "${esc(q)}".</div>`;
  }
  return `${topbar("Search", { sub: "Shops, pop-ups and pieces in Zamboanga" })}
  <main class="screen">
    <div class="search-box"><span aria-hidden="true">🔍</span><input id="searchQ" type="search" placeholder="Try crochet, KCC, tote, Tetuan…" value="${esc(q)}" autocomplete="off" aria-label="Search" />${q ? `<button class="clear" data-action="clear-search" aria-label="Clear search">✕</button>` : ""}</div>
    <div class="seg" role="tablist">${[["shops", "Shops"], ["popups", "Pop-ups"], ["pieces", "Pieces"]].map(([k, l]) => `<button role="tab" class="${tabSel === k ? "on" : ""}" data-action="search-tab" data-tab="${k}">${l} <b>${counts[k]}</b></button>`).join("")}</div>
    ${body}
  </main>`;
}

// ----- Creator side -----
function creatorGuard() {
  const u = me();
  return u && u.role === "creator" ? maker(u.makerId) : null;
}

function viewCreatorHome() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const res = data.reservations.filter((r) => r.makerId === m.id);
  const overdue = res.filter((r) => resState(r) === "overdue");
  const upcoming = res.filter((r) => resState(r) === "reserved").sort((a, b) => a.pickupDate.localeCompare(b.pickupDate));
  const ups = popupsForMaker(m.id, true).filter(isUpcoming);
  const fs = followersOf(m.id);
  const pendingVenues = data.venues.filter((v) => v.addedBy === m.id && v.status === "pending");
  const low = itemsOf(m.id).filter((it) => totalStock(it) <= 1);
  // Group upcoming reservations by pickup day
  const byDay = {};
  upcoming.forEach((r) => { (byDay[r.pickupDate] = byDay[r.pickupDate] || []).push(r); });
  return `${topbar("Creator dashboard", { sub: esc(m.name) })}
  <main class="screen">
    ${m.verified ? "" : `<div class="verify-card">
      <strong>⏳ Your shop is waiting for verification</strong>
      <span>The StyleSync team checks every creator before their pop-ups appear on the shopper map (DTI registration, or a short meetup and photos of your work in progress). You can add pieces and pop-ups now.</span>
      <button class="btn btn-light" data-action="simulate-verify">Simulate approval (demo)</button>
    </div>`}
    ${pendingVenues.map((v) => `<div class="verify-card soft">
      <strong>📍 New place in review: ${esc(v.name)}</strong>
      <span>The team checks that it's a public place before pop-ups there go on the map. Your pop-ups at this place stay hidden until then.</span>
      <button class="btn btn-light" data-action="approve-venue" data-id="${v.id}">Simulate venue approval (demo)</button>
    </div>`).join("")}
    ${storesOf(m, true).filter((st) => st.status === "pending").map((st) => `<div class="verify-card soft">
      <strong>🏬 Store in review: ${esc(st.name)}</strong>
      <span>The team checks that it's a shop open to the public before it shows on your page with directions.</span>
      <button class="btn btn-light" data-action="approve-store" data-id="${st.id}">Simulate store approval (demo)</button>
    </div>`).join("")}
    ${(() => { const n = data.requests.filter((q) => q.makerId === m.id && q.status === "new").length; return n ? `<button class="custom-cta" data-action="go" data-view="requests"><span class="ci">✂️</span><span><strong>${n} custom ${n === 1 ? "request" : "requests"} waiting for your quote</strong>Reply with a price and ready date.</span><span class="chev">›</span></button>` : ""; })()}
    <div class="creator-head">${avatar(m)}<div><strong>${esc(m.name)} ${isPro(m) ? `<span class="badge badge-pro">PRO</span>` : ""}</strong><span>${m.verified ? "✓ Verified local maker" : "Verification pending"} · ${esc(m.area)}</span></div></div>
    ${profileStats([[ups.length, "Upcoming", `data-action="tab" data-view="creator-popups"`], [upcoming.length + overdue.length, "To pick up"], [fs.length, "Followers ›", `data-action="open-followers" data-id="${m.id}"`]])}
    <div class="three-btn">
      <button class="btn btn-primary" data-action="go" data-view="popup-form">＋ Post a pop-up</button>
      <button class="btn btn-outline" data-action="go" data-view="creator-join">Join an event</button>
      <button class="btn btn-outline" data-action="go" data-view="piece-form">＋ Add a piece</button>
    </div>
    ${overdue.length ? `<div class="section-title" style="margin-top:1.2rem"><h3>⚠️ Needs your answer</h3><span>${overdue.length}</span></div>
      <p class="note-sm" style="margin-top:0">The pickup day has passed. Did these shoppers come? "Didn't come" puts the piece back in stock.</p>
      ${overdue.map((r) => resCard(r, true)).join("")}` : ""}
    <div class="section-title" style="margin-top:1.2rem"><h3>Upcoming pickups</h3><span>${upcoming.length}</span></div>
    ${upcoming.length ? Object.entries(byDay).map(([d, list]) => `<div class="day-head">${fmtDay(d)}${d === todayISO() ? " · today" : ""}</div>${list.map((r) => resCard(r, true)).join("")}`).join("")
      : `<p class="empty">No reservations waiting.</p>`}
    ${low.length ? `<div class="section-title" style="margin-top:1rem"><h3>Low or sold out</h3><span>${low.length}</span></div>
      ${low.map((it) => `<button class="inv-row tap" data-action="edit-piece" data-item="${it.id}">
        <div class="item-art" style="${artBg(m.color)}">${garment(it.type, m.color)}</div>
        <div class="body"><strong>${esc(it.name)}</strong><div class="muted small">${totalStock(it) ? totalStock(it) + " left" : "Sold out"} · tap to restock</div></div><span class="chev">›</span></button>`).join("")}` : ""}
    <button class="link-btn center" style="display:block;margin:1rem auto" data-action="tab" data-view="explore">👁 Preview the shopper map</button>
  </main>`;
}

function viewCreatorPopups() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const all = popupsForMaker(m.id, true);
  const upcoming = all.filter(isUpcoming);
  const past = all.filter((p) => !isUpcoming(p)).sort((a, b) => b.endDate.localeCompare(a.endDate));
  return `${topbar("Your pop-ups", { sub: "Post your own or join a bazaar" })}
  <main class="screen">
    <div class="two-btn">
      <button class="btn btn-primary" data-action="go" data-view="popup-form">＋ Post a pop-up</button>
      <button class="btn btn-outline" data-action="go" data-view="creator-join">Join an event</button>
    </div>
    <div class="section-title" style="margin-top:1.2rem"><h3>Upcoming</h3><span>${upcoming.length}</span></div>
    ${upcoming.length ? upcoming.map((p) => popupCard(p, 0, { owner: m.id })).join("") : `<p class="empty">No upcoming pop-ups. Post one so your followers get an alert.</p>`}
    ${past.length ? `<div class="section-title" style="margin-top:1rem"><h3>Past and cancelled</h3><span>${past.length}</span></div>${past.slice(0, 8).map((p) => popupCard(p, 0, { owner: m.id })).join("")}` : ""}
  </main>`;
}

function viewPopupForm() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const editing = ui.params.id ? popupById(ui.params.id) : null;
  if (editing && editing.createdBy !== m.id) return viewCreatorPopups();
  const f = ui.form;
  const vs = venuesFor(m.id);
  const venueSel = f.venue || (editing && editing.venue) || ui.params.venue || (vs[0] && vs[0].id);
  const t = todayISO();
  const y = new Date().getFullYear();
  const yr = { minYear: y, maxYear: y + 1 };
  const start = editing ? editing.startDate : addDays(t, 3);
  const end = editing ? editing.endDate : start;
  const resHere = editing ? data.reservations.filter((r) => r.popupId === editing.id && r.makerId === m.id && r.status === "reserved").length : 0;
  return `${topbar(editing ? "Edit pop-up" : "Post a pop-up", { back: true, sub: m.verified ? "Goes on the shopper map when you publish" : "Goes public once you're verified" })}
  <main class="screen">
    ${errorBox()}
    ${editing && resHere ? `<div class="owner-note">${resHere} ${resHere === 1 ? "shopper has" : "shoppers have"} reserved pieces for this pop-up. They'll be notified of changes, and reservations on days you remove will be cancelled.</div>` : ""}
    <form id="popupForm" novalidate>
      <div class="form-group"><span class="group-title">About the pop-up</span>
        <div class="field"><label for="ppTitle">Pop-up name</label><input id="ppTitle" name="title" maxlength="50" placeholder="e.g. Crochet Picnic Pop-up" value="${esc(f.title != null ? f.title : editing ? editing.title : "")}" required /></div>
        <div class="field"><label for="ppDesc">Short description <span class="opt">(optional)</span></label><textarea id="ppDesc" name="desc" rows="2" maxlength="160" placeholder="What will you bring?">${esc(f.desc != null ? f.desc : editing ? editing.desc || "" : "")}</textarea></div>
      </div>
      <div class="form-group"><span class="group-title">Where</span>
        <div class="field"><label for="ppVenue">Public place</label><select id="ppVenue" name="venue">
          ${vs.map((v) => `<option value="${v.id}" ${venueSel === v.id ? "selected" : ""}>${esc(v.name)}${v.status !== "approved" ? " (in review)" : ""}</option>`).join("")}</select></div>
        <button type="button" class="link-btn sm" data-action="new-venue">＋ Can't find it? Add a new public place</button>
        <p class="safety" style="margin-top:0.6rem">🛡️ Only public places can be used. Your home address is never shown.</p>
      </div>
      <div class="form-group"><span class="group-title">When</span>
        ${calendarField({ mode: "range", a: "st", b: "en", start, end, min: editing && editing.startDate < todayISO() ? editing.startDate : todayISO(), max: addDays(todayISO(), 365), label: "Pop-up dates" })}
        <div class="time-row">
          <div><span class="lbl">Opens</span>${timeParts("op", editing ? editing.start : "15:00", "Opening time")}</div>
          <div><span class="lbl">Closes</span>${timeParts("cl", editing ? editing.end : "19:00", "Closing time")}</div>
        </div>
        <small class="hint">Same hours every day of the pop-up.</small>
      </div>
      <p class="pay-note">🔔 ${m.verified ? `Your ${followersOf(m.id).length} followers get an alert when it's on the map.` : "Followers get alerts once your shop is verified."} Posting is free on every plan.</p>
      <button class="btn btn-primary btn-block" type="submit">${editing ? "Save changes" : "Publish pop-up"}</button>
    </form>
  </main>`;
}

function viewVenueForm() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const f = ui.form;
  return `${topbar("Add a public place", { back: true, sub: "Checked by the StyleSync team" })}
  <main class="screen">
    ${errorBox()}
    <form id="venueForm" novalidate>
      <div class="form-group"><span class="group-title">The place</span>
        <div class="field"><label for="vnName">Place name</label><input id="vnName" name="name" maxlength="60" placeholder="e.g. Canelar Barter Hall" value="${esc(f.name || "")}" required /></div>
        <div class="field"><label for="vnType">Type of place</label><select id="vnType" name="type">${VENUE_TYPES.map((t) => `<option ${f.type === t ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
      </div>
      <div class="form-group"><span class="group-title">Address</span>
        <div class="field"><label for="vnStreet">Street and building</label><input id="vnStreet" name="street" maxlength="80" placeholder="e.g. 12 Mayor Jaldon Street" value="${esc(f.street || "")}" required /></div>
        <div class="field"><label for="vnBrgy">Barangay</label><select id="vnBrgy" name="barangay">${AREAS.map((a) => `<option ${f.barangay === a ? "selected" : ""}>${esc(a)}</option>`).join("")}</select></div>
        <div class="field"><label>City</label><input value="Zamboanga City" disabled /></div>
        <div class="field"><label for="vnLand">Landmark <span class="opt">(optional)</span></label><input id="vnLand" name="landmark" maxlength="60" placeholder="e.g. Beside the barangay hall" value="${esc(f.landmark || "")}" /></div>
      </div>
      <div class="form-group"><span class="group-title">Pin it on the map</span>
        <p class="hint" style="margin:0 0 0.5rem">Tap the map where the place is. Grey dots are places already listed.</p>
        <div class="map-wrap pick">${pickMapSVG(f.lat, f.lng)}</div>
        <input type="hidden" name="lat" value="${esc(f.lat || "")}" /><input type="hidden" name="lng" value="${esc(f.lng || "")}" />
        <small class="hint">${f.lat ? "📍 Pin placed. Tap again to move it." : "No pin yet."}</small>
      </div>
      <label class="check-row"><input type="checkbox" name="public" ${f.public ? "checked" : ""}/> <span>This is a public place open to anyone (not a private home or a home address).</span></label>
      <button class="btn btn-primary btn-block" type="submit">Add this place</button>
    </form>
    <p class="note-sm">You can use the place for your pop-up right away. Pop-ups there go on the shopper map after the team confirms it's a public place.</p>
  </main>`;
}

function viewCreatorJoin() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const list = everyPopup().filter((p) => p.status === "active" && !isOver(p) && !p.makers.includes(m.id) && venue(p.venue) && venue(p.venue).status === "approved")
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  return `${topbar("Join an event", { back: true, sub: "Bazaars and pop-ups other makers posted" })}
  <main class="screen">
    <p class="note-sm" style="margin-top:0">Joining adds your shop to the event's maker list, so shoppers can reserve your pieces for pickup there.</p>
    ${list.length ? list.map((p) => `<div class="join-card">
      ${popupCard(p)}
      <button class="btn btn-primary btn-block" data-action="join-event" data-id="${p.id}">Join this event</button>
    </div>`).join("") : `<div class="empty"><span class="ei">🗓️</span>No other upcoming events to join right now.</div>`}
  </main>`;
}

function viewPopupCancel() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const p = popupById(ui.params.id);
  if (!p) return viewCreatorPopups();
  const leaving = p.createdBy !== m.id;
  const affected = data.reservations.filter((r) => r.popupId === p.id && r.makerId === m.id && r.status === "reserved");
  const others = !leaving ? data.reservations.filter((r) => r.popupId === p.id && r.makerId !== m.id && r.status === "reserved").length : 0;
  return `${topbar(leaving ? "Leave event" : "Cancel pop-up", { back: true })}
  <main class="screen">
    <div class="danger-card">
      <strong>${leaving ? `Leave ${esc(p.title)}?` : `Cancel ${esc(p.title)}?`}</strong>
      <span>${affected.length ? `${affected.length} active ${affected.length === 1 ? "reservation" : "reservations"} for your pieces will be cancelled, the pieces go back in stock, and the ${affected.length === 1 ? "shopper is" : "shoppers are"} notified.` : "No shoppers have reserved your pieces for this one."}
      ${others ? ` ${others} other ${others === 1 ? "reservation" : "reservations"} with joined makers will also be cancelled.` : ""}</span>
    </div>
    ${errorBox()}
    <form id="cancelForm" novalidate>
      <div class="field"><label for="cnReason">Reason shoppers will see <span class="opt">(optional)</span></label><input id="cnReason" name="reason" maxlength="80" placeholder="e.g. Rain, rescheduling to next week" value="${esc(ui.form.reason || "")}" /></div>
      <button class="btn btn-danger btn-block" type="submit">${leaving ? "Leave event" : "Cancel pop-up"}</button>
    </form>
  </main>`;
}

function viewCreatorPieces() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const its = itemsOf(m.id);
  const cap = LIMITS.pieces(m);
  const full = its.length >= cap;
  return `${topbar("Your pieces", { sub: "Stock is tracked per size on every plan" })}
  <main class="screen">
    <button class="btn btn-primary btn-block" data-action="${full ? "need-pro-pieces" : "go"}" data-view="piece-form">＋ Add a piece</button>
    ${isPro(m) ? "" : `<div class="cap-bar"><span>${its.length} of ${cap} pieces on Basic</span><div><i style="width:${Math.min(100, (its.length / cap) * 100)}%"></i></div>${full ? `<small>Your catalog is full. Remove a piece or go Pro for unlimited pieces.</small>` : ""}</div>`}
    <div class="section-title" style="margin-top:1.2rem"><h3>Catalog</h3><span>${its.length}</span></div>
    ${its.length ? its.map((it) => `<div class="piece-row">
      <div class="item-art" style="${artBg(m.color)}">${it.photos && it.photos[0] ? `<img src="${it.photos[0]}" alt="" />` : garment(it.type, m.color)}</div>
      <div class="body">
        <strong>${esc(it.name)} ${isPro(m) && m.featured === it.id ? `<span class="badge badge-pro">★ Featured</span>` : ""}</strong>
        <div class="muted small">${peso(it.price)} · ${reservedCount(it)} reserved${(data.stockWatch[it.id] || []).length ? ` · ${(data.stockWatch[it.id] || []).length} waiting for restock` : ""}</div>
        <div class="size-stock">${sizesOf(it).map((z) => `<span class="ss">${esc(z)}
          <button data-action="stock" data-item="${it.id}" data-size="${esc(z)}" data-d="-1" aria-label="One less ${esc(z)}" ${stockLeft(it, z) ? "" : "disabled"}>−</button>
          <b>${stockLeft(it, z)}</b>
          <button data-action="stock" data-item="${it.id}" data-size="${esc(z)}" data-d="1" aria-label="One more ${esc(z)}">+</button></span>`).join("")}</div>
      </div>
      <button class="icon-btn" data-action="edit-piece" data-item="${it.id}" aria-label="Edit ${esc(it.name)}">✎</button>
    </div>`).join("") : `<p class="empty">Add your first piece so shoppers can reserve it.</p>`}
    <p class="note-sm">The numbers are what's still available. Reserved pieces are already taken out, and go back in if a reservation is cancelled or the shopper doesn't come. Shoppers waiting for a sold-out piece get an alert when you add stock.</p>
  </main>`;
}

function viewPieceForm() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const it = ui.params.item ? item(m.id, ui.params.item) : null;
  const f = ui.form;
  const sz = f.sizes || (it ? sizesOf(it) : []);
  const val = (k, d) => esc(f[k] != null ? f[k] : d != null ? d : "");
  const reservedHere = it ? reservedCount(it) : 0;
  return `${topbar(it ? "Edit piece" : "Add a piece", { back: true })}
  <main class="screen">
    ${errorBox()}
    <form id="pieceForm" novalidate>
      ${piecePhotos(m, it)}
      <div class="form-group"><span class="group-title">The piece</span>
        <div class="field"><label for="pcName">Name</label><input id="pcName" name="name" maxlength="40" placeholder="e.g. Crochet tube top" value="${val("name", it && it.name)}" required /></div>
        <div class="field"><label for="pcType">Type</label><select id="pcType" name="type">${ITEM_TYPES.map(([v, l]) => `<option value="${v}" ${(f.type || (it && it.type)) === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="field"><label for="pcPrice">Price (₱)</label><input id="pcPrice" name="price" type="number" inputmode="numeric" min="50" max="20000" step="10" value="${val("price", it && it.price)}" required /></div>
        <div class="field"><label for="pcDesc">Details <span class="opt">(optional)</span></label><textarea id="pcDesc" name="desc" rows="2" maxlength="140" placeholder="Material, fit, care">${val("desc", it && it.desc)}</textarea></div>
      </div>
      <div class="form-group"><span class="group-title">Sizes and stock</span>
        <span class="lbl">Tap the sizes you have</span>
        <div class="size-row">${SIZES.map((z) => `<button type="button" class="size ${sz.includes(z) ? "on" : ""}" data-action="pick-size" data-size="${z}">${z}</button>`).join("")}</div>
        ${sz.length ? `<div class="stock-grid">${SIZES.filter((z) => sz.includes(z)).map((z) => `<div class="field"><label for="st_${z.replace(" ", "_")}">${z} in stock</label>
          <input id="st_${z.replace(" ", "_")}" name="st_${z}" type="number" inputmode="numeric" min="0" max="200" value="${val("st_" + z, it && it.stock[z] != null ? it.stock[z] : 1)}" /></div>`).join("")}</div>` : ""}
        <small class="hint">Count only pieces you still have. ${reservedHere ? `${reservedHere} already reserved ${reservedHere === 1 ? "is" : "are"} not included.` : ""}</small>
      </div>
      <button class="btn btn-primary btn-block" type="submit">${it ? "Save changes" : "Add to my shop"}</button>
    </form>
    ${it ? `<div class="danger-zone">
      ${isPro(m) ? `<button class="btn btn-outline btn-block" data-action="feature-piece" data-item="${it.id}">${m.featured === it.id ? "★ Featured · Remove feature" : "★ Feature this piece on my shop page"}</button>` : ""}
      ${isPro(m) ? `<button class="btn btn-outline btn-block" data-action="restock-alert" data-item="${it.id}" ${totalStock(it) ? "" : "disabled"}>🔔 Tell followers it's back in stock</button>` : ""}
      <button class="link-btn danger" data-action="delete-piece" data-item="${it.id}">Delete this piece</button>
    </div>` : ""}
  </main>`;
}

// ----- Pro -----
function proStats(m) {
  const res = data.reservations.filter((r) => r.makerId === m.id);
  const picked = res.filter((r) => r.status === "picked");
  const noshow = res.filter((r) => r.status === "noshow");
  const closed = picked.length + noshow.length;
  const earnings = picked.reduce((n, r) => { const it = item(m.id, r.itemId); return n + (it ? it.price : 0); }, 0);
  const counts = {};
  res.filter((r) => r.status !== "cancelled" && r.status !== "maker-cancelled").forEach((r) => { counts[r.itemId] = (counts[r.itemId] || 0) + 1; });
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, n]) => ({ it: item(m.id, id), n })).filter((x) => x.it);
  const fs = followersOf(m.id);
  const areas = {};
  fs.forEach((a) => { areas[a.area] = (areas[a.area] || 0) + 1; });
  return { views: data.views[m.id] || 0, total: res.length, picked: picked.length, noshow: noshow.length,
    rate: closed ? Math.round((picked.length / closed) * 100) : null, earnings, best,
    areas: Object.entries(areas).sort((a, b) => b[1] - a[1]).slice(0, 3) };
}

function viewCreatorPro() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const pro = isPro(m);
  const st = proStats(m);
  const newReq = data.requests.filter((q) => q.makerId === m.id && q.status === "new").length;
  const row = (label, basic, pr) => `<tr><td>${label}</td><td>${basic === true ? "✓" : basic === false ? "—" : basic}</td><td>${pr === true ? "✓" : pr}</td></tr>`;
  const tool = (icon, title, text, view, badge) => `<button class="tool-row" data-action="${pro ? "go" : "need-pro"}" data-view="${view}"><span class="ii">${icon}</span><span><strong>${title}${badge ? ` <span class="count-pill">${badge}</span>` : ""}</strong><small>${text}</small></span><span class="chev">${pro ? "›" : "🔒"}</span></button>`;
  return `${topbar("StyleSync Pro", { sub: "More ways to sell. Never paid ranking." })}
  <main class="screen">
    <div class="pro-card">
      <span class="badge badge-pro" style="background:rgba(255,255,255,0.18)">FOR CREATORS</span>
      <h3>Take custom orders, grow your catalog, reach every follower.</h3>
      <div class="pp">₱149<span>/month</span></div>
      <p class="pro-sub">Basic stays free with everything you need to sell at pop-ups. Pro is for creators who are growing.</p>
      <button class="btn ${pro ? "btn-ghost" : "btn-light"} btn-block" data-action="toggle-pro">${pro ? "✓ Pro active (demo) · Turn off" : "Try Pro (demo, no payment)"}</button>
    </div>

    <div class="section-title" style="margin-top:1.2rem"><h3>Pro tools</h3>${pro ? "" : `<span class="badge badge-pro">PRO</span>`}</div>
    ${tool("✂️", "Made-to-order requests", "Shoppers send their size, color and idea. You reply with a price and ready date.", "requests", newReq)}
    ${tool("📣", "Announcements and drops", "Post a new collection or news. Every follower gets a notification.", "post-form")}
    ${tool("📋", "Pop-up day pick list", "Every reservation by pop-up and day. Print it or export as CSV.", "picklist")}
    <button class="tool-row" data-action="go" data-view="stores"><span class="ii">🏬</span><span><strong>Store locations</strong><small>Basic: 1 store. Pro: up to 5 branches, each with hours and directions.</small></span><span class="chev">›</span></button>

    <div class="section-title" style="margin-top:1rem"><h3>Shop insights</h3>${pro ? "" : `<span class="badge badge-pro">PRO</span>`}</div>
    <div class="${pro ? "" : "locked blur"}">
      <div class="insight-grid">
        <div><b>${st.views}</b><span>Shop page views</span></div>
        <div><b>${st.total}</b><span>Reservations</span></div>
        <div><b>${st.rate == null ? "—" : st.rate + "%"}</b><span>Picked up (vs. no-shows)</span></div>
        <div><b>${peso(st.earnings)}</b><span>Earned from pickups</span></div>
      </div>
      <div class="info-grid" style="margin-top:0.6rem">
        <div class="info-row"><span class="ii">🔥</span><div><strong>Most reserved</strong><small>${st.best.length ? st.best.map((b) => `${esc(b.it.name)} (${b.n})`).join(" · ") : "No reservations yet"}</small></div></div>
        <div class="info-row"><span class="ii">📍</span><div><strong>Where your followers are</strong><small>${st.areas.length ? st.areas.map(([a, n]) => `${esc(a)} (${n})`).join(" · ") : "No followers yet"}</small></div></div>
      </div>
    </div>

    <div class="section-title" style="margin-top:1.2rem"><h3>Compare plans</h3></div>
    <table class="plan-table">
      <thead><tr><th></th><th>Basic<br/><small>Free</small></th><th>Pro<br/><small>₱149/mo</small></th></tr></thead>
      <tbody>
        ${row("Verified shop profile and contact link", true, true)}
        ${row("Post and join pop-ups", "No limit", "No limit")}
        ${row("Pieces in your catalog", "15", "Unlimited")}
        ${row("Photos per piece", "1", "Up to 5")}
        ${row("Store locations with directions", "1", "Up to 5")}
        ${row("Stock per size, reservations, pickup codes", true, true)}
        ${row("Back-in-stock alerts for shoppers", true, true)}
        ${row("Made-to-order requests", false, true)}
        ${row("Announcements and drops to followers", false, true)}
        ${row("Pick list with CSV export", false, true)}
        ${row("Shop insights and earnings", false, true)}
        ${row("Featured piece and follower insights", false, true)}
        ${row("Place on the shopper map", "Same", "Same")}
      </tbody>
    </table>
    <p class="note-sm">If you go back to Basic, nothing is deleted. You just can't add more than the Basic limits until you're under them.</p>
  </main>`;
}

function picklistRows(m) {
  return data.reservations.filter((r) => r.makerId === m.id && activeRes(r))
    .sort((a, b) => (a.pickupDate + a.popupId).localeCompare(b.pickupDate + b.popupId))
    .map((r) => { const it = item(m.id, r.itemId), p = popupById(r.popupId); return { r, it, p }; });
}
function viewPicklist() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  if (!isPro(m)) return viewCreatorPro();
  const rows = picklistRows(m);
  const groups = {};
  rows.forEach((x) => { const k = x.r.pickupDate + "|" + x.r.popupId; (groups[k] = groups[k] || []).push(x); });
  return `${topbar("Pick list", { back: true, sub: "What to bring, and who's coming" })}
  <main class="screen">
    <div class="two-btn"><button class="btn btn-outline" data-action="export-csv">⬇ Export CSV</button><button class="btn btn-outline" data-action="print">🖨 Print</button></div>
    ${rows.length ? Object.entries(groups).map(([k, list]) => {
      const [d] = k.split("|"); const p = list[0].p;
      const bring = {};
      list.forEach(({ it, r }) => { if (it) { const key = it.name + " · " + r.size; bring[key] = (bring[key] || 0) + 1; } });
      return `<div class="pick-group"><div class="day-head">${fmtDay(d)} · ${esc(p ? p.title : "Pop-up")}</div>
        <div class="bring"><strong>Bring:</strong> ${Object.entries(bring).map(([n, c]) => `${esc(n)} ×${c}`).join(", ")}</div>
        <table class="pick-table"><thead><tr><th>Code</th><th>Shopper</th><th>Piece</th><th>Size</th><th>Price</th></tr></thead>
        <tbody>${list.map(({ r, it }) => `<tr><td>${r.code}</td><td>${esc(r.name)}</td><td>${esc(it ? it.name : "Removed")}</td><td>${esc(r.size)}</td><td>${it ? peso(it.price) : ""}</td></tr>`).join("")}</tbody></table></div>`;
    }).join("") : `<div class="empty"><span class="ei">📋</span>No active reservations to pick.</div>`}
  </main>`;
}
function exportCSV() {
  const m = creatorGuard();
  const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const lines = [["Pickup date", "Pop-up", "Code", "Shopper", "Piece", "Size", "Price (PHP)", "Status"].map(q).join(",")];
  picklistRows(m).forEach(({ r, it, p }) => lines.push([r.pickupDate, p ? p.title : "", r.code, r.name, it ? it.name : "", r.size, it ? it.price : "", RES_LABEL[resState(r)]].map(q).join(",")));
  const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${m.name.replace(/[^\w]+/g, "-")}-pick-list-${todayISO()}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ----- Piece photos (Basic 1, Pro up to 5) -----
function piecePhotos(m, it) {
  const photos = ui.form.photos || (it && it.photos) || [];
  const cap = LIMITS.photos(m);
  return `<div class="form-group"><span class="group-title">Photos</span>
    <div class="photo-strip">
      ${photos.map((ph, i) => `<div class="ph"><img src="${ph}" alt="" /><button type="button" data-action="remove-piece-photo" data-i="${i}" aria-label="Remove photo ${i + 1}">✕</button>${i === 0 ? `<span>Cover</span>` : ""}</div>`).join("")}
      ${photos.length < cap ? `<label class="ph add">＋<small>Add photo</small><input type="file" accept="image/png, image/jpeg, image/webp" data-action="piece-photo" hidden /></label>` : ""}
    </div>
    <small class="hint">${photos.length} of ${cap} ${cap === 1 ? "photo" : "photos"}. ${isPro(m) ? "The first photo is the cover." : "Pro lets you add up to 5 photos per piece."}</small>
  </div>`;
}

// ----- Store locations -----
function viewStores() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const list = storesOf(m, true);
  const cap = LIMITS.stores(m);
  return `${topbar("Store locations", { back: true, sub: isPro(m) ? `Up to ${cap} branches on Pro` : "1 store on Basic, up to 5 on Pro" })}
  <main class="screen">
    <p class="note-sm" style="margin-top:0;text-align:left">Add a store only if it's open to the public. Home-based makers can skip this and sell at pop-ups. Shoppers see the address, hours and directions.</p>
    ${list.map((st) => `<div class="store-card">
      <div class="st-top"><strong>🏬 ${esc(st.name)}</strong>${st.status !== "approved" ? `<span class="badge badge-wait">In review</span>` : `<span class="badge badge-verified">Live</span>`}</div>
      <div class="muted small">${esc(venueAddress(st))}${st.landmark ? " · " + esc(st.landmark) : ""}</div>
      <div class="muted small">🕒 ${fmtDays(st.days)}, ${fmtTime(st.open)}–${fmtTime(st.close)}</div>
      <div class="two-btn"><button class="btn btn-outline" data-action="go" data-view="store-form" data-id="${st.id}">✎ Edit</button><button class="btn btn-outline danger-text" data-action="delete-store" data-id="${st.id}">Remove</button></div>
    </div>`).join("") || `<p class="empty">No store yet.</p>`}
    ${list.length < cap ? `<button class="btn btn-primary btn-block" data-action="go" data-view="store-form">＋ Add ${list.length ? "a branch" : "your store"}</button>`
      : `<button class="btn btn-outline btn-block" data-action="need-pro-stores">＋ Add another branch ${isPro(m) ? "(limit reached)" : "(Pro)"}</button>`}
  </main>`;
}

function viewStoreForm() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  const st = ui.params.id ? (m.stores || []).find((x) => x.id === ui.params.id) : null;
  const f = ui.form;
  const val = (k, d) => esc(f[k] != null ? f[k] : d != null ? d : "");
  const days = f.days || (st ? st.days : [1, 2, 3, 4, 5, 6]);
  const lat = f.lat != null ? f.lat : st ? st.lat : "", lng = f.lng != null ? f.lng : st ? st.lng : "";
  return `${topbar(st ? "Edit store" : "Add a store", { back: true, sub: "Checked by the StyleSync team" })}
  <main class="screen">
    ${errorBox()}
    <form id="storeForm" novalidate>
      <div class="form-group"><span class="group-title">Store</span>
        <div class="field"><label for="soName">Store name</label><input id="soName" name="name" maxlength="50" placeholder="e.g. ${esc(m.name)} Main Store" value="${val("name", st && st.name)}" required /></div>
      </div>
      <div class="form-group"><span class="group-title">Address</span>
        <div class="field"><label for="soStreet">Street and building</label><input id="soStreet" name="street" maxlength="80" value="${val("street", st && st.street)}" required /></div>
        <div class="field"><label for="soBrgy">Barangay</label><select id="soBrgy" name="barangay">${AREAS.map((a) => `<option ${(f.barangay || (st && st.barangay) || m.area) === a ? "selected" : ""}>${esc(a)}</option>`).join("")}</select></div>
        <div class="field"><label>City</label><input value="Zamboanga City" disabled /></div>
        <div class="field"><label for="soLand">Landmark <span class="opt">(optional)</span></label><input id="soLand" name="landmark" maxlength="60" value="${val("landmark", st && st.landmark)}" /></div>
      </div>
      <div class="form-group"><span class="group-title">Pin it on the map</span>
        <div class="map-wrap pick">${pickMapSVG(lat, lng)}</div>
        <input type="hidden" name="lat" value="${esc(lat)}" /><input type="hidden" name="lng" value="${esc(lng)}" />
        <small class="hint">${lat ? "📍 Pin placed. Tap again to move it." : "Tap the map where your store is."}</small>
      </div>
      <div class="form-group"><span class="group-title">Opening hours</span>
        <span class="lbl">Open on</span>
        <div class="size-row">${DAY_ORDER.map((d) => `<button type="button" class="size ${days.includes(d) ? "on" : ""}" data-action="store-day" data-day="${d}">${WEEK[d]}</button>`).join("")}</div>
        <span class="lbl" style="margin-top:0.6rem">Opens</span>${timeParts("so", st ? st.open : "09:00", "Opening time")}
        <span class="lbl">Closes</span>${timeParts("sc", st ? st.close : "18:00", "Closing time")}
      </div>
      <label class="check-row"><input type="checkbox" name="public" ${f.public || (st && f.public == null) ? "checked" : ""}/> <span>This store is open to the public. It is not my home address.</span></label>
      <button class="btn btn-primary btn-block" type="submit">${st ? "Save store" : "Add store"}</button>
    </form>
  </main>`;
}

// ----- Made-to-order requests (Pro creators) -----
function viewRequestForm() {
  const m = maker(ui.params.maker);
  if (!m || !isPro(m) || !m.customOrders) return viewExplore();
  if (role() !== "shopper") return viewLogin();
  const base = ui.params.item ? item(m.id, ui.params.item) : null;
  const f = ui.form;
  const val = (k, d) => esc(f[k] != null ? f[k] : d != null ? d : "");
  const y = new Date().getFullYear();
  const stores = storesOf(m);
  return `${topbar("Custom request", { back: true, sub: esc(m.name) })}
  <main class="screen">
    <div class="owner-note">✂️ ${esc(m.name)} will reply with a price and ready date. Nothing is charged; you pay at pickup if you accept.</div>
    ${errorBox()}
    <form id="requestForm" novalidate>
      <div class="form-group"><span class="group-title">What you'd like</span>
        ${base ? `<div class="based-on">${garment(base.type, m.color)}<span>Based on <strong>${esc(base.name)}</strong> (${peso(base.price)})</span></div>` : ""}
        <div class="field"><label for="rqType">Type of piece</label><select id="rqType" name="type">${ITEM_TYPES.map(([v, l]) => `<option value="${v}" ${(f.type || (base && base.type)) === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="field"><label for="rqSize">Size</label><select id="rqSize" name="size">${[...SIZES, "Custom measurements"].map((z) => `<option ${f.size === z ? "selected" : ""}>${z}</option>`).join("")}</select></div>
        <div class="field"><label for="rqColor">Colors and materials</label><input id="rqColor" name="color" maxlength="80" placeholder="e.g. Cream yarn with brown trim" value="${val("color")}" required /></div>
        <div class="field"><label for="rqNotes">Describe your idea</label><textarea id="rqNotes" name="notes" rows="3" maxlength="300" placeholder="Length, fit, measurements, details, what it's for…" required>${val("notes")}</textarea></div>
        <div class="field"><label for="rqBudget">Your budget in ₱ <span class="opt">(optional)</span></label><input id="rqBudget" name="budget" type="number" inputmode="numeric" min="50" max="50000" step="10" value="${val("budget")}" /></div>
      </div>
      <div class="form-group"><span class="group-title">When and where</span>
        <span class="lbl">Needed by</span>
        ${calendarField({ mode: "single", a: "nb", start: addDays(todayISO(), 14), min: addDays(todayISO(), 3), max: addDays(todayISO(), 365), label: "Needed by", quick: [[7, "In 1 week"], [14, "In 2 weeks"], [30, "In a month"]] })}
        <div class="field"><label for="rqPick">Pickup</label><select id="rqPick" name="pickup">
          <option value="popup" ${f.pickup === "popup" ? "selected" : ""}>At one of their pop-ups</option>
          ${stores.length ? `<option value="store" ${f.pickup === "store" ? "selected" : ""}>At their store (${esc(stores[0].name)})</option>` : ""}
        </select></div>
      </div>
      <button class="btn btn-primary btn-block" type="submit">Send request</button>
    </form>
  </main>`;
}

function viewRequests() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  if (!isPro(m)) return viewCreatorPro();
  const reqs = data.requests.filter((q) => q.makerId === m.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const group = (title, sts) => { const l = reqs.filter((q) => sts.includes(q.status)); return l.length ? `<div class="section-title" style="margin-top:0.9rem"><h3>${title}</h3><span>${l.length}</span></div>${l.map(requestRow).join("")}` : ""; };
  return `${topbar("Custom orders", { back: true, sub: "Made-to-order requests" })}
  <main class="screen">
    <label class="switch-row"><span><strong>Accept custom requests</strong><small>Shows a "Request a custom piece" button on your shop page.</small></span>
      <input type="checkbox" data-action="toggle-custom" ${m.customOrders ? "checked" : ""} /></label>
    ${reqs.length ? group("New: send a quote", ["new"]) + group("Waiting for shopper", ["quoted"]) + group("Accepted: make it", ["accepted"]) + group("Closed", ["done", "declined", "rejected", "cancelled"])
      : `<div class="empty"><span class="ei">✂️</span>No custom requests yet.</div>`}
  </main>`;
}

function viewRequest() {
  const q = data.requests.find((x) => x.id === ui.params.id);
  if (!q) return role() === "creator" ? viewRequests() : viewReservations();
  const m = maker(q.makerId), sh = account(q.shopperId);
  const forCreator = myMakerId() === q.makerId;
  const base = q.basedOn && item(q.makerId, q.basedOn);
  const f = ui.form;
  const y = new Date().getFullYear();
  let actions = "";
  if (forCreator && q.status === "new") {
    actions = `${errorBox()}<form id="quoteForm" novalidate><div class="form-group"><span class="group-title">Send a quote</span>
      <div class="field"><label for="qtPrice">Price (₱)</label><input id="qtPrice" name="price" type="number" inputmode="numeric" min="50" max="50000" step="10" value="${esc(f.price || q.budget || "")}" required /></div>
      <span class="lbl">Ready on</span>${calendarField({ mode: "single", a: "rd", start: addDays(todayISO(), 7), min: todayISO(), max: addDays(todayISO(), 365), label: "Ready date", quick: [[3, "In 3 days"], [7, "In 1 week"], [14, "In 2 weeks"]] })}
      <div class="field"><label for="qtNote">Note to the shopper <span class="opt">(optional)</span></label><input id="qtNote" name="note" maxlength="140" value="${esc(f.note || "")}" /></div>
      <button class="btn btn-primary btn-block" type="submit">Send quote</button></div></form>
      <button class="btn btn-outline btn-block danger-text" data-action="decline-request" data-id="${q.id}">Decline this request</button>`;
  } else if (forCreator && q.status === "accepted") {
    actions = `<button class="btn btn-primary btn-block" data-action="complete-request" data-id="${q.id}">Picked up and paid</button>`;
  } else if (!forCreator && q.status === "quoted") {
    actions = `<div class="two-btn"><button class="btn btn-primary" data-action="accept-quote" data-id="${q.id}">Accept ${peso(q.quote.price)}</button><button class="btn btn-outline" data-action="reject-quote" data-id="${q.id}">Decline</button></div>`;
  } else if (!forCreator && q.status === "new") {
    actions = `<button class="btn btn-outline btn-block" data-action="cancel-request" data-id="${q.id}">Cancel request</button>`;
  }
  return `${topbar("Custom request", { back: true, sub: forCreator ? "From " + esc(sh ? sh.name : "a shopper") : esc(m.name) })}
  <main class="screen">
    <div class="req-status"><span class="status req-${q.status}">${REQ_LABEL[q.status]}</span><small>Sent ${fmtDay(q.createdAt)}</small></div>
    ${forCreator && sh ? `<button class="maker-row" data-action="open-user" data-id="${sh.id}">${personAvatar(sh)}<div class="body"><strong>${esc(sh.name)}</strong><span>${esc(sh.area)} · tap to see profile</span></div><span class="chev">›</span></button>`
      : `<button class="maker-row" data-action="open-maker" data-id="${m.id}">${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong><span>${esc(m.style)}</span></div><span class="chev">›</span></button>`}
    <div class="info-grid">
      <div class="info-row"><span class="ii">👕</span><div><strong>${esc(typeLabel(q.type))} · ${esc(q.size)}</strong><small>${base ? "Based on " + esc(base.name) : "New design"}</small></div></div>
      <div class="info-row"><span class="ii">🎨</span><div><strong>${esc(q.color)}</strong><small>${esc(q.notes)}</small></div></div>
      <div class="info-row"><span class="ii">📅</span><div><strong>Needed by ${fmtDay(q.neededBy)}</strong><small>Pickup ${q.pickup === "store" ? "at the store" : "at a pop-up"}${q.budget ? " · budget " + peso(q.budget) : ""}</small></div></div>
      ${q.quote ? `<div class="info-row quote"><span class="ii">💬</span><div><strong>Quote: ${peso(q.quote.price)}, ready ${fmtDay(q.quote.readyDate)}</strong><small>${esc(q.quote.note || "")}</small></div></div>` : ""}
      ${q.reason ? `<div class="info-row"><span class="ii">ℹ️</span><div><strong>Reason</strong><small>${esc(q.reason)}</small></div></div>` : ""}
    </div>
    ${sh && ["new", "quoted", "accepted"].includes(q.status) ? `<button class="btn btn-ghost btn-block chat-cta" data-action="open-chat" data-maker="${q.makerId}" data-shopper="${q.shopperId}" data-kind="request" data-ref="${q.id}">💬 Message ${esc(forCreator ? sh.first || sh.name : m.name)} to clarify details</button>` : ""}
    <div style="margin-top:0.9rem">${actions}</div>
    <p class="note-sm">No payment happens in the app. The shopper pays the maker at pickup, by GCash or cash.</p>
  </main>`;
}

// ----- Announcements and drops (Pro) -----
function viewPostForm() {
  const m = creatorGuard();
  if (!m) return viewLogin();
  if (!isPro(m)) return viewCreatorPro();
  const f = ui.form;
  const ups = popupsForMaker(m.id).filter(isUpcoming);
  const fs = followersOf(m.id).length;
  return `${topbar("New announcement", { back: true, sub: `Goes to your ${fs} ${fs === 1 ? "follower" : "followers"}` })}
  <main class="screen">
    ${errorBox()}
    <form id="postForm" novalidate>
      <div class="field"><label for="poKind">Type</label><select id="poKind" name="kind">${["New drop", "Restock", "News", "Sale"].map((k) => `<option ${f.kind === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
      <div class="field"><label for="poTitle">Headline</label><input id="poTitle" name="title" maxlength="60" placeholder="e.g. Summer crochet tops are here" value="${esc(f.title || "")}" required /></div>
      <div class="field"><label for="poText">Message</label><textarea id="poText" name="text" rows="3" maxlength="240" data-count="poCount" required>${esc(f.text || "")}</textarea><small class="hint right"><span id="poCount">${(f.text || "").length}</span>/240</small></div>
      <div class="field"><label for="poPop">Link a pop-up <span class="opt">(optional)</span></label><select id="poPop" name="popup"><option value="">None</option>${ups.map((p) => `<option value="${p.id}" ${f.popup === p.id ? "selected" : ""}>${esc(p.title)} · ${fmtRange(p.startDate, p.endDate)}</option>`).join("")}</select></div>
      <button class="btn btn-primary btn-block" type="submit">Post to followers</button>
    </form>
    ${(m.posts || []).length ? `<div class="section-title" style="margin-top:1.2rem"><h3>Your posts</h3><span>${m.posts.length}</span></div>${m.posts.slice().sort((a, b) => b.at.localeCompare(a.at)).map((po) => postCard(m, po, false) + `<button class="link-btn sm danger" data-action="delete-post" data-id="${po.id}">Delete post</button>`).join("")}` : ""}
    <p class="note-sm">Up to 3 announcements a day, so followers aren't spammed.</p>
  </main>`;
}
function captureForm() {
  const form = $app.querySelector("form");
  if (!form) return;
  const fd = new FormData(form);
  for (const [k, v] of fd.entries()) ui.form[k] = v;
  form.querySelectorAll('input[type="checkbox"]').forEach((c) => { ui.form[c.name] = c.checked; });
}
function fail(msg, field) {
  captureForm();
  ui.error = msg;
  ui.errorField = field || null;
  render(true);
  if (field) {
    const el = $app.querySelector(`form [name="${field}"]`);
    if (el) { el.classList.add("invalid"); if (el.type !== "hidden") el.focus(); (el.closest(".cal") || el).scrollIntoView({ block: "center" }); }
  }
}
function pwScore(pw) {
  let n = 0;
  if (pw.length >= 8) n++;
  if (pw.length >= 12) n++;
  if (/[a-z]/i.test(pw) && /\d/.test(pw)) n++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) n++;
  if (/[^a-z0-9]/i.test(pw)) n++;
  return pw.length < 8 || !(/[a-z]/i.test(pw) && /\d/.test(pw)) ? Math.min(n, 1) : n;
}
function updateMeter(id) {
  const inp = document.getElementById(id), bar = document.getElementById(id + "Bar"), hint = document.getElementById(id + "Hint");
  if (!inp || !bar) return;
  const pw = inp.value, sc = pwScore(pw);
  const lv = [["0%", "#d6d3d1", "At least 8 characters, with a letter and a number."], ["25%", "#b81d24", "Too weak: use 8+ characters with a letter and a number."],
    ["50%", "#ee6326", "Fair. Longer is stronger."], ["75%", "#c99a06", "Good. Add a symbol or mixed case for strong."], ["100%", "#1f7a4d", "Strong password."], ["100%", "#1f7a4d", "Strong password."]];
  const [w, c, t] = pw ? lv[Math.max(1, sc)] : lv[0];
  bar.style.width = w; bar.style.background = c; hint.textContent = t;
}
// Shrink an uploaded photo to a 192 px square so it fits in browser storage
function readPhoto(file, done) {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return toast("Please choose a JPG, PNG or WebP image");
  if (file.size > 5 * 1024 * 1024) return toast("That photo is over 5 MB");
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const S = 192, c = document.createElement("canvas");
    c.width = c.height = S;
    const k = Math.min(img.width, img.height);
    c.getContext("2d").drawImage(img, (img.width - k) / 2, (img.height - k) / 2, k, k, 0, 0, S, S);
    URL.revokeObjectURL(url);
    done(c.toDataURL("image/jpeg", 0.82));
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast("Couldn't read that image"); };
  img.src = url;
}
function login(acc) {
  data.session = acc.id;
  persist();
  ui.form = {}; ui.error = null; ui.errorField = null; ui.history = [];
  ui.view = homeView(); ui.params = {};
  render(true);
  toast(`Welcome, ${acc.first || acc.name.split(" ")[0]}!`);
}

// Validate first / middle / last name and birthday (sign-up and edit profile)
function checkPerson(f, r) {
  const first = cleanName(f.get("first")), middle = cleanName(f.get("middle")), last = cleanName(f.get("last"));
  if (first.length < 1) return { error: "Please enter your first name.", field: "first" };
  if (!validName(first)) return { error: "Your first name can only use letters, spaces, hyphens, apostrophes and periods.", field: "first" };
  if (middle && !validName(middle)) return { error: "Your middle name can only use letters, spaces, hyphens, apostrophes and periods.", field: "middle" };
  if (last.length < 1) return { error: "Please enter your last name.", field: "last" };
  if (!validName(last)) return { error: "Your last name can only use letters, spaces, hyphens, apostrophes and periods.", field: "last" };
  const bd = readDate(f, "dob", "date of birth");
  if (bd.error) return bd;
  const dob = bd.iso;
  const age = ageOn(dob);
  if (parseISO(dob) > new Date()) return { error: "Your birthday can't be in the future.", field: "dob_y" };
  if (age > 100) return { error: "Please check your date of birth.", field: "dob_y" };
  if (age < MIN_AGE[r]) return { error: r === "creator" ? "Creators must be 18 or older to sell on StyleSync." : "You must be 13 or older to use StyleSync.", field: "dob_y" };
  return { value: { first, middle, last, dob } };
}


// ---------- Render ----------
function render(scrollTop) {
  const views = {
    welcome: viewWelcome, login: viewLogin, signup: viewSignup, notifications: viewNotifications,
    explore: viewExplore, popup: viewPopup, maker: viewMaker, reserved: viewReserved,
    reservations: viewReservations, following: viewFollowing,
    profile: viewProfile, "edit-profile": viewEditProfile, "change-password": viewChangePassword, "delete-account": viewDeleteAccount,
    followers: viewFollowers, user: viewUser,
    "creator-home": viewCreatorHome, "creator-popups": viewCreatorPopups, "popup-form": viewPopupForm, "venue-form": viewVenueForm,
    "creator-join": viewCreatorJoin, "popup-cancel": viewPopupCancel, "creator-pieces": viewCreatorPieces, "piece-form": viewPieceForm,
    "creator-pro": viewCreatorPro, picklist: viewPicklist,
    search: viewSearch, piece: viewPiece, stores: viewStores, "store-form": viewStoreForm,
    "request-form": viewRequestForm, "google-finish": viewGoogleFinish, messages: viewMessages, chat: viewChat, requests: viewRequests, request: viewRequest, "post-form": viewPostForm
  };
  // Re-rendering the same screen keeps whatever is typed in its form
  if ($app.dataset.view === ui.view && $app.querySelector("form")) captureForm();
  $app.dataset.view = ui.view;
  const prevScreen = $app.querySelector(".screen");
  const keep = !scrollTop && prevScreen ? prevScreen.scrollTop : 0;
  const focusId = document.activeElement && document.activeElement.id;
  const selStart = document.activeElement && document.activeElement.selectionStart;

  $app.innerHTML =
    (views[ui.view] || viewWelcome)() +
    (ui.view !== "welcome" ? tabbar() : "") +
    (ui.sheet ? sheetReserve() : "") +
    (ui.gsheet ? googleSheet() : "") +
    (ui.toast ? `<div class="toast" role="status">${esc(ui.toast)}</div>` : "");

  const screen = $app.querySelector(".screen");
  if (screen) screen.scrollTop = keep;
  if (ui.errorField) { const bad = $app.querySelector(`form [name="${ui.errorField}"]`); if (bad) { bad.classList.add("invalid"); const c = bad.closest(".cal"); if (c) c.classList.add("invalid"); } }
  ["suPw", "cpNew"].forEach(updateMeter);
  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) { el.focus(); if (selStart != null && el.setSelectionRange) try { el.setSelectionRange(selStart, selStart); } catch (e) { /* not a text input */ } }
  }
}

// Ask for a second tap before anything that can't be undone
function confirmTwice(key, msg) {
  if (ui.confirmKey === key) { ui.confirmKey = null; return true; }
  ui.confirmKey = key;
  toast(msg);
  setTimeout(() => { if (ui.confirmKey === key) ui.confirmKey = null; }, 4000);
  return false;
}

// Tell followers once when a maker's pop-up becomes visible on the map
function announce(makerId, p) {
  const key = p.id + ":" + makerId;
  data.announced = data.announced || {};
  if (data.announced[key]) return;
  const vis = visiblePopups().find((x) => x.id === p.id && x.makers.includes(makerId));
  if (!vis) return;
  data.announced[key] = true;
  const m = maker(makerId);
  notify(followersOf(makerId).map((a) => a.id), `${m.name} will be at ${vis.title}, ${fmtRange(vis.startDate, vis.endDate)}.`, "popup", { id: vis.id });
}
// Only the creator's own pop-ups and events they joined (not sample events they were already listed in)
function announceAll(makerId, venueId) {
  popupsForMaker(makerId, true).filter(isUpcoming)
    .filter((p) => !p.sample || (data.joins[p.id] || []).includes(makerId))
    .filter((p) => !venueId || p.venue === venueId)
    .forEach((p) => announce(makerId, p));
}
function cancelReservationsAt(popupId, makerFilter, why) {
  data.reservations.filter((r) => r.popupId === popupId && activeRes(r) && (!makerFilter || r.makerId === makerFilter)).forEach((r) => {
    endReservation(r, "popup-cancelled");
    notify([r.shopperId], `${why} Your reservation ${r.code} was cancelled.`, "reservations");
  });
}

// ---------- Events ----------
$app.addEventListener("click", (e) => {
  const sheet = e.target.closest("[data-stop]");
  const el = e.target.closest("[data-action]");
  if (!el) return;
  if (el.dataset.action === "close-sheet" && sheet) return; // clicks inside the sheet don't close it
  const a = el.dataset.action;
  const ds = el.dataset;
  const mid = myMakerId();

  if (a === "tab") { ui.gsheet = null; ui.form = {}; ui.draftPopup = null; tab(ds.view); }
  else if (a === "go") { ui.form = {}; const { action, view, ...params } = ds; go(view, params); }
  else if (a === "go-replace") { ui.form = {}; ui.view = ds.view; ui.params = {}; ui.error = null; ui.errorField = null; render(true); }
  else if (a === "back") {
    if (ui.view === "venue-form" && ui.draftPopup) { ui.form = ui.draftPopup; ui.draftPopup = null; } else ui.form = {};
    back();
  }
  else if (a === "signup-role") { ui.form = {}; go("signup", { role: ds.role }); }
  else if (a === "toggle-pw") {
    const inp = document.getElementById(ds.for);
    if (inp) { inp.type = inp.type === "password" ? "text" : "password"; el.textContent = inp.type === "password" ? "Show" : "Hide"; }
  } else if (a === "pick-style") {
    captureForm();
    const cur = ui.form.styles || (me() && me().styles) || [];
    ui.form.styles = cur.includes(ds.style) ? cur.filter((x) => x !== ds.style) : [...cur, ds.style];
    render();
  } else if (a === "pick-size") {
    captureForm();
    let cur = ui.form.sizes;
    if (!cur) { const it = ui.params.item && mid ? item(mid, ui.params.item) : null; cur = it ? sizesOf(it) : []; }
    const s = ds.size;
    // "One size" and lettered sizes don't mix
    if (cur.includes(s)) cur = cur.filter((x) => x !== s);
    else cur = s === "One size" ? ["One size"] : [...cur.filter((x) => x !== "One size"), s];
    ui.form.sizes = cur;
    render();
  } else if (a === "demo-login") {
    const acc = data.accounts.find((x) => x.email === ds.email);
    if (acc) login(acc);
  } else if (a === "logout") {
    const name = me() ? me().first || me().name.split(" ")[0] : "";
    data.session = null; persist();
    ui.history = []; ui.view = "welcome"; ui.params = {}; ui.form = {};
    render(true);
    toast(`Logged out. See you, ${name}!`);
  } else if (a === "remove-photo") { captureForm(); ui.form.photo = ""; render(); }
  else if (a === "style") { ui.style = ds.style; render(); }
  else if (a === "pin") {
    ui.activePin = ds.id; render();
    const card = $app.querySelector(`.popup-card[data-id="${ds.id}"]`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  else if (a === "open-popup") go("popup", { id: ds.id });
  else if (a === "open-maker" || a === "preview-shop") {
    if (ds.id !== mid) { data.views[ds.id] = (data.views[ds.id] || 0) + 1; persist(); }
    go("maker", { id: ds.id });
  }
  else if (a === "open-followers") go("followers", { id: ds.id });
  else if (a === "open-user") go("user", { id: ds.id });
  else if (a === "open-notif") {
    const n = data.notifs.find((x) => x.id === ds.id);
    if (n && n.view) { if (["reservations", "creator-home", "creator-pieces", "creator-popups"].includes(n.view)) tab(n.view); else go(n.view, n.params); }
  }
  else if (a === "follow") {
    if (!requireShopper("follow makers")) return;
    const u = me(), id = ds.id;
    u.follows = { ...followsOf(u) };
    if (u.follows[id]) delete u.follows[id];
    else { u.follows[id] = todayISO(); notify([creatorAccountOf(id)], `${u.name} started following ${maker(id).name}.`, "user", { id: u.id }); }
    persist();
    toast(u.follows[id] ? `You'll get alerts from ${maker(id).name}` : `Unfollowed ${maker(id).name}`);
  } else if (a === "open-item") {
    if (!requireShopper("reserve pieces")) return;
    ui.sheet = { makerId: ds.maker, itemId: ds.item, size: null, popupId: null, day: null };
    render();
  } else if (a === "close-sheet") { ui.sheet = null; render(); }
  else if (a === "size") { ui.sheet.size = ds.size; render(); }
  else if (a === "pick-day") { ui.sheet.day = ds.day; render(); }
  else if (a === "confirm-reserve") {
    const s = ui.sheet, u = me(), it = item(s.makerId, s.itemId), p = popupById(s.popupId);
    if (!u || !it || !p) return;
    if (stockLeft(it, s.size) <= 0) { toast(`Sorry, size ${s.size} just sold out`); return render(); }
    if (!pickupDays(p).includes(s.day)) { toast("That pickup day is no longer available"); return render(); }
    if (data.reservations.some((r) => r.shopperId === u.id && r.itemId === it.id && activeRes(r))) { toast("You already reserved this piece"); return; }
    let code;
    do { code = "SS-" + String(Math.floor(1000 + Math.random() * 9000)); } while (data.reservations.some((r) => r.code === code));
    data.reservations.push({ code, itemId: it.id, makerId: s.makerId, size: s.size, popupId: p.id, pickupDate: s.day, shopperId: u.id, name: u.name, status: "reserved", createdAt: todayISO() });
    changeStock(s.makerId, it.id, s.size, -1);
    notify([creatorAccountOf(s.makerId)], `New reservation ${code}: ${it.name} (${s.size}) by ${u.name}, pickup ${fmtDay(s.day)} at ${p.title}.`, "creator-home");
    persist();
    go("reserved", { code });
  } else if (a === "cancel-res") {
    const r = data.reservations.find((x) => x.code === ds.code);
    if (!r || !confirmTwice("c" + r.code, "Tap Cancel again to confirm")) return;
    endReservation(r, "cancelled");
    notify([creatorAccountOf(r.makerId)], `${r.name} cancelled reservation ${r.code}. The piece is back in stock.`, "creator-home");
    persist(); toast("Reservation cancelled");
  } else if (a === "res-picked") {
    const r = data.reservations.find((x) => x.code === ds.code);
    if (r) { r.status = "picked"; r.closedAt = todayISO(); persist(); toast("Marked as picked up and paid"); }
  } else if (a === "res-noshow") {
    const r = data.reservations.find((x) => x.code === ds.code);
    if (!r) return;
    endReservation(r, "noshow");
    notify([r.shopperId], `${maker(r.makerId).name} marked reservation ${r.code} as not picked up.`, "reservations");
    persist(); toast("Marked as not picked up. The piece is back in stock.");
  } else if (a === "res-maker-cancel") {
    const r = data.reservations.find((x) => x.code === ds.code);
    if (!r || !confirmTwice("m" + r.code, "Tap Cancel again to cancel this shopper's reservation")) return;
    endReservation(r, "maker-cancelled");
    notify([r.shopperId], `${maker(r.makerId).name} cancelled your reservation ${r.code}. Sorry for the trouble.`, "reservations");
    persist(); toast("Reservation cancelled and the shopper was notified");
  } else if (a === "toggle-pro") {
    const m = maker(mid);
    m.pro = !m.pro; persist();
    toast(m.pro ? "Pro turned on (demo)" : "Back to Basic. All your pieces, stock and pop-ups stay.");
  } else if (a === "need-pro") {
    toast("That's a Pro tool. Tap \"Try Pro (demo)\" at the top to use it.");
  } else if (a === "simulate-verify") {
    const m = maker(mid);
    m.verified = true; announceAll(m.id); persist();
    toast("Verified! Your pop-ups are now on the map.");
  } else if (a === "approve-venue") {
    const v = venue(ds.id);
    if (v) { v.status = "approved"; announceAll(mid, v.id); persist(); toast(`${v.name} is approved for pop-ups`); }
  } else if (a === "new-venue") {
    captureForm();
    ui.draftPopup = { ...ui.form };
    ui.form = {};
    go("venue-form");
  } else if (a === "pick-map") {
    const svg = el.closest("svg");
    const box = svg.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * MW, y = ((e.clientY - box.top) / box.height) * MH;
    const ll = unproj(x, y);
    // Write into the hidden inputs too, because render() re-reads the form
    const form = el.closest("form");
    form.querySelector('[name="lat"]').value = ll.lat.toFixed(5);
    form.querySelector('[name="lng"]').value = ll.lng.toFixed(5);
    render();
  } else if (a === "join-event") {
    const p = popupById(ds.id);
    if (!p || !mid) return;
    const clash = clashFor(mid, p, p.id);
    if (clash) { toast(`That overlaps with ${clash.title}. Leave or change that one first.`); return; }
    data.leaves[p.id] = (data.leaves[p.id] || []).filter((x) => x !== mid);
    if (!p.makers.includes(mid)) data.joins[p.id] = [...(data.joins[p.id] || []), mid];
    const host = p.createdBy && creatorAccountOf(p.createdBy);
    if (host) notify([host], `${maker(mid).name} joined your pop-up ${p.title}.`, "popup", { id: p.id });
    announce(mid, popupById(p.id));
    persist();
    tab("creator-popups");
    toast(maker(mid).verified ? `You joined ${p.title}` : `Joined. It shows on the map once you're verified.`);
  } else if (a === "edit-piece") { ui.form = {}; go("piece-form", { item: ds.item }); }
  else if (a === "stock") {
    const it = item(mid, ds.item), before = totalStock(it);
    changeStock(mid, ds.item, ds.size, Number(ds.d));
    afterStockChange(mid, it, before);
    persist(); render();
  } else if (a === "feature-piece") {
    const m = maker(mid);
    m.featured = m.featured === ds.item ? null : ds.item; persist();
    toast(m.featured ? "Featured at the top of your shop page" : "Feature removed");
  } else if (a === "restock-alert") {
    const it = item(mid, ds.item);
    data.restockSent = data.restockSent || {};
    if (data.restockSent[it.id] === todayISO()) { toast("You already sent a restock alert for this piece today"); return; }
    const fs = followersOf(mid);
    notify(fs.map((x) => x.id), `${maker(mid).name}: ${it.name} is back in stock.`, "maker", { id: mid });
    data.restockSent[it.id] = todayISO(); persist();
    toast(`Restock alert sent to ${fs.length} ${fs.length === 1 ? "follower" : "followers"}`);
  } else if (a === "delete-piece") {
    const it = item(mid, ds.item);
    const n = reservedCount(it);
    if (n) { toast(`${n} active ${n === 1 ? "reservation" : "reservations"} for this piece. Mark ${n === 1 ? "it" : "them"} picked up or cancel first.`); return; }
    if (!confirmTwice("d" + it.id, "Tap Delete again to remove this piece")) return;
    data.items[mid] = itemsOf(mid).filter((x) => x.id !== it.id);
    if (maker(mid).featured === it.id) maker(mid).featured = null;
    persist(); ui.form = {}; back(); toast("Piece deleted");
  } else if (a === "export-csv") exportCSV();
  else if (a === "print") window.print();
});

$app.addEventListener("change", (e) => {
  const a = e.target.dataset.action;
  if (a === "sort") { ui.sort = e.target.value; render(); }
  if (a === "pickup") { ui.sheet.popupId = e.target.value; ui.sheet.day = null; render(); }
  if (a === "date-part") { captureForm(); render(); } // month/year changes how many days the month has
  if (a === "photo" && e.target.files && e.target.files[0]) {
    captureForm();
    readPhoto(e.target.files[0], (dataUrl) => { ui.form.photo = dataUrl; render(); });
  }
});

$app.addEventListener("input", (e) => {
  const t = e.target;
  t.classList.remove("invalid");
  if (t.id === "suPw" || t.id === "cpNew") updateMeter(t.id);
  if (t.dataset.count) { const c = document.getElementById(t.dataset.count); if (c) c.textContent = t.value.length; }
  if (["first", "middle", "last"].includes(t.name)) {
    const form = t.form, pv = document.getElementById("namePreview");
    if (pv && form && form.middle) pv.textContent = fullName({ first: cleanName(form.first.value) || "First", middle: cleanName(form.middle.value), last: cleanName(form.last.value) || "Last" });
  }
});
$app.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = e.target.id;
  const f = new FormData(e.target);
  const str = (k) => String(f.get(k) || "").trim();

  if (id === "loginForm") {
    const email = str("email").toLowerCase(), pw = String(f.get("password") || "");
    if (!email || !pw) return fail("Enter your email and password.");
    const acc = data.accounts.find((x) => x.email.toLowerCase() === email);
    if (acc && !acc.pw) return fail("This account signs in with Google. Tap Continue with Google above.");
    if (!acc || acc.pw !== hashPw(email, pw)) return fail("That email and password don't match an account in this browser.");
    return login(acc);
  }

  if (id === "signupForm") {
    const r = ui.params.role;
    const email = str("email").toLowerCase(), pw = String(f.get("password") || ""), pw2 = String(f.get("password2") || "");
    const person = checkPerson(f, r);
    if (person.error) return fail(person.error, person.field);
    if (r === "creator" && str("shop").length < 2) return fail("Please enter your shop or brand name.", "shop");
    if (r === "creator" && data.makers.some((m) => m.name.toLowerCase() === str("shop").toLowerCase())) return fail("A shop with this name already exists. Try another name.", "shop");
    if (!validEmail(email)) return fail("Please enter a valid email address.", "email");
    const taken = data.accounts.find((x) => x.email.toLowerCase() === email);
    if (taken) return fail(taken.pw ? "An account with this email already exists. Try logging in." : "This email already joined with Google. Tap Continue with Google instead.", "email");
    if (pw.length < 8 || !/[a-z]/i.test(pw) || !/\d/.test(pw)) return fail("Your password needs at least 8 characters, with a letter and a number.", "password");
    if (pw !== pw2) return fail("The two passwords don't match.", "password2");
    if (r === "creator" && !f.get("maker")) return fail("StyleSync is for makers who make or upcycle their own pieces. Please confirm this.", "maker");
    if (!f.get("terms")) return fail("Please tick the box to agree before creating your account.", "terms");
    const now = isoDate(new Date());
    const uid = (r === "creator" ? "c" : "s") + Date.now().toString(36);
    const acc = { id: uid, role: r, ...person.value, email, pw: hashPw(email, pw), area: str("area"), joined: now };
    acc.name = fullName(acc);
    if (r === "creator") {
      const mid = "u" + Date.now().toString(36);
      data.makers.push({ id: mid, name: str("shop"), style: str("style"), area: str("area"), bio: str("bio"),
        color: COLORS[data.makers.length % COLORS.length], pro: false, since: now.slice(0, 4), verified: false });
      data.items[mid] = [];
      acc.makerId = mid;
    } else {
      acc.bio = ""; acc.styles = ui.form.styles || []; acc.follows = {}; acc.color = COLORS[data.accounts.length % COLORS.length];
    }
    data.accounts.push(acc);
    return login(acc);
  }

  if (id === "editForm") {
    const u = me();
    const person = checkPerson(f, u.role);
    if (person.error) return fail(person.error, person.field);
    const photo = ui.form.photo;
    if (u.role === "creator") {
      const m = maker(u.makerId);
      if (str("shop").length < 2) return fail("Please enter your shop name.", "shop");
      if (data.makers.some((x) => x.id !== m.id && x.name.toLowerCase() === str("shop").toLowerCase())) return fail("A shop with this name already exists.", "shop");
      const ct = cleanContact(str("contact"));
      if (ct.error) return fail(ct.error, "contact");
      Object.assign(m, { name: str("shop"), style: str("style"), area: str("area"), bio: str("bio"), contact: ct.value });
      if (photo != null) m.photo = photo || null;
    } else {
      Object.assign(u, { area: str("area"), bio: str("bio"), styles: ui.form.styles || u.styles || [] });
      if (photo != null) u.photo = photo || null;
    }
    Object.assign(u, person.value);
    u.name = fullName(u);
    persist();
    ui.form = {};
    back();
    return toast("Profile saved");
  }

  if (id === "pwForm") {
    const u = me();
    const cur = String(f.get("current") || ""), pw = String(f.get("password") || ""), pw2 = String(f.get("password2") || "");
    if (u.pw !== hashPw(u.email, cur)) return fail("Your current password is incorrect.", "current");
    if (pw.length < 8 || !/[a-z]/i.test(pw) || !/\d/.test(pw)) return fail("Your new password needs at least 8 characters, with a letter and a number.", "password");
    if (pw === cur) return fail("Choose a password you haven't used here before.", "password");
    if (pw !== pw2) return fail("The two new passwords don't match.", "password2");
    u.pw = hashPw(u.email, pw);
    persist();
    ui.form = {};
    back();
    return toast("Password updated");
  }

  if (id === "deleteForm") {
    const u = me();
    if (u.pw && u.pw !== hashPw(u.email, String(f.get("password") || ""))) return fail("That password is incorrect.", "password");
    if (!u.pw && String(f.get("confirmword") || "").trim().toUpperCase() !== "DELETE") return fail("Type DELETE to confirm.", "confirmword");
    if (!f.get("sure")) return fail("Please tick the box to confirm.", "sure");
    if (u.role === "creator") {
      const mid = u.makerId;
      // Shoppers with active reservations at this shop are told, then the shop is removed
      data.reservations.filter((r) => r.makerId === mid && activeRes(r)).forEach((r) => {
        notify([r.shopperId], `${maker(mid).name} closed their StyleSync shop, so your reservation ${r.code} was cancelled.`, "reservations");
      });
      data.makers = data.makers.filter((m) => m.id !== mid);
      delete data.items[mid];
      data.popups.filter((p) => p.createdBy === mid && p.status === "active").forEach((p) => { p.status = "cancelled"; });
      Object.keys(data.joins).forEach((k) => { data.joins[k] = data.joins[k].filter((x) => x !== mid); });
      data.reservations = data.reservations.filter((r) => r.makerId !== mid);
      data.accounts.forEach((a) => { if (a.follows && a.follows[mid]) { a.follows = { ...a.follows }; delete a.follows[mid]; } });
    } else {
      data.reservations.filter((r) => r.shopperId === u.id && activeRes(r)).forEach((r) => {
        changeStock(r.makerId, r.itemId, r.size, +1);
        notify([creatorAccountOf(r.makerId)], `Reservation ${r.code} was cancelled because the shopper deleted their account.`, "creator-home");
      });
      data.reservations = data.reservations.filter((r) => r.shopperId !== u.id);
    }
    data.notifs = data.notifs.filter((n) => n.to !== u.id);
    data.threads = (data.threads || []).filter((t) => (u.role === "creator" ? t.makerId !== u.makerId : t.shopperId !== u.id));
    data.accounts = data.accounts.filter((a) => a.id !== u.id);
    data.session = null;
    persist();
    ui.history = []; ui.view = "welcome"; ui.params = {}; ui.form = {};
    render(true);
    return toast("Your account was deleted");
  }


  // ----- Creator: post or edit a pop-up -----
  if (id === "popupForm") {
    const m = maker(myMakerId());
    const editing = ui.params.id ? data.popups.find((p) => p.id === ui.params.id) : null;
    const title = str("title"), desc = str("desc"), vid = str("venue");
    if (title.length < 3) return fail("Give your pop-up a name (at least 3 characters).", "title");
    const v = venue(vid);
    if (!v || (v.status !== "approved" && v.addedBy !== m.id)) return fail("Choose a public place for your pop-up.", "venue");
    const sd = readDate(f, "st", "first day");
    if (sd.error) return fail(sd.error, sd.field);
    const ed = readDate(f, "en", "last day");
    if (ed.error) return fail(ed.error, ed.field);
    const startDate = sd.iso, endDate = ed.iso, t = todayISO();
    const start = readTime(f, "op"), end = readTime(f, "cl");
    // Editing a pop-up that already started may keep its original first day
    if (startDate < t && !(editing && startDate === editing.startDate)) return fail("The first day can't be in the past.", "st_d");
    if (endDate < startDate) return fail("The last day can't be before the first day.", "en_d");
    if (daysBetween(startDate, endDate) > 13) return fail("A pop-up can run for up to 14 days. Post another one for longer events.", "en_d");
    if (daysBetween(t, startDate) > 365) return fail("You can post pop-ups up to a year ahead.", "st_y");
    if (end <= start) return fail("Closing time must be after opening time.", "cl_t");
    if (endDate === t && end <= nowHHMM()) return fail("Closing time on the last day has already passed.", "cl_t");
    const draft = { startDate, endDate, start, end };
    const clash = clashFor(m.id, draft, editing && editing.id);
    if (clash) return fail(`This overlaps with your pop-up "${clash.title}" (${fmtRange(clash.startDate, clash.endDate)}, ${fmtTime(clash.start)}–${fmtTime(clash.end)}). Change the dates or hours.`, "st_d");

    if (editing) {
      const changed = editing.startDate !== startDate || editing.endDate !== endDate || editing.start !== start || editing.end !== end || editing.venue !== vid;
      Object.assign(editing, { title, desc, venue: vid, startDate, endDate, start, end });
      if (changed) {
        data.reservations.filter((r) => r.popupId === editing.id && activeRes(r)).forEach((r) => {
          if (r.pickupDate < startDate || r.pickupDate > endDate) {
            endReservation(r, "popup-cancelled");
            notify([r.shopperId], `${title} no longer runs on ${fmtDay(r.pickupDate)}, so reservation ${r.code} was cancelled. You can reserve again for a new day.`, "reservations");
          } else {
            notify([r.shopperId], `${title} changed: now ${fmtRange(startDate, endDate)}, ${fmtTime(start)}–${fmtTime(end)} at ${v.name}. Your reservation ${r.code} still stands.`, "popup", { id: editing.id });
          }
        });
      }
      persist(); ui.form = {};
      tab("creator-popups");
      return toast("Pop-up updated");
    }
    const p = { id: uid("c"), title, desc, venue: vid, startDate, endDate, start, end, makers: [m.id], createdBy: m.id, status: "active" };
    data.popups.push(p);
    announce(m.id, p);
    persist(); ui.form = {};
    tab("creator-popups");
    const reason = hiddenReason({ ...p, makers: [m.id] });
    const when = { "Venue in review": "once the place is approved", "Shop not verified yet": "once your shop is verified" }[reason];
    return toast(reason ? `Saved. It goes on the shopper map ${when || "soon"}.` : "Published! It's on the shopper map now.");
  }

  // ----- Creator: add a new public place -----
  if (id === "venueForm") {
    const m = maker(myMakerId());
    const name = str("name"), street = str("street"), lat = Number(f.get("lat")), lng = Number(f.get("lng"));
    if (name.length < 3) return fail("Please enter the name of the place.", "name");
    if (street.length < 3) return fail("Please enter the street or building.", "street");
    if (!lat || !lng) return fail("Tap the map to pin where the place is.", null);
    if (!f.get("public")) return fail("StyleSync only lists public places. Please confirm this isn't a private home.", "public");
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const same = data.venues.find((v) => norm(v.name) === norm(name));
    if (same) return fail(`"${same.name}" is already listed${same.status !== "approved" ? " (in review)" : ""}. Choose it from the list instead.`, "name");
    const near = data.venues.find((v) => km(v, { lat, lng }) < 0.05);
    if (near) return fail(`That pin is right on "${near.name}", which is already listed. Use it, or move the pin if this is a different place.`, null);
    const v = { id: uid("v"), name, type: str("type"), street, barangay: str("barangay"), landmark: str("landmark"), lat, lng, status: "pending", addedBy: m.id };
    data.venues.push(v);
    persist();
    ui.form = { ...(ui.draftPopup || {}), venue: v.id };
    ui.draftPopup = null;
    back();
    return toast("Place added. It's selected for your pop-up and in review.");
  }

  // ----- Creator: cancel own pop-up, or leave an event -----
  if (id === "cancelForm") {
    const mid = myMakerId();
    const p = popupById(ui.params.id);
    const reason = str("reason");
    const why = (txt) => txt + (reason ? ` Reason: ${reason}.` : "");
    if (!p) return;
    if (p.createdBy === mid) {
      const rec = data.popups.find((x) => x.id === p.id);
      rec.status = "cancelled";
      cancelReservationsAt(p.id, null, why(`${p.title} (${fmtRange(p.startDate, p.endDate)}) was cancelled.`));
      p.makers.filter((x) => x !== mid).forEach((x) => notify([creatorAccountOf(x)], why(`${maker(mid).name} cancelled ${p.title}, which you joined.`), "creator-popups"));
      persist(); ui.form = {};
      tab("creator-popups");
      return toast("Pop-up cancelled. Shoppers with reservations were notified.");
    }
    if (p.makers.includes(mid)) {
      if ((data.joins[p.id] || []).includes(mid)) data.joins[p.id] = data.joins[p.id].filter((x) => x !== mid);
      else data.leaves[p.id] = [...(data.leaves[p.id] || []), mid];
      cancelReservationsAt(p.id, mid, why(`${maker(mid).name} won't be at ${p.title} after all.`));
      persist(); ui.form = {};
      tab("creator-popups");
      return toast(`You left ${p.title}`);
    }
  }

  // ----- Creator: add or edit a piece -----
  if (id === "pieceForm") {
    const mid = myMakerId();
    const it = ui.params.item ? item(mid, ui.params.item) : null;
    const m = maker(mid);
    if (!it && itemsOf(mid).length >= LIMITS.pieces(m)) return fail("Basic holds 15 pieces. Remove one, or turn on Pro for unlimited pieces.", null);
    const name = str("name"), price = Number(f.get("price"));
    const sizes = ui.form.sizes || (it ? sizesOf(it) : []);
    if (name.length < 3) return fail("Please give the piece a name (at least 3 characters).", "name");
    if (!Number.isInteger(price) || price < 50 || price > 20000) return fail("Enter a whole-peso price between ₱50 and ₱20,000.", "price");
    if (!sizes.length) return fail("Tap at least one size.", null);
    const stock = {};
    for (const z of SIZES.filter((x) => sizes.includes(x))) {
      const raw = f.get("st_" + z);
      const n = raw === null || raw === "" ? NaN : Number(raw);
      if (!Number.isInteger(n) || n < 0 || n > 200) return fail(`Enter how many ${z} you have (0 to 200).`, "st_" + z);
      stock[z] = n;
    }
    if (it) {
      const dropped = sizesOf(it).filter((z) => !sizes.includes(z) && reservedCount(it, z));
      if (dropped.length) return fail(`Size ${dropped.join(", ")} has active reservations, so it can't be removed yet.`, null);
      const before = totalStock(it);
      Object.assign(it, { name, price, type: str("type"), desc: str("desc"), stock });
      if (ui.form.photos) it.photos = ui.form.photos.slice(0, LIMITS.photos(m) > it.photos.length ? LIMITS.photos(m) : it.photos.length);
      afterStockChange(mid, it, before);
    } else {
      data.items[mid] = [...itemsOf(mid), { id: uid("it"), name, price, type: str("type"), desc: str("desc"), stock, photos: (ui.form.photos || []).slice(0, LIMITS.photos(m)) }];
    }
    persist(); ui.form = {};
    back();
    return toast(it ? "Piece updated" : "Piece added to your shop");
  }
});

document.getElementById("resetDemo")?.addEventListener("click", () => {
  try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(OLD_STORE_KEY); } catch (e) { /* ignore */ }
  location.reload();
});

// ---------- Events for search, pieces, stores, custom orders and posts ----------
$app.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const a = el.dataset.action, ds = el.dataset, mid = myMakerId();
  const findReq = () => data.requests.find((x) => x.id === ds.id);

  if (a === "open-piece") {
    if (ds.maker !== mid) { data.views[ds.maker] = (data.views[ds.maker] || 0) + 1; persist(); }
    go("piece", { maker: ds.maker, item: ds.item });
  } else if (a === "jump") {
    const t = document.getElementById(ds.target);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (a === "search-tab") { ui.searchTab = ds.tab; render(); }
  else if (a === "clear-search") { ui.q = ""; render(); const i = document.getElementById("searchQ"); if (i) i.focus(); }
  else if (a === "ics") {
    const p = popupById(ds.id);
    if (p) { downloadICS(p, ds.day); toast("Calendar file downloaded. Open it to add the event."); }
  } else if (a === "watch-stock") {
    if (!requireShopper("get back-in-stock alerts")) return;
    const u = me(), list = data.stockWatch[ds.item] || [];
    data.stockWatch[ds.item] = list.includes(u.id) ? list.filter((x) => x !== u.id) : [...list, u.id];
    persist();
    toast(data.stockWatch[ds.item].includes(u.id) ? "We'll notify you when it's back" : "Alert removed");
  } else if (a === "need-pro-pieces") {
    toast("Basic holds 15 pieces. Remove one, or turn on Pro for unlimited pieces.");
  } else if (a === "need-pro-stores") {
    toast(isPro(maker(mid)) ? "You've reached 5 store locations." : "Basic has 1 store. Turn on Pro to add branches.");
  } else if (a === "piece-photo-remove" || a === "remove-piece-photo") {
    captureForm();
    const it = ui.params.item ? item(mid, ui.params.item) : null;
    const photos = (ui.form.photos || (it && it.photos) || []).slice();
    photos.splice(Number(ds.i), 1);
    ui.form.photos = photos;
    render();
  } else if (a === "store-day") {
    captureForm();
    const st = ui.params.id ? (maker(mid).stores || []).find((x) => x.id === ui.params.id) : null;
    const cur = ui.form.days || (st ? st.days : [1, 2, 3, 4, 5, 6]);
    const d = Number(ds.day);
    ui.form.days = cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d];
    render();
  } else if (a === "approve-store") {
    const st = (maker(mid).stores || []).find((x) => x.id === ds.id);
    if (st) { st.status = "approved"; persist(); toast(`${st.name} is live on your shop page`); }
  } else if (a === "delete-store") {
    const m = maker(mid);
    if (!confirmTwice("s" + ds.id, "Tap Remove again to delete this store")) return;
    m.stores = (m.stores || []).filter((x) => x.id !== ds.id);
    persist(); toast("Store removed");
  } else if (a === "decline-request") {
    const q = findReq();
    if (!q || !confirmTwice("dr" + q.id, "Tap Decline again to confirm")) return;
    q.status = "declined"; q.reason = "The maker can't take this request right now.";
    notify([q.shopperId], `${maker(q.makerId).name} can't take your custom ${typeLabel(q.type).toLowerCase()} request right now.`, "request", { id: q.id });
    persist(); toast("Request declined");
  } else if (a === "accept-quote") {
    const q = findReq();
    if (!q) return;
    q.status = "accepted";
    notify([creatorAccountOf(q.makerId)], `${account(q.shopperId).name} accepted your ${peso(q.quote.price)} quote. Ready by ${fmtDay(q.quote.readyDate)}.`, "request", { id: q.id });
    persist(); toast("Quote accepted. The maker will start on it.");
  } else if (a === "reject-quote") {
    const q = findReq();
    if (!q) return;
    q.status = "rejected";
    notify([creatorAccountOf(q.makerId)], `${account(q.shopperId).name} declined your quote for the custom ${typeLabel(q.type).toLowerCase()}.`, "request", { id: q.id });
    persist(); toast("Quote declined");
  } else if (a === "cancel-request") {
    const q = findReq();
    if (!q || !confirmTwice("cr" + q.id, "Tap Cancel again to confirm")) return;
    q.status = "cancelled";
    notify([creatorAccountOf(q.makerId)], `${account(q.shopperId).name} cancelled their custom request.`, "request", { id: q.id });
    persist(); toast("Request cancelled");
  } else if (a === "complete-request") {
    const q = findReq();
    if (!q) return;
    q.status = "done";
    notify([q.shopperId], `Thanks for picking up your custom piece from ${maker(q.makerId).name}!`, "request", { id: q.id });
    persist(); toast("Marked as picked up and paid");
  } else if (a === "delete-post") {
    const m = maker(mid);
    m.posts = (m.posts || []).filter((x) => x.id !== ds.id);
    persist(); toast("Post deleted");
  }
});

$app.addEventListener("change", (e) => {
  const t = e.target, a = t.dataset.action;
  if (a === "toggle-custom") {
    const m = maker(myMakerId());
    m.customOrders = t.checked; persist();
    toast(m.customOrders ? "Shoppers can now send you custom requests" : "Custom requests turned off");
  }
  if (a === "piece-photo" && t.files && t.files[0]) {
    captureForm();
    const it = ui.params.item ? item(myMakerId(), ui.params.item) : null;
    const photos = (ui.form.photos || (it && it.photos) || []).slice();
    readPhoto(t.files[0], (url) => {
      if (photos.length >= LIMITS.photos(maker(myMakerId()))) return toast("Photo limit reached");
      ui.form.photos = [...photos, url];
      render();
    });
  }
});

$app.addEventListener("input", (e) => {
  if (e.target.id === "searchQ") { ui.q = e.target.value; render(); }
});

$app.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = e.target.id;
  const f = new FormData(e.target);
  const str = (k) => String(f.get(k) || "").trim();
  const mid = myMakerId();

  if (id === "storeForm") {
    const m = maker(mid);
    const st = ui.params.id ? (m.stores || []).find((x) => x.id === ui.params.id) : null;
    if (!st && storesOf(m, true).length >= LIMITS.stores(m)) return fail(isPro(m) ? "You've reached 5 store locations." : "Basic includes 1 store. Turn on Pro to add branches.", null);
    const name = str("name"), street = str("street"), lat = Number(f.get("lat")), lng = Number(f.get("lng"));
    const days = ui.form.days || (st ? st.days : [1, 2, 3, 4, 5, 6]);
    if (name.length < 3) return fail("Please enter your store's name.", "name");
    if (street.length < 3) return fail("Please enter the street or building.", "street");
    if (!lat || !lng) return fail("Tap the map to pin where your store is.", null);
    if (!days.length) return fail("Pick at least one day the store is open.", null);
    const open = readTime(f, "so"), close = readTime(f, "sc");
    if (close <= open) return fail("Closing time must be after opening time.", "sc_t");
    if (!f.get("public")) return fail("Only stores open to the public can be listed. Please confirm it isn't your home.", "public");
    const rec = { name, street, barangay: str("barangay"), landmark: str("landmark"), lat, lng, days: DAY_ORDER.filter((d) => days.includes(d)), open, close };
    const moved = st && (st.street !== rec.street || st.lat !== lat || st.lng !== lng);
    if (st) Object.assign(st, rec, moved ? { status: "pending" } : {});
    else m.stores = [...(m.stores || []), { id: uid("st"), ...rec, status: "pending" }];
    persist(); ui.form = {};
    back();
    return toast(st && !moved ? "Store updated" : "Store saved. It shows on your shop page once the team approves it.");
  }

  if (id === "requestForm") {
    const m = maker(ui.params.maker), u = me();
    const color = str("color"), notes = str("notes"), budgetRaw = str("budget");
    if (color.length < 3) return fail("Tell the maker the colors or materials you want.", "color");
    if (notes.length < 10) return fail("Describe your idea in a sentence or two (at least 10 characters).", "notes");
    const budget = budgetRaw ? Number(budgetRaw) : null;
    if (budgetRaw && (!Number.isInteger(budget) || budget < 50 || budget > 50000)) return fail("Budget should be a whole-peso amount from ₱50 to ₱50,000.", "budget");
    const nb = readDate(f, "nb", "needed-by date");
    if (nb.error) return fail(nb.error, nb.field);
    if (daysBetween(todayISO(), nb.iso) < 3) return fail("Give the maker at least 3 days. Choose a later date.", "nb_d");
    const open = data.requests.filter((q) => q.shopperId === u.id && q.makerId === m.id && ["new", "quoted"].includes(q.status)).length;
    if (open >= 3) return fail("You already have 3 open requests with this maker. Wait for their reply first.", null);
    const q = { id: uid("rq"), makerId: m.id, shopperId: u.id, type: str("type"), basedOn: ui.params.item || null, size: str("size"), color, notes, budget,
      neededBy: nb.iso, pickup: str("pickup"), status: "new", createdAt: todayISO() };
    data.requests.push(q);
    notify([creatorAccountOf(m.id)], `New custom request from ${u.name}: ${typeLabel(q.type)}, needed by ${fmtDay(q.neededBy)}.`, "request", { id: q.id });
    persist(); ui.form = {};
    tab("reservations");
    return toast("Request sent. You'll get a notification when the maker replies.");
  }

  if (id === "quoteForm") {
    const q = data.requests.find((x) => x.id === ui.params.id);
    const price = Number(f.get("price"));
    if (!Number.isInteger(price) || price < 50 || price > 50000) return fail("Enter a whole-peso price from ₱50 to ₱50,000.", "price");
    const rd = readDate(f, "rd", "ready date");
    if (rd.error) return fail(rd.error, rd.field);
    if (rd.iso < todayISO()) return fail("The ready date can't be in the past.", "rd_d");
    q.status = "quoted";
    q.quote = { price, readyDate: rd.iso, note: str("note") };
    notify([q.shopperId], `${maker(q.makerId).name} quoted ${peso(price)} for your custom ${typeLabel(q.type).toLowerCase()}, ready ${fmtDay(rd.iso)}.${rd.iso > q.neededBy ? " That's after your needed-by date." : ""}`, "request", { id: q.id });
    persist(); ui.form = {};
    render(true);
    return toast("Quote sent");
  }

  if (id === "postForm") {
    const m = maker(mid);
    const title = str("title"), text = str("text");
    if (title.length < 3) return fail("Add a short headline.", "title");
    if (text.length < 10) return fail("Write a message of at least 10 characters.", "text");
    const today = (m.posts || []).filter((po) => po.at.slice(0, 10) === new Date().toISOString().slice(0, 10)).length;
    if (today >= 3) return fail("You've posted 3 announcements today. Try again tomorrow.", null);
    const po = { id: uid("po"), kind: str("kind"), title, text, popupId: str("popup") || null, at: new Date().toISOString() };
    m.posts = [...(m.posts || []), po];
    const fs = followersOf(m.id);
    notify(fs.map((x) => x.id), `${m.name}: ${title}`, "maker", { id: m.id });
    persist(); ui.form = {};
    render(true);
    return toast(`Posted. ${fs.length} ${fs.length === 1 ? "follower was" : "followers were"} notified.`);
  }
});


// ---------- Calendar picker (pop-up dates, needed-by and ready dates) ----------
// Writes the same hidden fields as the old Month/Day/Year dropdowns (prefix_m, prefix_d, prefix_y),
// so readDate() and every validation keep working unchanged.
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
function calVal(p, dflt) {
  const f = ui.form;
  if (f[p + "_y"] && f[p + "_m"] && f[p + "_d"]) return `${f[p + "_y"]}-${String(f[p + "_m"]).padStart(2, "0")}-${String(f[p + "_d"]).padStart(2, "0")}`;
  return dflt || "";
}
function calHidden(p, iso) {
  const [y, m, d] = iso ? iso.split("-").map(Number) : ["", "", ""];
  return `<input type="hidden" name="${p}_y" value="${y}" /><input type="hidden" name="${p}_m" value="${m}" /><input type="hidden" name="${p}_d" value="${d}" />`;
}
function weekendRange(weeksAhead) {
  const t = todayISO();
  const dow = parseISO(t).getDay();
  if (dow === 0 && !weeksAhead) return [t, t];
  const sat = addDays(t, ((6 - dow + 7) % 7) + 7 * weeksAhead - (dow === 0 ? 7 : 0));
  return [sat, addDays(sat, 1)];
}
function calendarField(o) {
  const f = ui.form;
  const range = o.mode === "range";
  const s = calVal(o.a, o.start);
  const e = range ? calVal(o.b, o.end || s) : s;
  const view = f[o.a + "_view"] || (s || todayISO()).slice(0, 7);
  const phase = f[o.a + "_phase"] || "start";
  const [vy, vm] = view.split("-").map(Number);
  const lead = new Date(vy, vm - 1, 1).getDay();
  const n = daysInMonth(vy, vm);
  const t = todayISO();
  const cells = [];
  for (let k = 0; k < lead; k++) cells.push(`<span class="cal-blank"></span>`);
  for (let d = 1; d <= n; d++) {
    const iso = `${vy}-${String(vm).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const off = iso < o.min || iso > o.max;
    const cls = ["cal-d"];
    if (iso === s) cls.push("is-start");
    if (iso === e) cls.push("is-end");
    if (range && s && e && iso > s && iso < e) cls.push("in-range");
    if (iso === t) cls.push("is-today");
    const picked = iso === s || iso === e || cls.includes("in-range");
    cells.push(`<button type="button" class="${cls.join(" ")}" data-action="cal-day" data-date="${iso}" ${off ? "disabled" : ""} aria-pressed="${picked}" aria-label="${fmtDay(iso)}">${d}</button>`);
  }
  const canPrev = view > o.min.slice(0, 7), canNext = view < o.max.slice(0, 7);
  let quick = [];
  if (range) {
    quick = [[t, t, "Today"], [...weekendRange(0), "This weekend"], [...weekendRange(1), "Next weekend"]];
  } else if (o.quick) {
    quick = o.quick.map(([days, label]) => { const d = addDays(t, days); return [d, d, label]; });
  }
  quick = quick.filter(([a]) => a >= o.min && a <= o.max);
  const nDays = s && e ? daysBetween(s, e) + 1 : 0;
  const summary = !s ? "Tap a date."
    : range
      ? `<strong>${s === e ? fmtDay(s) : `${fmtDay(s)} – ${fmtDay(e)}`}</strong> · ${nDays} ${nDays === 1 ? "day" : "days"}${phase === "end" ? `<small>Tap the last day to make it longer, or keep it one day.</small>` : `<small>Tap a new date to start over. Up to 14 days.</small>`}`
      : `<strong>${fmtDay(s)}</strong>`;
  return `<div class="cal" data-a="${o.a}" data-b="${o.b || ""}" data-mode="${o.mode}" data-min="${o.min}" data-max="${o.max}" role="group" aria-label="${esc(o.label)}">
    ${quick.length ? `<div class="cal-quick">${quick.map(([a, b, l]) => `<button type="button" class="chip ${a === s && b === e ? "on" : ""}" data-action="cal-quick" data-s="${a}" data-e="${b}">${l}</button>`).join("")}</div>` : ""}
    <div class="cal-head">
      <button type="button" class="cal-nav" data-action="cal-nav" data-dir="-1" ${canPrev ? "" : "disabled"} aria-label="Previous month">‹</button>
      <strong>${MONTHS[vm - 1]} ${vy}</strong>
      <button type="button" class="cal-nav" data-action="cal-nav" data-dir="1" ${canNext ? "" : "disabled"} aria-label="Next month">›</button>
    </div>
    <div class="cal-grid">${WEEKDAYS.map((w) => `<span class="cal-wd">${w}</span>`).join("")}${cells.join("")}</div>
    <div class="cal-sum">${summary}</div>
    ${calHidden(o.a, s)}${range ? calHidden(o.b, e) : ""}
    <input type="hidden" name="${o.a}_view" value="${view}" /><input type="hidden" name="${o.a}_phase" value="${phase}" />
  </div>`;
}
// Write straight into the hidden inputs before re-rendering (render() reads the form back in)
function calSet(cal, name, v) { const i = cal.querySelector(`input[name="${name}"]`); if (i) i.value = v; }
function calSetDate(cal, p, iso) { const [y, m, d] = iso.split("-").map(Number); calSet(cal, p + "_y", y); calSet(cal, p + "_m", m); calSet(cal, p + "_d", d); }
function calGetDate(cal, p) {
  const g = (k) => (cal.querySelector(`input[name="${p}_${k}"]`) || {}).value;
  return g("y") && g("m") && g("d") ? `${g("y")}-${String(g("m")).padStart(2, "0")}-${String(g("d")).padStart(2, "0")}` : "";
}

// ---------- Demo "Continue with Google" for shoppers ----------
// The live app would open Google's own sign-in (Google Identity Services, client ID below).
// In this prototype the account chooser is simulated, and nothing leaves the browser.
const GOOGLE_CLIENT_ID = "271746184183-15qhpvcujdlt9t5jl03cfonu7475nfoh.apps.googleusercontent.com";
const GOOGLE_DEMO = [
  { first: "Beatriz", last: "Lim", email: "beatriz.lim.demo@gmail.com", color: "#3f6b5a" },
  { first: "Paolo", last: "Reyes", email: "paolo.reyes.demo@gmail.com", color: "#6b3f7a" }
];
// Beatriz already joined with Google, so she shows the "returning user" path; Paolo is new
if (!data.gSeeded) {
  const g = GOOGLE_DEMO[0];
  if (!data.accounts.some((a) => a.email.toLowerCase() === g.email)) {
    const acc = { id: "s9", role: "shopper", first: g.first, middle: "", last: g.last, email: g.email, pw: null, google: true,
      dob: "2004-05-12", area: "Tetuan", joined: addDays(todayISO(), -40), bio: "Thrift finds and crochet tops.",
      styles: ["Crochet", "Upcycled"], follows: { m3: addDays(todayISO(), -30), m1: addDays(todayISO(), -12) }, color: g.color };
    acc.name = fullName(acc);
    data.accounts.push(acc);
  }
  data.gSeeded = true;
  persist();
}

function googleBlock() {
  return `<div class="g-block">
    <button type="button" class="g-btn" data-action="g-open"><span class="g-mark" aria-hidden="true">G</span>Continue with Google</button>
    <small class="g-note">For shoppers. Creators log in with email and password.</small>
  </div>
  <div class="or-sep"><span>or use your email</span></div>`;
}

function googleSheet() {
  const gs = ui.gsheet;
  const known = data.accounts.filter((a) => a.google && a.role === "shopper" && !GOOGLE_DEMO.some((d) => d.email === a.email));
  const people = [...GOOGLE_DEMO, ...known.map((a) => ({ first: a.first, last: a.last, email: a.email, color: personColor(a) }))];
  const has = (email) => data.accounts.some((a) => a.email.toLowerCase() === email.toLowerCase());
  const v = gs.vals || {};
  const body = gs.mode === "other"
    ? `${gs.err ? `<div class="form-error" role="alert">${esc(gs.err)}</div>` : ""}
      <form id="gOtherForm" novalidate>
        <div class="field"><label for="goFirst">First name</label><input id="goFirst" name="first" autocomplete="given-name" maxlength="30" value="${esc(v.first || "")}" /></div>
        <div class="field"><label for="goLast">Last name</label><input id="goLast" name="last" autocomplete="family-name" maxlength="30" value="${esc(v.last || "")}" /></div>
        <div class="field"><label for="goEmail">Google email</label><input id="goEmail" name="email" type="email" autocomplete="email" placeholder="you@gmail.com" value="${esc(v.email || "")}" /></div>
        <div class="g-actions"><button type="button" class="btn btn-outline" data-action="g-back">Back</button><button class="btn btn-primary" type="submit">Continue</button></div>
      </form>`
    : `<div class="g-list">${people.map((p) => `<button class="g-acct" data-action="g-pick" data-email="${esc(p.email)}">
        <div class="avatar round" style="background:${p.color}">${esc(initials(p.first + " " + p.last))}</div>
        <span><strong>${esc(p.first + " " + p.last)}</strong><small>${esc(p.email)}</small></span>
        <em>${has(p.email) ? "Has an account" : "New"}</em></button>`).join("")}
        <button class="g-acct" data-action="g-other"><div class="avatar round g-other-ic">＋</div><span><strong>Use another account</strong><small>Type a name and email</small></span></button>
      </div>`;
  return `<div class="sheet-backdrop" data-action="close-gsheet">
    <div class="sheet g-sheet" data-stop role="dialog" aria-label="Choose a Google account">
      <div class="grab"></div>
      <div class="g-head"><span class="g-mark big" aria-hidden="true">G</span><div><strong>Choose an account</strong><small>to continue to StyleSync</small></div></div>
      ${body}
      <p class="g-demo">🧪 Demo: in the live app this opens Google's own sign-in window. Here it's simulated, and nothing leaves this browser.</p>
      <button type="button" class="link-btn" data-action="close-gsheet">Cancel</button>
    </div>
  </div>`;
}

function continueWithGoogle(p) {
  const email = p.email.toLowerCase();
  const acc = data.accounts.find((a) => a.email.toLowerCase() === email);
  ui.gsheet = null;
  if (acc && acc.role === "creator") {
    ui.view = "login"; ui.params = {}; ui.form = { email };
    ui.error = "That email belongs to a creator account. Creators log in with their email and password.";
    ui.errorField = null;
    return render(true);
  }
  if (acc) {
    if (!acc.google) { acc.google = true; persist(); }
    return login(acc);
  }
  ui.gpending = { first: p.first, last: p.last, email, color: p.color || COLORS[data.accounts.length % COLORS.length] };
  ui.form = { first: p.first, last: p.last };
  go("google-finish");
}

function viewGoogleFinish() {
  const g = ui.gpending;
  if (!g) return viewLogin();
  const f = ui.form;
  const styles = f.styles || [];
  return `${topbar("Finish signing up", { back: true })}
  <main class="screen">
    <div class="auth-head"><h1>Almost done</h1><p>Google shared your name and email. Add a few details so we can show you pop-ups and shops you'll like.</p></div>
    <div class="g-card"><div class="avatar round" style="background:${g.color}">${esc(initials(g.first + " " + g.last))}</div>
      <div><strong>${esc(g.email)}</strong><small><span class="g-mark sm" aria-hidden="true">G</span> Google account · no password needed</small></div></div>
    ${errorBox()}
    <form id="googleForm" novalidate>
      ${nameFields(f)}
      ${dobField(f, null, "shopper")}
      <div class="form-group"><span class="group-title">About you</span>
        <div class="field"><label for="gfArea">Area in Zamboanga City</label><select id="gfArea" name="area">
          ${AREAS.map((a) => `<option ${f.area === a ? "selected" : ""}>${esc(a)}</option>`).join("")}</select></div>
        <div class="field"><span class="lbl">Styles you like <span class="opt">(optional)</span></span><div class="chips wrap">
          ${STYLES.slice(1).map((s) => `<button type="button" class="chip ${styles.includes(s) ? "on" : ""}" data-action="pick-style" data-style="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>
      </div>
      <label class="check-row"><input type="checkbox" name="terms" ${f.terms ? "checked" : ""}/> <span>I agree that this demo saves my account only in this browser, and that StyleSync handles my data under the Data Privacy Act of 2012.</span></label>
      <button class="btn btn-primary btn-block" type="submit">Create my account</button>
    </form>
  </main>`;
}

// ---------- Events ----------
$app.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const a = el.dataset.action, ds = el.dataset;
  const cal = el.closest(".cal");

  if (a === "cal-day" && cal) {
    const d = ds.date;
    if (cal.dataset.mode === "single") calSetDate(cal, cal.dataset.a, d);
    else {
      const A = cal.dataset.a, B = cal.dataset.b;
      const phaseIn = cal.querySelector(`input[name="${A}_phase"]`);
      const s = calGetDate(cal, A);
      if (phaseIn.value === "end" && s && d >= s) {
        if (daysBetween(s, d) > 13) return toast("A pop-up can run for up to 14 days.");
        calSetDate(cal, B, d); phaseIn.value = "start";
      } else {
        calSetDate(cal, A, d); calSetDate(cal, B, d); phaseIn.value = "end";
      }
    }
    render();
  } else if (a === "cal-quick" && cal) {
    calSetDate(cal, cal.dataset.a, ds.s);
    if (cal.dataset.mode === "range") { calSetDate(cal, cal.dataset.b, ds.e); calSet(cal, cal.dataset.a + "_phase", "start"); }
    calSet(cal, cal.dataset.a + "_view", ds.s.slice(0, 7));
    render();
  } else if (a === "cal-nav" && cal) {
    const vi = cal.querySelector(`input[name="${cal.dataset.a}_view"]`);
    let [y, m] = vi.value.split("-").map(Number);
    m += Number(ds.dir);
    if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; }
    const nv = `${y}-${String(m).padStart(2, "0")}`;
    if (nv < cal.dataset.min.slice(0, 7) || nv > cal.dataset.max.slice(0, 7)) return;
    vi.value = nv;
    render();
  } else if (a === "g-open") {
    ui.gsheet = { mode: "pick" }; render();
  } else if (a === "close-gsheet") {
    if (e.target.closest("[data-stop]") && el.classList.contains("sheet-backdrop")) return; // taps inside the sheet
    ui.gsheet = null; render();
  } else if (a === "g-other") { ui.gsheet = { mode: "other" }; render(); }
  else if (a === "g-back") { ui.gsheet = { mode: "pick" }; render(); }
  else if (a === "g-pick") {
    const p = GOOGLE_DEMO.find((x) => x.email === ds.email);
    if (p) return continueWithGoogle(p);
    const acc = data.accounts.find((x) => x.email === ds.email);
    if (acc) continueWithGoogle({ first: acc.first, last: acc.last, email: acc.email });
  }
});

$app.addEventListener("submit", (e) => {
  const id = e.target.id;
  if (id !== "googleForm" && id !== "gOtherForm") return;
  e.preventDefault();
  const f = new FormData(e.target);

  if (id === "gOtherForm") {
    const first = cleanName(f.get("first")), last = cleanName(f.get("last")), email = String(f.get("email") || "").trim().toLowerCase();
    const err = !first ? "Please enter your first name."
      : !validName(first) ? "Your first name can only use letters, spaces, hyphens, apostrophes and periods."
      : !last ? "Please enter your last name."
      : !validName(last) ? "Your last name can only use letters, spaces, hyphens, apostrophes and periods."
      : !validEmail(email) ? "Please enter a valid email address." : null;
    if (err) { ui.gsheet = { mode: "other", err, vals: { first, last, email } }; return render(); }
    return continueWithGoogle({ first, last, email });
  }

  if (id === "googleForm") {
    const g = ui.gpending;
    const person = checkPerson(f, "shopper");
    if (person.error) return fail(person.error, person.field);
    if (!f.get("terms")) return fail("Please tick the box to agree before creating your account.", "terms");
    if (data.accounts.some((x) => x.email.toLowerCase() === g.email)) return fail("This Google account already has a StyleSync account. Go back and log in.", null);
    const acc = { id: "s" + Date.now().toString(36), role: "shopper", ...person.value, email: g.email, pw: null, google: true,
      area: String(f.get("area") || AREAS[0]), joined: isoDate(new Date()), bio: "", styles: ui.form.styles || [], follows: {}, color: g.color };
    acc.name = fullName(acc);
    data.accounts.push(acc);
    ui.gpending = null;
    login(acc);
  }
});


// ---------- Messages between shoppers and creators ----------
// One conversation per shopper and shop. A message can be "about" a custom request, a piece or a reservation,
// and the chat pins that order's details at the top so both sides look at the same thing.
if (!Array.isArray(data.threads)) data.threads = [];
const threadId = (shopperId, makerId) => `th_${shopperId}_${makerId}`;
const threadById = (id) => data.threads.find((t) => t.id === id);
const minsAgo = (n) => new Date(Date.now() - n * 60000).toISOString();
const PAY_WORDS = /\b(gcash|maya|paymaya|bank|transfer|deposit|down ?payment|dp|pay first|send (the )?money|advance payment)\b/i;

if (!data.msgSeeded) {
  const seed = (shopperId, makerId, msgs, seenS, seenM) => {
    if (!account(shopperId) || !maker(makerId)) return;
    const id = threadId(shopperId, makerId);
    if (threadById(id)) return;
    data.threads.push({ id, shopperId, makerId, seen: { shopper: seenS, maker: seenM },
      msgs: msgs.map(([by, text, mins, ctx], k) => ({ id: id + "_" + k, by, text, at: minsAgo(mins), ctx: ctx || null })) });
  };
  // Miguel and Sulat Studio sort out the painted name on his custom cap
  seed("s4", "m4", [
    ["shopper", "Hi! For the cap, can the name be in white block letters?", 2900, { kind: "request", id: "rq1" }],
    ["maker", "Yes, white block letters. Just to be sure: MIGUEL, all capitals, on the left side?", 2860],
    ["shopper", "Left side, all capitals. Thank you!", 2800],
    ["maker", "Got it. I sent you the quote. It'll be ready before the birthday.", 1500]
  ], minsAgo(1400), minsAgo(1500));
  // Ana asks Retaso Reworks about her cropped jacket (Retaso hasn't read it yet)
  seed("s2", "m1", [
    ["shopper", "Hi! For my cropped jacket, 20 inches is measured from the shoulder down. Is that okay?", 95, { kind: "request", id: "rq2" }],
    ["shopper", "Also, can the floral patches be mostly blue?", 93]
  ], minsAgo(93), null);
  // Ana checks a pickup time with Puntada Crochet
  seed("s2", "m3", [
    ["shopper", "Hello! Can I pick up my crochet top around 5 PM?", 240, { kind: "reservation", id: "SS-4821" }]
  ], minsAgo(240), null);
  data.msgSeeded = true;
  persist();
}

function mySide(th) {
  if (!th) return null;
  if (myMakerId() === th.makerId) return "maker";
  if (me() && me().id === th.shopperId) return "shopper";
  return null;
}
function myThreads() {
  const u = me();
  if (!u) return [];
  const mine = u.role === "creator" ? data.threads.filter((t) => t.makerId === u.makerId) : data.threads.filter((t) => t.shopperId === u.id);
  return mine.filter((t) => t.msgs.length && account(t.shopperId) && maker(t.makerId))
    .sort((a, b) => b.msgs[b.msgs.length - 1].at.localeCompare(a.msgs[a.msgs.length - 1].at));
}
function threadUnread(th, side) {
  const last = th.msgs[th.msgs.length - 1];
  return !!last && last.by !== side && (!th.seen[side] || last.at > th.seen[side]);
}
function msgUnread() {
  const u = me();
  if (!u) return 0;
  const side = u.role === "creator" ? "maker" : "shopper";
  return myThreads().filter((t) => threadUnread(t, side)).length;
}

// What a message is about, with the details both sides should agree on
function ctxInfo(ctx, th) {
  if (!ctx) return null;
  if (ctx.kind === "request") {
    const q = data.requests.find((x) => x.id === ctx.id);
    if (!q) return null;
    return { label: `Custom ${typeLabel(q.type).toLowerCase()} · ${q.size}`, icon: "✂️", status: REQ_LABEL[q.status],
      rows: [["🎨", q.color], ["📝", q.notes], ["📅", `Needed by ${fmtDay(q.neededBy)}${q.budget ? " · budget " + peso(q.budget) : ""}`],
        ...(q.quote ? [["💬", `Quote ${peso(q.quote.price)}, ready ${fmtDay(q.quote.readyDate)}`]] : [])],
      open: `data-action="go" data-view="request" data-id="${q.id}"`, openLabel: "Open request" };
  }
  if (ctx.kind === "piece") {
    const it = item(th.makerId, ctx.id);
    if (!it) return null;
    const left = totalStock(it);
    return { label: it.name, icon: "👕", status: left ? `${left} left` : "Sold out",
      rows: [["🏷️", `${peso(it.price)} · sizes ${sizesOf(it).join(", ")}`]],
      open: `data-action="open-piece" data-maker="${th.makerId}" data-item="${it.id}"`, openLabel: "Open piece" };
  }
  if (ctx.kind === "reservation") {
    const r = data.reservations.find((x) => x.code === ctx.id);
    if (!r) return null;
    const it = item(r.makerId, r.itemId), p = popupById(r.popupId);
    return { label: `Reservation ${r.code}`, icon: "🧾", status: RES_LABEL[resState(r)],
      rows: [["👕", `${it ? it.name : "Piece"} · size ${r.size}${it ? " · " + peso(it.price) : ""}`],
        ["📍", `${p ? p.title : "Pop-up"} · pickup ${fmtDay(r.pickupDate)}${p ? ", " + fmtTime(p.start) + "–" + fmtTime(p.end) : ""}`]],
      open: `data-action="tab" data-view="${mySide(th) === "maker" ? "creator-home" : "reservations"}"`, openLabel: mySide(th) === "maker" ? "Open dashboard" : "Open reservations" };
  }
  return null;
}

function chatQuickReplies(side, kind) {
  if (side === "maker") {
    if (kind === "request") return ["Can you send a reference photo?", "What are your measurements (chest, waist, length)?", "Is a close shade of the color okay?", "Before I start: is everything in your request correct?"];
    if (kind === "reservation") return ["See you at the pop-up!", "Please come before closing time.", "Your piece is set aside."];
    return ["Thanks for messaging!", "Yes, it's available.", "I'll check and get back to you."];
  }
  if (kind === "request") return ["Here's a reference photo.", "Can I change the color?", "When will it be ready?"];
  if (kind === "piece") return ["Is this still available?", "What are the exact measurements?", "Can you show another photo?"];
  if (kind === "reservation") return ["Can I pick up at a different time?", "I'm on my way.", "Can someone else pick it up for me?"];
  return ["Hi! Will you have a pop-up soon?", "Do you take custom orders?"];
}

function viewMessages() {
  const u = me();
  if (!u) return viewLogin();
  const side = u.role === "creator" ? "maker" : "shopper";
  const ths = myThreads();
  return `${topbar("Messages", { back: true, sub: side === "maker" ? "Chats with shoppers" : "Chats with makers" })}
  <main class="screen">
    ${ths.length ? ths.map((t) => {
      const last = t.msgs[t.msgs.length - 1];
      const other = side === "maker" ? account(t.shopperId) : maker(t.makerId);
      const ci = ctxInfo([...t.msgs].reverse().find((x) => x.ctx)?.ctx, t);
      const unread = threadUnread(t, side);
      return `<button class="thread-row ${unread ? "unread" : ""}" data-action="open-thread" data-id="${t.id}">
        ${side === "maker" ? personAvatar(other) : avatar(other)}
        <span class="tr-body"><span class="tr-top"><strong>${esc(other.name)}</strong><small>${timeAgo(last.at)}</small></span>
          ${ci ? `<span class="tr-about">${ci.icon} ${esc(ci.label)}</span>` : ""}
          <span class="tr-last">${last.by === side ? "You: " : ""}${last.photo && !last.text ? "📷 Photo" : esc(last.text)}</span></span>
        ${unread ? `<i class="tr-dot" aria-label="Unread"></i>` : ""}</button>`;
    }).join("")
    : `<div class="empty"><span class="ei">💬</span>${side === "maker" ? "When shoppers message you about a piece, a reservation or a custom order, it shows up here." : "Message a maker from their shop page, a piece or your custom request."}</div>
       ${side === "shopper" ? `<button class="btn btn-outline btn-block" data-action="tab" data-view="search">🔍 Find a shop</button>` : ""}`}
  </main>`;
}

function dayLabel(iso) {
  const d = iso.slice(0, 10), t = new Date();
  const local = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  const day = local(new Date(iso));
  if (day === local(t)) return "Today";
  if (day === local(new Date(t.getTime() - 86400000))) return "Yesterday";
  return fmtDay(day || d);
}
const clock = (iso) => { const x = new Date(iso); return fmtTime(`${String(x.getHours()).padStart(2, "0")}:${String(x.getMinutes()).padStart(2, "0")}`); };

function viewChat() {
  const th = threadById(ui.params.id);
  const side = mySide(th);
  if (!th || !side) return viewMessages();
  // Opening the chat marks it read
  const last = th.msgs[th.msgs.length - 1];
  if (last && threadUnread(th, side)) { th.seen[side] = new Date().toISOString(); persist(); }
  const m = maker(th.makerId), sh = account(th.shopperId);
  const other = side === "maker" ? sh : m;
  const pinnedCtx = ui.chatCtx || ([...th.msgs].reverse().find((x) => x.ctx) || {}).ctx;
  const pin = ctxInfo(pinnedCtx, th);
  const otherSeen = th.seen[side === "maker" ? "shopper" : "maker"];
  const myLast = [...th.msgs].reverse().find((x) => x.by === side);
  let prevDay = "", prevCtx = "";
  const bubbles = th.msgs.map((x) => {
    const mine = x.by === side;
    const dl = dayLabel(x.at);
    const sep = dl !== prevDay ? `<div class="day-sep"><span>${dl}</span></div>` : "";
    prevDay = dl;
    const ck = x.ctx ? x.ctx.kind + x.ctx.id : "";
    const ci = x.ctx && ck !== prevCtx ? ctxInfo(x.ctx, th) : null;
    if (x.ctx) prevCtx = ck;
    const warn = !mine && side === "shopper" && PAY_WORDS.test(x.text || "");
    return `${sep}<div class="msg ${mine ? "mine" : "theirs"}">
      ${ci ? `<span class="msg-about">${ci.icon} About: ${esc(ci.label)}</span>` : ""}
      <div class="bubble">${x.photo ? `<img src="${x.photo}" alt="Photo sent in chat" />` : ""}${x.text ? `<span>${esc(x.text)}</span>` : ""}</div>
      <small>${clock(x.at)}${mine && x === myLast && otherSeen && otherSeen >= x.at ? " · Seen" : ""}</small>
      ${warn ? `<div class="pay-warn">⚠️ On StyleSync you pay at pickup. Be careful about sending money before you see your piece.</div>` : ""}
    </div>`;
  }).join("");
  const f = ui.form;
  const lastCtx = ([...th.msgs].reverse().find((x) => x.ctx) || {}).ctx;
  const sameCtx = ui.chatCtx && lastCtx && lastCtx.kind === ui.chatCtx.kind && lastCtx.id === ui.chatCtx.id;
  const ctxNow = ui.chatCtx && !sameCtx ? ctxInfo(ui.chatCtx, th) : null;
  const quick = chatQuickReplies(side, pinnedCtx ? pinnedCtx.kind : null);
  const counterpart = side === "maker" ? th.shopperId : creatorAccountOf(th.makerId);
  return `${topbar(esc(other.name), { back: true, sub: side === "maker" ? "Shopper · " + esc(sh.area) : esc(m.style) + " · " + esc(m.area) })}
  <main class="screen chat-screen">
    <button class="chat-who" ${side === "maker" ? `data-action="open-user" data-id="${sh.id}"` : `data-action="open-maker" data-id="${m.id}"`}>
      ${side === "maker" ? personAvatar(sh, "xs") : avatar(m, "xs")}<span>${side === "maker" ? "View their profile" : "View shop"}</span><span class="chev">›</span></button>
    ${pin ? `<div class="pin-card">
      <div class="pin-top"><span>${pin.icon} <strong>${esc(pin.label)}</strong></span><span class="badge badge-soft">${esc(pin.status)}</span></div>
      ${pin.rows.map(([i, t]) => `<div class="pin-row"><span>${i}</span><span>${esc(t)}</span></div>`).join("")}
      <div class="pin-foot"><small>${side === "maker" ? "Check these details with the shopper before you start." : "Make sure these details are right before the maker starts."}</small><button class="link-btn sm" ${pin.open}>${pin.openLabel} ›</button></div>
    </div>` : ""}
    <p class="chat-safety">🔒 Keep chats here so there's a record. Payment happens at pickup, never in chat.</p>
    <div class="msgs">${bubbles || `<p class="empty sm">Say hi to ${esc(other.name)}.</p>`}</div>
    <div class="chat-quick">${quick.map((q) => `<button type="button" class="chip" data-action="chat-quick" data-text="${esc(q)}">${esc(q)}</button>`).join("")}</div>
    ${counterpart ? `<button class="link-btn sm demo-switch" data-action="chat-switch" data-acc="${counterpart}">🧪 Demo: reply as ${esc(other.name)}</button>` : ""}
    <form id="chatForm" class="composer" novalidate>
      ${ctxNow ? `<div class="about-chip">${ctxNow.icon} About: ${esc(ctxNow.label)} <button type="button" data-action="chat-ctx-clear" aria-label="Remove">✕</button></div>` : ""}
      ${ui.chatPhoto ? `<div class="chat-photo-prev"><img src="${ui.chatPhoto}" alt="Photo to send" /><button type="button" data-action="chat-photo-clear" aria-label="Remove photo">✕</button></div>` : ""}
      <div class="composer-row">
        <label class="attach" title="Attach a photo" aria-label="Attach a photo">📷<input type="file" accept="image/png, image/jpeg, image/webp" data-action="chat-photo" hidden /></label>
        <textarea id="chatText" name="text" rows="1" maxlength="500" placeholder="Write a message…">${esc(f.text || "")}</textarea>
        <button class="send-btn" type="submit" aria-label="Send">➤</button>
      </div>
    </form>
  </main>`;
}

function scrollChatEnd() {
  const s = $app.querySelector(".chat-screen");
  if (!s) return;
  s.scrollTop = s.scrollHeight;
  // Photos change the height once they load
  s.querySelectorAll(".bubble img").forEach((im) => { if (!im.complete) im.addEventListener("load", () => { s.scrollTop = s.scrollHeight; }, { once: true }); });
}
// Opens (or starts) the conversation between a shopper and a shop
function openChat(shopperId, makerId, ctx) {
  let th = threadById(threadId(shopperId, makerId));
  if (!th) {
    th = { id: threadId(shopperId, makerId), shopperId, makerId, seen: { shopper: null, maker: null }, msgs: [] };
    data.threads.push(th);
  }
  ui.form = {}; ui.chatPhoto = null;
  ui.chatCtx = ctx || null;
  go("chat", { id: th.id });
  scrollChatEnd();
}
// Bigger than profile photos, so reference pictures stay readable
function readChatPhoto(file, done) {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return toast("Please choose a JPG, PNG or WebP image");
  if (file.size > 8 * 1024 * 1024) return toast("That photo is over 8 MB");
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, 720 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    done(c.toDataURL("image/jpeg", 0.72));
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast("Couldn't read that image"); };
  img.src = url;
}

$app.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const a = el.dataset.action, ds = el.dataset;
  if (a === "open-messages") { ui.form = {}; go("messages"); }
  else if (a === "open-thread") { ui.form = {}; ui.chatCtx = null; ui.chatPhoto = null; go("chat", { id: ds.id }); scrollChatEnd(); }
  else if (a === "open-chat") {
    const ctx = ds.kind ? { kind: ds.kind, id: ds.ref } : null;
    if (myMakerId() && myMakerId() === ds.maker) return openChat(ds.shopper, ds.maker, ctx);
    if (!requireShopper("message makers")) return;
    openChat(me().id, ds.maker, ctx);
  } else if (a === "chat-quick") {
    const t = document.getElementById("chatText");
    if (t) { t.value = ds.text; t.focus(); t.setSelectionRange(t.value.length, t.value.length); }
  } else if (a === "chat-ctx-clear") { captureFormSafe(); ui.chatCtx = null; render(); scrollChatEnd(); }
  else if (a === "chat-photo-clear") { captureFormSafe(); ui.chatPhoto = null; render(); scrollChatEnd(); }
  else if (a === "chat-switch") {
    const acc = account(ds.acc);
    const id = ui.params.id;
    if (!acc) return;
    data.session = acc.id; persist();
    $app.dataset.view = ""; // don't carry the typed text over to the other account
    ui.history = []; ui.form = {}; ui.chatCtx = null; ui.chatPhoto = null;
    ui.view = "chat"; ui.params = { id };
    render(true); scrollChatEnd();
    toast(`Now viewing as ${acc.first || acc.name}`);
  }
});
function captureFormSafe() { if ($app.querySelector("#chatForm")) { const t = document.getElementById("chatText"); if (t) ui.form.text = t.value; } }

$app.addEventListener("change", (e) => {
  if (e.target.dataset.action !== "chat-photo") return;
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  readChatPhoto(file, (src) => { captureFormSafe(); ui.chatPhoto = src; render(); scrollChatEnd(); });
});

$app.addEventListener("keydown", (e) => {
  if (e.target.id === "chatText" && e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    e.target.form.requestSubmit();
  }
});

$app.addEventListener("submit", (e) => {
  if (e.target.id !== "chatForm") return;
  e.preventDefault();
  const th = threadById(ui.params.id), side = mySide(th);
  if (!th || !side) return;
  const text = String(new FormData(e.target).get("text") || "").trim().slice(0, 500);
  if (!text && !ui.chatPhoto) return toast("Write a message first");
  const at = new Date().toISOString();
  const lastCtx = ([...th.msgs].reverse().find((x) => x.ctx) || {}).ctx;
  const ctx = ui.chatCtx && !(lastCtx && lastCtx.kind === ui.chatCtx.kind && lastCtx.id === ui.chatCtx.id) ? ui.chatCtx : null;
  th.msgs.push({ id: th.id + "_" + Date.now().toString(36), by: side, text, photo: ui.chatPhoto || null, at, ctx });
  th.seen[side] = at;
  persist();
  e.target.reset();
  ui.form = {}; ui.chatPhoto = null; ui.chatCtx = null;
  render(); scrollChatEnd();
  const t = document.getElementById("chatText"); if (t) t.focus();
});


render(true);
