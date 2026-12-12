/* StyleSync app prototype
 * Vanilla JS, no build step, no database. All makers, items, events and
 * accounts below are SAMPLE DATA for demonstration.
 * Accounts, sessions, follows and reservations are saved in this browser's
 * localStorage so every visitor can try the full flow, including sign-up and login.
 */

// ---------- Sample data ----------
const USER_LOC = { name: "WMSU Main Campus", lat: 6.9131, lng: 122.0626 };

// Public venues only (never creators' homes). Coordinates are approximate.
const VENUES = {
  wmsu: { name: "WMSU Grandstand", area: "Normal Road, Baliwasan", lat: 6.9126, lng: 122.0634 },
  kcc: { name: "KCC Mall de Zamboanga, Activity Center", area: "Gov. Camins Ave, Canelar", lat: 6.9213, lng: 122.0797 },
  paseo: { name: "Paseo del Mar", area: "Zone IV, Pueblo", lat: 6.9018, lng: 122.0735 },
  plaza: { name: "Plaza Pershing", area: "Zone II, Pueblo", lat: 6.9066, lng: 122.0766 },
  pasonanca: { name: "Pasonanca Park", area: "Pasonanca", lat: 6.9531, lng: 122.0688 },
  tetuan: { name: "Tetuan café meetup point", area: "Tetuan (public café)", lat: 6.9182, lng: 122.0880 }
};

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

const ITEMS = {
  m1: [
    { id: "i11", name: "Patchwork denim jacket", price: 1200, type: "jacket", sizes: ["S", "M", "L"], stock: 3 },
    { id: "i12", name: "Retaso tote bag", price: 350, type: "bag", sizes: ["One size"], stock: 8 },
    { id: "i13", name: "Upcycled denim skirt", price: 650, type: "skirt", sizes: ["S", "M"], stock: 4 }
  ],
  m2: [
    { id: "i21", name: "Chavacano script tee", price: 450, type: "tee", sizes: ["S", "M", "L", "XL"], stock: 12 },
    { id: "i22", name: "Heavyweight hoodie", price: 950, type: "hoodie", sizes: ["M", "L", "XL"], stock: 6 },
    { id: "i23", name: "Boxy pocket tee", price: 420, type: "tee", sizes: ["S", "M", "L"], stock: 9 }
  ],
  m3: [
    { id: "i31", name: "Crochet halter top", price: 680, type: "top", sizes: ["XS", "S", "M"], stock: 4 },
    { id: "i32", name: "Bucket hat", price: 380, type: "hat", sizes: ["One size"], stock: 7 },
    { id: "i33", name: "Granny-square bag", price: 520, type: "bag", sizes: ["One size"], stock: 5 },
    { id: "i34", name: "Crochet cardigan", price: 1100, type: "jacket", sizes: ["S", "M"], stock: 2 }
  ],
  m4: [
    { id: "i41", name: "Vinta sail painted tee", price: 550, type: "tee", sizes: ["S", "M", "L"], stock: 6 },
    { id: "i42", name: "Hand-painted cap", price: 400, type: "hat", sizes: ["One size"], stock: 10 },
    { id: "i43", name: "Painted tote", price: 380, type: "bag", sizes: ["One size"], stock: 7 }
  ],
  m5: [
    { id: "i51", name: "Butterfly-sleeve blouse", price: 890, type: "top", sizes: ["S", "M", "L"], stock: 5 },
    { id: "i52", name: "Modern baro top", price: 990, type: "top", sizes: ["M", "L"], stock: 3 },
    { id: "i53", name: "Wrap skirt", price: 750, type: "skirt", sizes: ["S", "M", "L"], stock: 4 }
  ],
  m6: [
    { id: "i61", name: "Linen button-down", price: 780, type: "shirt", sizes: ["S", "M", "L", "XL"], stock: 8 },
    { id: "i62", name: "Cotton relaxed tee", price: 320, type: "tee", sizes: ["S", "M", "L", "XL"], stock: 15 },
    { id: "i63", name: "Linen shorts", price: 520, type: "skirt", sizes: ["S", "M", "L"], stock: 6 }
  ]
};

// Pop-ups this week. Day is a weekday number (0 = Sunday ... 6 = Saturday).
const SEED_POPUPS = [
  { id: "p1", title: "WMSU Org Fair Bazaar", venue: "wmsu", day: 5, start: "10:00", end: "17:00", makers: ["m1", "m3", "m5"] },
  { id: "p2", title: "Sunset Makers Market", venue: "paseo", day: 6, start: "16:00", end: "21:00", makers: ["m2", "m4", "m6"] },
  { id: "p3", title: "KCC Weekend Bazaar", venue: "kcc", day: 6, start: "10:00", end: "20:00", makers: ["m1", "m2", "m6"] },
  { id: "p4", title: "Crochet and Coffee Trunk Show", venue: "tetuan", day: 0, start: "14:00", end: "18:00", makers: ["m3"] },
  { id: "p5", title: "Pasonanca Sunday Market", venue: "pasonanca", day: 0, start: "07:00", end: "12:00", makers: ["m4", "m5"] },
  { id: "p6", title: "Plaza Pershing Night Pop-up", venue: "plaza", day: 4, start: "17:00", end: "21:00", makers: ["m2", "m4"] }
];


const STYLES = ["All", "Upcycled", "Streetwear", "Crochet", "Hand-painted", "Filipiniana-inspired", "Basics"];
const AREAS = ["Baliwasan", "Canelar", "Guiwan", "Pasonanca", "Pueblo", "San Jose", "Sta. Maria", "Sta. Catalina", "Tetuan", "Tumaga", "Putik", "Other"];
const ITEM_TYPES = [["tee", "T-shirt"], ["shirt", "Button-down"], ["top", "Top or blouse"], ["hoodie", "Hoodie"], ["jacket", "Jacket or cardigan"], ["skirt", "Skirt or shorts"], ["bag", "Bag"], ["hat", "Hat or cap"]];
const SIZES = ["XS", "S", "M", "L", "XL", "One size"];
const COLORS = ["#2f4f7a", "#b81d24", "#ee6326", "#7a4a2f", "#3f6b5a", "#6b3f7a", "#1b2838", "#a0522d"];
const STORE_KEY = "stylesync-demo-v2";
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

// ---------- State ----------
function defaultState() {
  const p1 = isoDate(nextDateForDay(5));
  const p4 = isoDate(nextDateForDay(0));
  const accounts = [
    ...SEED_SHOPPERS.map((s) => ({ ...s, role: "shopper", pw: hashPw(s.email, DEMO_PW), sample: true })),
    ...SEED_CREATORS.map((c) => ({ ...c, role: "creator", pw: hashPw(c.email, DEMO_PW), sample: true }))
  ];
  return {
    session: null,
    accounts,
    makers: MAKERS.map((m) => ({ ...m, verified: true })),
    items: JSON.parse(JSON.stringify(ITEMS)),
    reservations: [
      { code: "SS-4821", itemId: "i31", makerId: "m3", size: "S", popupId: "p1", shopperId: "s2", name: "Ana Reyes", status: "reserved", date: p1 },
      { code: "SS-3307", itemId: "i32", makerId: "m3", size: "One size", popupId: "p4", shopperId: "s3", name: "Joy Mendoza", status: "picked", date: p4 },
      { code: "SS-5190", itemId: "i33", makerId: "m3", size: "One size", popupId: "p4", shopperId: "s5", name: "Rhea Lim", status: "picked", date: p4 },
      { code: "SS-2648", itemId: "i41", makerId: "m4", size: "M", popupId: "p2", shopperId: "s1", name: "Crystal Dela Cruz", status: "picked", date: isoDate(nextDateForDay(6)) }
    ],
    creatorPopups: [],
    inventory: {}
  };
}
let saved;
try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { saved = null; }
const data = Object.assign(defaultState(), saved || {});
function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) {
    if (typeof toast === "function" && ui) toast("Browser storage is full. Try a smaller photo.");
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
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const peso = (n) => "₱" + Number(n).toLocaleString("en-PH");
const maker = (id) => data.makers.find((m) => m.id === id);
const itemsOf = (makerId) => data.items[makerId] || [];
const item = (makerId, itemId) => itemsOf(makerId).find((i) => i.id === itemId);
const initials = (name) => name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const isPro = (m) => !!(m && m.pro);
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

function km(a, b) {
  const R = 6371, toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function stockOf(it) {
  return data.inventory[it.id] != null ? data.inventory[it.id] : it.stock;
}

// Every pop-up, including unverified makers' (used for the creator's own dashboard)
function everyPopup() {
  const seeded = SEED_POPUPS.map((p) => ({ ...p, date: isoDate(nextDateForDay(p.day)) }));
  const mine = data.creatorPopups.map((p) => ({ ...p, isNew: true }));
  return [...seeded, ...mine].map((p) => ({ ...p, distance: km(USER_LOC, VENUES[p.venue]) }));
}
// What shoppers see: only pop-ups with at least one verified maker, listing verified makers only
function allPopups() {
  return everyPopup()
    .map((p) => ({ ...p, makers: p.makers.filter((id) => maker(id) && maker(id).verified) }))
    .filter((p) => p.makers.length);
}
function rankedPopups() {
  let list = allPopups();
  if (ui.style !== "All") list = list.filter((p) => p.makers.some((id) => maker(id).style === ui.style));
  const byDate = (a, b) => (a.date + a.start).localeCompare(b.date + b.start);
  list.sort(ui.sort === "distance" ? (a, b) => a.distance - b.distance || byDate(a, b) : (a, b) => byDate(a, b) || a.distance - b.distance);
  return list;
}
function popupsForMaker(id, includeHidden = false) {
  return (includeHidden ? everyPopup() : allPopups())
    .filter((p) => p.makers.includes(id))
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}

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
  toast.t = setTimeout(() => { ui.toast = null; const t = $app.querySelector(".toast"); if (t) t.remove(); }, 2400);
}
// Guests can browse, but following and reserving need an account
function requireShopper(reason) {
  if (role() === "shopper") return true;
  if (role() === "creator") { toast("Log in with a shopper account to " + reason); return false; }
  go("login", { reason: "Log in or sign up to " + reason + "." });
  return false;
}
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
  // Stylized projection: slightly compressed north-south so the whole city fits the card
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * MW;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * MH;
  return [x, y];
}
function mapSVG(popups) {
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
  const ranked = popups.map((p) => p.id);
  const byVenue = {};
  popups.forEach((p) => { (byVenue[p.venue] = byVenue[p.venue] || []).push(p); });

  let pins = "";
  Object.entries(byVenue).forEach(([vid, list]) => {
    const [x, y] = proj(VENUES[vid].lat, VENUES[vid].lng);
    const first = list[0];
    const n = ranked.indexOf(first.id) + 1;
    const active = list.some((p) => p.id === ui.activePin);
    const fresh = list.some((p) => p.isNew);
    pins += `<g class="pin ${active ? "active" : ""}" data-action="pin" data-id="${first.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" role="button" aria-label="${esc(first.title)}">
      <circle class="halo" r="16"/>
      <path d="M0 4 C-9 -6 -10 -12 -10 -15 A10 10 0 1 1 10 -15 C10 -12 9 -6 0 4 Z" fill="${fresh ? "#ee6326" : "#b81d24"}" stroke="#fff" stroke-width="2"/>
      <text y="-11.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${list.length > 1 ? n + "+" : n}</text>
    </g>`;
  });
  const [ux, uy] = proj(USER_LOC.lat, USER_LOC.lng);
  return `<svg viewBox="0 0 ${MW} ${MH}" role="img" aria-label="Map of pop-ups near ${esc(USER_LOC.name)}">
    <rect width="${MW}" height="${MH}" fill="#efe7d8"/>
    <g fill="#e6dccb">${[[40, 40, 70, 40], [150, 20, 90, 50], [270, 60, 80, 45], [60, 130, 60, 40], [300, 150, 70, 40], [170, 110, 60, 50]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join("")}</g>
    <path d="${waterPath}" fill="#cfdde6"/>
    <path d="${water.length ? "M" + water.map((p) => p.join(" ")).join(" L") : ""}" stroke="#b9cbd6" stroke-width="2" fill="none"/>
    ${roads.map((d) => `<path d="${d}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}
    ${labels.map(([t, la, ln]) => { const [x, y] = proj(la, ln); return `<text x="${x}" y="${y}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="${t.includes("STRAIT") ? "#7f9bb0" : "#b3a68f"}">${t}</text>`; }).join("")}
    <g transform="translate(${ux} ${uy})"><circle r="14" fill="rgba(27,40,56,0.15)"/><circle r="6" fill="#1b2838" stroke="#fff" stroke-width="2.5"/></g>
    <text x="${ux - 58}" y="${uy + 20}" font-size="8.5" font-weight="700" fill="#1b2838">YOU · WMSU</text>
    ${pins}
  </svg>`;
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
  const right = u
    ? `<button class="me-btn" data-action="tab" data-view="profile" aria-label="My profile">${personAvatar(u, "xs")}</button>`
    : `<span class="demo-pill">Demo</span>`;
  return `<header class="topbar">${left}<h2>${title}${opts.sub ? `<span class="sub">${opts.sub}</span>` : ""}</h2>${right}</header>`;
}

function tabbar() {
  const r = role();
  const u = me();
  const myRes = u ? data.reservations.filter((x) => x.shopperId === u.id && x.status === "reserved").length : 0;
  const creatorPending = r === "creator" ? data.reservations.filter((x) => x.makerId === myMakerId() && x.status === "reserved").length : 0;
  const tabs = r === "creator"
    ? [["creator-home", "▦", "Dashboard", creatorPending], ["creator-new", "＋", "New pop-up", 0], ["creator-pro", "★", "Pro", 0], ["profile", "☺", "Profile", 0]]
    : r === "shopper"
      ? [["explore", "◎", "Explore", 0], ["following", "♥", "Following", 0], ["reservations", "▤", "Reserved", myRes], ["profile", "☺", "Profile", 0]]
      : [["explore", "◎", "Explore", 0], ["login", "→", "Log in", 0], ["signup", "＋", "Sign up", 0]];
  const map = { popup: "explore", maker: "explore", followers: r === "creator" ? "creator-home" : "explore", user: r === "creator" ? "creator-home" : "explore",
    "edit-profile": "profile", "change-password": "profile", "delete-account": "profile", "creator-item": "creator-pro", reserved: "reservations" };
  const current = map[ui.view] || ui.view;
  return `<nav class="tabbar" aria-label="App sections">${tabs.map(([v, i, l, c]) =>
    `<button class="tab ${current === v ? "active" : ""}" data-action="tab" data-view="${v}">
      <span class="ti" aria-hidden="true">${i}</span>${l}${c ? `<span class="count">${c}</span>` : ""}</button>`).join("")}</nav>`;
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
  const val = f.dob != null ? f.dob : (u && u.dob) || "";
  return `<div class="form-group"><span class="group-title">Date of birth</span>
    <div class="field"><label for="fDob">Birthday</label><input id="fDob" name="dob" type="date" autocomplete="bday" min="${yearsAgo(100)}" max="${yearsAgo(MIN_AGE[r])}" value="${esc(val)}" required /></div>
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
        <div class="info-row"><span class="ii">✉️</span><div><strong>${esc(u.email)}</strong><small>Login email · joined ${fmtMonth(u.joined)}</small></div></div>
      </div>
      <div class="account-actions">
        <button class="btn btn-outline" data-action="go" data-view="change-password">🔑 Change password</button>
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
      ${profileStats([[Object.keys(followsOf(u)).length, "Following", `data-action="tab" data-view="following"`], [mine.filter((r) => r.status === "reserved").length, "Reserved", `data-action="tab" data-view="reservations"`], [mine.filter((r) => r.status === "picked").length, "Picked up"]])}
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
      ${profileStats([[fs.length, "Followers", `data-action="open-followers" data-id="${m.id}"`], [itemsOf(m.id).length, "Pieces"], [popupsForMaker(m.id, true).length, "Pop-ups"]])}
      <button class="btn btn-outline btn-block" data-action="go" data-view="edit-profile">✎ Edit shop profile</button>
      ${m.verified ? `<button class="btn btn-outline btn-block" style="margin-top:0.5rem" data-action="preview-shop" data-id="${m.id}">👁 See my shop as shoppers do</button>` : ""}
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
      <div class="field"><label for="dlPw">Enter your password to confirm</label><input id="dlPw" name="password" type="password" autocomplete="current-password" value="${esc(f.password || "")}" required /></div>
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
    ${own && top.length ? `<div class="insight"><strong>What your followers like</strong>${top.map(([s, n]) => `<span>${esc(s)} <b>${n}</b></span>`).join("")}</div>` : ""}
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
function popupCard(p, rank) {
  const d = parseISO(p.date);
  const v = VENUES[p.venue];
  return `<button class="popup-card" data-action="open-popup" data-id="${p.id}">
    <div class="date-tile"><span class="d">${DAY[d.getDay()]}</span><span class="n">${d.getDate()}</span></div>
    <div class="body">
      <h4>${esc(p.title)}</h4>
      <div class="meta">${esc(v.name)} · ${fmtTime(p.start)}–${fmtTime(p.end)}</div>
      <div class="row">
        ${p.isNew ? `<span class="badge badge-new">NEW</span>` : ""}
        ${p.hidden ? `<span class="badge badge-wait">Hidden until verified</span>` : ""}
        ${p.makers.filter(maker).slice(0, 3).map((id) => `<span class="badge badge-soft">${esc(maker(id).style)}</span>`).join("")}
      </div>
    </div>
    <div style="text-align:right"><div class="dist">${p.distance.toFixed(1)} km</div>${rank ? `<div class="rank">#${rank}</div>` : ""}</div>
  </button>`;
}

function viewExplore() {
  const list = rankedPopups();
  const u = me();
  return `${topbar(u && u.role === "shopper" ? `Hi, ${esc(u.name.split(" ")[0])}` : "This week near you", { sub: `${list.length} pop-ups this week · Zamboanga City` })}
  <main class="screen">
    ${role() === "guest" ? `<div class="guest-banner"><span>Browsing as a guest.</span><button class="link-btn" data-action="go" data-view="signup">Sign up</button> to follow and reserve.</div>` : ""}
    ${role() === "creator" ? `<div class="guest-banner"><span>Shopper preview of the map.</span><button class="link-btn" data-action="tab" data-view="creator-home">Back to dashboard</button></div>` : ""}
    <div class="loc-row">📍 Showing distance from <strong>${esc(USER_LOC.name)}</strong></div>
    <div class="map-wrap">${mapSVG(list)}<span class="map-caption">Stylized map · approximate locations</span></div>
    <div class="chips" role="group" aria-label="Filter by style">
      ${STYLES.map((s) => `<button class="chip ${ui.style === s ? "on" : ""}" data-action="style" data-style="${esc(s)}">${esc(s)}</button>`).join("")}
    </div>
    <div class="fair-banner"><span aria-hidden="true">⚖️</span> Ranked by distance and date only. No one can pay to rank higher.</div>
    <div class="section-title">
      <h3>Pop-ups</h3>
      <select class="select-sm" data-action="sort" aria-label="Sort pop-ups">
        <option value="distance" ${ui.sort === "distance" ? "selected" : ""}>Nearest first</option>
        <option value="date" ${ui.sort === "date" ? "selected" : ""}>Soonest first</option>
      </select>
    </div>
    ${list.length ? list.map((p, i) => popupCard(p, i + 1)).join("") : `<div class="empty"><span class="ei">🔍</span>No pop-ups for this style this week. Try another filter.</div>`}
  </main>`;
}

function viewPopup() {
  const p = allPopups().find((x) => x.id === ui.params.id) || everyPopup().find((x) => x.id === ui.params.id);
  if (!p) return viewExplore();
  const v = VENUES[p.venue];
  const maps = `https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}`;
  const ms = p.makers.map(maker).filter((m) => m && (m.verified || m.id === myMakerId()));
  return `${topbar("Pop-up", { back: true })}
  <main class="screen no-pad">
    <div class="hero-band">
      ${p.isNew ? `<span class="badge">NEW · just posted</span>` : `<span class="badge">${p.distance.toFixed(1)} km away</span>`}
      <h1>${esc(p.title)}</h1>
      <p>${fmtDay(p.date)} · ${fmtTime(p.start)}–${fmtTime(p.end)}</p>
    </div>
    <div class="pad">
      <div class="info-grid">
        <div class="info-row"><span class="ii">📍</span><div><strong>${esc(v.name)}</strong><small>${esc(v.area)} · ${p.distance.toFixed(1)} km from ${esc(USER_LOC.name)}</small></div></div>
        <div class="info-row"><span class="ii">💳</span><div><strong>Pay at the pop-up</strong><small>GCash or cash, directly to the maker</small></div></div>
      </div>
      <p class="safety">🛡️ StyleSync only maps public venues and meetup points, never a creator's home address.</p>
      <a class="btn btn-outline btn-block" href="${maps}" target="_blank" rel="noopener">🧭 Get directions</a>
      <div class="section-title" style="margin-top:1.2rem"><h3>Makers at this pop-up</h3><span>${ms.filter((m) => m.verified).length} verified</span></div>
      ${ms.map((m) => `<button class="maker-row" data-action="open-maker" data-id="${m.id}">
        ${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong><span>${esc(m.style)} · ${itemsOf(m.id).length} pieces</span></div>
        ${m.verified ? `<span class="badge badge-verified">✓ Verified</span>` : `<span class="badge badge-wait">Pending</span>`}<span class="chev">›</span></button>`).join("")}
    </div>
  </main>`;
}

function viewMaker() {
  const m = maker(ui.params.id);
  if (!m) return viewExplore();
  const u = me();
  const following = !!(u && followsOf(u)[m.id]);
  const ups = popupsForMaker(m.id, m.id === myMakerId());
  const fs = followersOf(m.id);
  const own = m.id === myMakerId();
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
      ${own ? `<div class="follow-row"><button class="btn btn-light" data-action="tab" data-view="creator-home">This is your shop · Dashboard</button></div>` : `<div class="follow-row">
        <button class="btn ${following ? "btn-ghost" : "btn-light"}" data-action="follow" data-id="${m.id}">${following ? "✓ Following" : "♥ Follow for pop-up alerts"}</button>
      </div>`}
    </div>
    <div class="pad">
      <div class="section-title"><h3>Next pop-ups</h3><span>${ups.length}</span></div>
      ${ups.map((p, i) => popupCard(p, i + 1)).join("") || `<p class="empty">No pop-ups scheduled this week.</p>`}
      <div class="section-title" style="margin-top:0.8rem"><h3>Pieces</h3><span>${own ? "Your catalog" : "Tap to reserve"}</span></div>
      ${itemsOf(m.id).length ? `<div class="item-grid">
        ${itemsOf(m.id).map((it) => { const st = stockOf(it); return `<button class="item-card" data-action="open-item" data-maker="${m.id}" data-item="${it.id}" ${st <= 0 || own ? "disabled" : ""}>
          <div class="item-art" style="${artBg(m.color)}">${garment(it.type, m.color)}</div>
          <div class="ib"><strong>${esc(it.name)}</strong><span class="price">${peso(it.price)}</span><div class="stock">${st > 0 ? `${st} left` : "Sold out"}</div></div>
        </button>`; }).join("")}
      </div>` : `<p class="empty">No pieces listed yet.</p>`}
    </div>
  </main>`;
}

function sheetReserve() {
  const s = ui.sheet;
  const m = maker(s.makerId), it = item(s.makerId, s.itemId);
  const ups = popupsForMaker(m.id);
  if (!s.popupId && ups.length) s.popupId = ups[0].id;
  if (!s.size && it.sizes.length === 1) s.size = it.sizes[0];
  const ready = s.size && s.popupId;
  return `<div class="sheet-backdrop" data-action="close-sheet">
    <div class="sheet" role="dialog" aria-modal="true" aria-label="Reserve ${esc(it.name)}" data-stop>
      <div class="grab"></div>
      <div class="sheet-item">
        <div class="item-art" style="${artBg(m.color)}">${garment(it.type, m.color)}</div>
        <div><h3>${esc(it.name)}</h3><div class="price" style="color:var(--crimson);font-weight:700">${peso(it.price)}</div><small style="color:var(--muted)">by ${esc(m.name)} · ${stockOf(it)} left</small></div>
      </div>
      <div class="field"><span class="lbl">Size</span><div class="size-row">
        ${it.sizes.map((z) => `<button class="size ${s.size === z ? "on" : ""}" data-action="size" data-size="${esc(z)}">${esc(z)}</button>`).join("")}
      </div></div>
      <div class="field"><span class="lbl">Pick up at</span>
        ${ups.length ? ups.map((p) => `<label class="radio-card ${s.popupId === p.id ? "on" : ""}">
          <input type="radio" name="pickup" value="${p.id}" data-action="pickup" ${s.popupId === p.id ? "checked" : ""}/>
          <span><strong>${esc(p.title)}</strong><small>${fmtDay(p.date)} · ${fmtTime(p.start)} · ${esc(VENUES[p.venue].name)}</small></span></label>`).join("")
          : `<p class="empty">This maker has no pop-up scheduled this week.</p>`}
      </div>
      <div class="reserve-as">${personAvatar(me(), "xs")}<span>Reserving as <strong>${esc(me().name)}</strong></span></div>
      <p class="pay-note">💳 No payment now. Pay the maker at the pop-up by GCash or cash when you pick it up. Reservations are held until the pop-up ends.</p>
      <button class="btn btn-primary btn-block" data-action="confirm-reserve" ${ready ? "" : "disabled"}>Reserve for pickup</button>
    </div>
  </div>`;
}

function viewReserved() {
  const r = data.reservations.find((x) => x.code === ui.params.code);
  if (!r) return viewExplore();
  const m = maker(r.makerId), it = item(r.makerId, r.itemId), p = everyPopup().find((x) => x.id === r.popupId);
  return `${topbar("Reserved", { back: true })}
  <main class="screen">
    <div class="confirm">
      <div class="check">✓</div>
      <h2>You're all set!</h2>
      <p>${esc(it.name)} (${esc(r.size)}) is reserved with <strong>${esc(m.name)}</strong>.</p>
      <div class="code">${r.code}</div>
      <p>Show this code at <strong>${esc(p ? p.title : "the pop-up")}</strong>${p ? `, ${fmtDay(p.date)} from ${fmtTime(p.start)} at ${esc(VENUES[p.venue].name)}` : ""}. Pay ${peso(it.price)} by GCash or cash when you pick it up.</p>
      <button class="btn btn-primary btn-block" data-action="tab" data-view="reservations">See my reservations</button>
      <p class="note-sm">Tip: log out and log in as the creator (${m.id === "m3" ? "Puntada Crochet" : esc(m.name)}) to see this reservation arrive on their dashboard.</p>
    </div>
  </main>`;
}

function resCard(r, forCreator, compact) {
  const m = maker(r.makerId), it = item(r.makerId, r.itemId), p = everyPopup().find((x) => x.id === r.popupId);
  if (!m || !it) return "";
  const buyer = account(r.shopperId);
  const who = forCreator
    ? (buyer && !compact ? `Reserved by <button class="link-btn inline" data-action="open-user" data-id="${buyer.id}">${esc(buyer.name)}</button>` : `Reserved by ${esc(r.name)}`)
    : esc(m.name);
  return `<div class="res-card">
    <div class="top"><div><strong>${esc(it.name)}</strong> · ${esc(r.size)}<div class="muted">${who} · ${peso(it.price)}</div></div>
      <span class="status ${r.status}">${r.status === "picked" ? "Picked up" : "Reserved"}</span></div>
    <div class="muted" style="margin-top:0.35rem">📍 ${esc(p ? p.title : "Pop-up")} · ${p ? fmtDay(p.date) + " · " + fmtTime(p.start) : ""}</div>
    <div class="muted">Code <strong style="color:var(--ink)">${r.code}</strong></div>
    ${r.status === "reserved" && !compact ? `<div class="res-actions">
      ${forCreator ? `<button class="btn btn-primary" data-action="mark-picked" data-code="${r.code}">Mark picked up and paid</button>` : `<button class="btn btn-outline" data-action="cancel-res" data-code="${r.code}">Cancel reservation</button>`}
    </div>` : ""}
  </div>`;
}

function viewReservations() {
  const u = me();
  if (!u) return viewLogin();
  const mine = data.reservations.filter((r) => r.shopperId === u.id);
  return `${topbar("My reservations", { sub: "Pay and pick up at the pop-up" })}
  <main class="screen">
    ${mine.length ? mine.slice().reverse().map((r) => resCard(r, false)).join("")
      : `<div class="empty"><span class="ei">🧺</span>No reservations yet.<br/>Open a maker on the Explore tab and reserve a piece.</div>`}
  </main>`;
}

function viewFollowing() {
  const u = me();
  if (!u) return viewLogin();
  const ms = Object.keys(followsOf(u)).map(maker).filter(Boolean);
  const alerts = ms.flatMap((m) => popupsForMaker(m.id).map((p) => ({ m, p })));
  alerts.sort((a, b) => (a.p.date + a.p.start).localeCompare(b.p.date + b.p.start));
  return `${topbar("Following", { sub: "Pop-up alerts from makers you follow" })}
  <main class="screen">
    <div class="section-title"><h3>Upcoming alerts</h3><span>${alerts.length}</span></div>
    ${alerts.length ? alerts.map(({ m, p }) => `<button class="alert-card" data-action="open-popup" data-id="${p.id}">
      ${avatar(m)}<span><strong>${esc(m.name)}</strong> will be at <strong>${esc(p.title)}</strong>
      <small>${fmtDay(p.date)} · ${fmtTime(p.start)} · ${p.distance.toFixed(1)} km away</small></span></button>`).join("")
      : `<div class="empty"><span class="ei">🔔</span>Follow makers to get alerts when they post a pop-up.</div>`}
    <div class="section-title" style="margin-top:1rem"><h3>Makers you follow</h3><span>${ms.length}</span></div>
    ${followedMakersList(u)}
  </main>`;
}

// ----- Creator side -----
function viewCreatorHome() {
  const u = me();
  if (!u || u.role !== "creator") return viewLogin();
  const m = maker(u.makerId);
  const res = data.reservations.filter((r) => r.makerId === m.id);
  const pending = res.filter((r) => r.status === "reserved");
  const ups = popupsForMaker(m.id, true).map((p) => ({ ...p, hidden: !m.verified }));
  const fs = followersOf(m.id);
  return `${topbar("Creator dashboard", { sub: esc(m.name) })}
  <main class="screen">
    ${m.verified ? "" : `<div class="verify-card">
      <strong>⏳ Your shop is waiting for verification</strong>
      <span>The StyleSync team checks every creator before their pop-ups appear on the shopper map (DTI registration, or a short meetup and photos of your work in progress). You can set up your pieces and pop-ups now.</span>
      <button class="btn btn-light" data-action="simulate-verify">Simulate approval (demo)</button>
    </div>`}
    <div class="creator-head">${avatar(m)}<div><strong>${esc(m.name)} ${isPro(m) ? `<span class="badge badge-pro">PRO</span>` : ""}</strong><span>${m.verified ? "✓ Verified local maker" : "Verification pending"} · ${esc(m.area)}</span></div></div>
    ${profileStats([[ups.length, "Pop-ups this week"], [pending.length, "To pick up"], [fs.length, "Followers ›", `data-action="open-followers" data-id="${m.id}"`]])}
    ${fs.length ? `<button class="followers-strip" data-action="open-followers" data-id="${m.id}">${avatarStack(fs)}<span><strong>${esc(fs[0].name)}</strong>${fs.length > 1 ? ` and ${fs.length - 1} others follow your shop` : " follows your shop"}</span><span class="chev">›</span></button>` : ""}
    <div class="two-btn">
      <button class="btn btn-primary" data-action="tab" data-view="creator-new">＋ Post a pop-up</button>
      <button class="btn btn-outline" data-action="go" data-view="creator-item">＋ Add a piece</button>
    </div>
    <div class="section-title" style="margin-top:1.2rem"><h3>Reservations</h3><span>${pending.length} waiting</span></div>
    ${res.length ? res.slice().reverse().map((r) => resCard(r, true)).join("") : `<p class="empty">No reservations yet.</p>`}
    <div class="section-title" style="margin-top:1rem"><h3>Your pop-ups</h3><span>${ups.length}</span></div>
    ${ups.length ? ups.map((p) => popupCard(p)).join("") : `<p class="empty">No pop-ups yet. Post one so followers get an alert.</p>`}
    <div class="section-title" style="margin-top:1rem"><h3>Your pieces</h3><span>${itemsOf(m.id).length}</span></div>
    ${itemsOf(m.id).length ? itemsOf(m.id).map((it) => `<div class="inv-row">
        <div class="item-art" style="${artBg(m.color)}">${garment(it.type, m.color)}</div>
        <div class="body"><strong>${esc(it.name)}</strong><div style="color:var(--muted);font-size:0.75rem">${peso(it.price)} · ${esc(it.sizes.join(", "))}</div></div>
        <span class="stock-pill">${stockOf(it)} left</span></div>`).join("") : `<p class="empty">Add your first piece so shoppers can reserve it.</p>`}
  </main>`;
}

function viewCreatorItem() {
  const f = ui.form;
  const sizes = f.sizes || [];
  return `${topbar("Add a piece", { back: true, sub: "Shoppers can reserve it for your pop-ups" })}
  <main class="screen">
    ${errorBox()}
    <form id="itemForm" novalidate>
      <div class="field"><label for="itName">Piece name</label><input id="itName" name="name" maxlength="40" placeholder="e.g. Crochet tube top" value="${esc(f.name || "")}" required /></div>
      <div class="field"><label for="itType">Type</label><select id="itType" name="type">${ITEM_TYPES.map(([v, l]) => `<option value="${v}" ${f.type === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem">
        <div class="field"><label for="itPrice">Price (₱)</label><input id="itPrice" name="price" type="number" min="50" max="20000" step="10" value="${esc(f.price || "")}" required /></div>
        <div class="field"><label for="itStock">Pieces in stock</label><input id="itStock" name="stock" type="number" min="1" max="200" value="${esc(f.stock || "1")}" required /></div>
      </div>
      <div class="field"><span class="lbl">Sizes</span><div class="size-row">
        ${SIZES.map((z) => `<button type="button" class="size ${sizes.includes(z) ? "on" : ""}" data-action="pick-size" data-size="${z}">${z}</button>`).join("")}</div></div>
      <button class="btn btn-primary btn-block" type="submit">Add to my shop</button>
    </form>
  </main>`;
}

function viewCreatorNew() {
  const u = me();
  if (!u || u.role !== "creator") return viewLogin();
  const m = maker(u.makerId);
  const today = isoDate(new Date());
  const fs = followersOf(m.id).length;
  return `${topbar("Post a pop-up", { sub: m.verified ? "It appears on the shopper map right away" : "Goes public once you're verified" })}
  <main class="screen">
    <form id="newPopup" novalidate>
      <div class="field"><label for="npTitle">Pop-up name</label><input id="npTitle" name="title" required maxlength="50" placeholder="e.g. Crochet Picnic Pop-up" /></div>
      <div class="field"><label for="npVenue">Public venue</label>
        <select id="npVenue" name="venue">${Object.entries(VENUES).map(([id, v]) => `<option value="${id}">${esc(v.name)}</option>`).join("")}</select></div>
      <p class="safety">🛡️ For your safety, you can only choose public venues and meetup points. Your home address is never shown.</p>
      <div class="field"><label for="npDate">Date</label><input id="npDate" name="date" type="date" min="${today}" value="${isoDate(nextDateForDay(6))}" required /></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem">
        <div class="field"><label for="npStart">Starts</label><input id="npStart" name="start" type="time" value="15:00" required /></div>
        <div class="field"><label for="npEnd">Ends</label><input id="npEnd" name="end" type="time" value="19:00" required /></div>
      </div>
      <p class="pay-note">🔔 ${m.verified ? `Your ${fs} ${fs === 1 ? "follower gets" : "followers get"} an alert when you post.` : "Followers get alerts once your shop is verified."} Posting is free on every plan.</p>
      <button class="btn btn-primary btn-block" type="submit">Publish to the map</button>
    </form>
  </main>`;
}

function viewCreatorPro() {
  const u = me();
  if (!u || u.role !== "creator") return viewLogin();
  const m = maker(u.makerId);
  const its = itemsOf(m.id);
  const pro = isPro(m);
  return `${topbar("StyleSync Pro", { sub: "Tools for creators. Never paid ranking." })}
  <main class="screen">
    <div class="pro-card">
      <span class="badge badge-pro" style="background:rgba(255,255,255,0.18)">FOR CREATORS</span>
      <h3>Run your shop, not your DMs.</h3>
      <div class="pp">₱149<span>/month</span></div>
      <ul>
        <li>Inventory tracking that updates your "pieces left"</li>
        <li>Custom shop page and branding</li>
        <li>Reservation management and follower insights</li>
      </ul>
      <button class="btn ${pro ? "btn-ghost" : "btn-light"} btn-block" data-action="toggle-pro">${pro ? "✓ Pro active (demo) · Turn off" : "Try Pro (demo, no payment)"}</button>
    </div>
    <div class="section-title"><h3>Inventory</h3><span>${pro ? "Tap + or − to update stock" : "Pro feature"}</span></div>
    ${its.length ? `<div class="${pro ? "" : "locked"}">
      ${its.map((it) => `<div class="inv-row">
        <div class="item-art" style="${artBg(m.color)}">${garment(it.type, m.color)}</div>
        <div class="body"><strong>${esc(it.name)}</strong><div style="color:var(--muted);font-size:0.75rem">${peso(it.price)}</div></div>
        <div class="stepper"><button data-action="inv" data-item="${it.id}" data-d="-1" aria-label="Decrease stock" ${pro ? "" : "disabled"}>−</button><span>${stockOf(it)}</span><button data-action="inv" data-item="${it.id}" data-d="1" aria-label="Increase stock" ${pro ? "" : "disabled"}>+</button></div>
      </div>`).join("")}
    </div>` : `<p class="empty">Add pieces from your dashboard first.</p>`}
    <p class="note-sm">Basic is free forever: profile, pop-up listings and reservations. Pro never changes your place on the map.</p>
  </main>`;
}

// ---------- Render ----------
function render(scrollTop) {
  const views = {
    welcome: viewWelcome, login: viewLogin, signup: viewSignup,
    explore: viewExplore, popup: viewPopup, maker: viewMaker, reserved: viewReserved,
    reservations: viewReservations, following: viewFollowing,
    profile: viewProfile, "edit-profile": viewEditProfile, "change-password": viewChangePassword, "delete-account": viewDeleteAccount, followers: viewFollowers, user: viewUser,
    "creator-home": viewCreatorHome, "creator-new": viewCreatorNew, "creator-pro": viewCreatorPro, "creator-item": viewCreatorItem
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
    (ui.toast ? `<div class="toast" role="status">${esc(ui.toast)}</div>` : "");

  const screen = $app.querySelector(".screen");
  if (screen) screen.scrollTop = keep;
  if (ui.errorField) { const bad = $app.querySelector(`form [name="${ui.errorField}"]`); if (bad) bad.classList.add("invalid"); }
  ["suPw", "cpNew"].forEach(updateMeter);
  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) { el.focus(); if (selStart != null && el.setSelectionRange) try { el.setSelectionRange(selStart, selStart); } catch (e) { /* not a text input */ } }
  }
}

// Keep typed values when a form re-renders (errors, chip toggles)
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
    if (el) { el.classList.add("invalid"); el.focus(); el.scrollIntoView({ block: "center" }); }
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
  const first = cleanName(f.get("first")), middle = cleanName(f.get("middle")), last = cleanName(f.get("last")), dob = String(f.get("dob") || "");
  if (first.length < 1) return { error: "Please enter your first name.", field: "first" };
  if (!validName(first)) return { error: "Your first name can only use letters, spaces, hyphens, apostrophes and periods.", field: "first" };
  if (middle && !validName(middle)) return { error: "Your middle name can only use letters, spaces, hyphens, apostrophes and periods.", field: "middle" };
  if (last.length < 1) return { error: "Please enter your last name.", field: "last" };
  if (!validName(last)) return { error: "Your last name can only use letters, spaces, hyphens, apostrophes and periods.", field: "last" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return { error: "Please enter your date of birth.", field: "dob" };
  const age = ageOn(dob);
  if (parseISO(dob) > new Date()) return { error: "Your birthday can't be in the future.", field: "dob" };
  if (age > 100) return { error: "Please check your date of birth.", field: "dob" };
  if (age < MIN_AGE[r]) return { error: r === "creator" ? "Creators must be 18 or older to sell on StyleSync." : "You must be 13 or older to use StyleSync.", field: "dob" };
  return { value: { first, middle, last, dob } };
}

// ---------- Events ----------
$app.addEventListener("click", (e) => {
  const sheet = e.target.closest("[data-stop]");
  const el = e.target.closest("[data-action]");
  if (!el) return;
  // Clicks inside the sheet should not close it
  if (el.dataset.action === "close-sheet" && sheet) return;
  const a = el.dataset.action;

  if (a === "tab") { ui.form = {}; tab(el.dataset.view); }
  else if (a === "go") { ui.form = {}; go(el.dataset.view); }
  else if (a === "go-replace") { ui.form = {}; ui.view = el.dataset.view; ui.params = {}; ui.error = null; ui.errorField = null; render(true); }
  else if (a === "back") back();
  else if (a === "signup-role") { ui.form = {}; go("signup", { role: el.dataset.role }); }
  else if (a === "toggle-pw") {
    const inp = document.getElementById(el.dataset.for);
    if (inp) { inp.type = inp.type === "password" ? "text" : "password"; el.textContent = inp.type === "password" ? "Show" : "Hide"; }
  } else if (a === "pick-style") {
    captureForm();
    const cur = ui.form.styles || (me() && me().styles) || [];
    const s = el.dataset.style;
    ui.form.styles = cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s];
    render();
  } else if (a === "pick-size") {
    captureForm();
    const cur = ui.form.sizes || [];
    const s = el.dataset.size;
    ui.form.sizes = cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s];
    render();
  } else if (a === "remove-photo") {
    captureForm(); ui.form.photo = ""; render();
  } else if (a === "demo-login") {
    const acc = data.accounts.find((x) => x.email === el.dataset.email);
    if (acc) login(acc);
  } else if (a === "logout") {
    const name = me() ? me().first || me().name.split(" ")[0] : "";
    data.session = null; persist();
    ui.history = []; ui.view = "welcome"; ui.params = {}; ui.form = {};
    render(true);
    toast(`Logged out. See you, ${name}!`);
  } else if (a === "style") { ui.style = el.dataset.style; render(); }
  else if (a === "pin") {
    ui.activePin = el.dataset.id; render();
    const card = $app.querySelector(`.popup-card[data-id="${el.dataset.id}"]`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  else if (a === "open-popup") go("popup", { id: el.dataset.id });
  else if (a === "open-maker") go("maker", { id: el.dataset.id });
  else if (a === "preview-shop") go("maker", { id: el.dataset.id });
  else if (a === "open-followers") go("followers", { id: el.dataset.id });
  else if (a === "open-user") go("user", { id: el.dataset.id });
  else if (a === "follow") {
    if (!requireShopper("follow makers")) return;
    const u = me(), id = el.dataset.id;
    u.follows = { ...followsOf(u) };
    if (u.follows[id]) delete u.follows[id]; else u.follows[id] = isoDate(new Date());
    persist();
    toast(u.follows[id] ? `You'll get alerts from ${maker(id).name}` : `Unfollowed ${maker(id).name}`);
  } else if (a === "open-item") {
    if (!requireShopper("reserve pieces")) return;
    ui.sheet = { makerId: el.dataset.maker, itemId: el.dataset.item, size: null, popupId: null };
    render();
  } else if (a === "close-sheet") { ui.sheet = null; render(); }
  else if (a === "size") { ui.sheet.size = el.dataset.size; render(); }
  else if (a === "confirm-reserve") {
    const s = ui.sheet, it = item(s.makerId, s.itemId), u = me();
    let code;
    do { code = "SS-" + String(Math.floor(1000 + Math.random() * 9000)); } while (data.reservations.some((r) => r.code === code));
    const p = everyPopup().find((x) => x.id === s.popupId);
    data.reservations.push({ code, itemId: s.itemId, makerId: s.makerId, size: s.size, popupId: s.popupId, shopperId: u.id, name: u.name, status: "reserved", date: p ? p.date : "" });
    data.inventory[it.id] = Math.max(0, stockOf(it) - 1);
    persist();
    go("reserved", { code });
  } else if (a === "cancel-res") {
    const r = data.reservations.find((x) => x.code === el.dataset.code);
    if (r) { const it = item(r.makerId, r.itemId); if (it) data.inventory[it.id] = stockOf(it) + 1; }
    data.reservations = data.reservations.filter((x) => x.code !== el.dataset.code);
    persist(); toast("Reservation cancelled");
  } else if (a === "mark-picked") {
    const r = data.reservations.find((x) => x.code === el.dataset.code);
    if (r) r.status = "picked";
    persist(); toast("Marked as picked up and paid");
  } else if (a === "toggle-pro") {
    const m = maker(myMakerId());
    m.pro = !m.pro; persist();
    toast(m.pro ? "Pro turned on (demo)" : "Back to Basic");
  } else if (a === "inv") {
    const it = item(myMakerId(), el.dataset.item);
    data.inventory[it.id] = Math.max(0, stockOf(it) + Number(el.dataset.d));
    persist(); render();
  } else if (a === "simulate-verify") {
    const m = maker(myMakerId());
    m.verified = true; persist();
    toast("Verified! Your pop-ups are now on the map.");
  }
});

$app.addEventListener("change", (e) => {
  const a = e.target.dataset.action;
  if (a === "sort") { ui.sort = e.target.value; render(); }
  if (a === "pickup") { ui.sheet.popupId = e.target.value; render(); }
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
    if (pv) pv.textContent = fullName({ first: cleanName(form.first.value) || "First", middle: cleanName(form.middle.value), last: cleanName(form.last.value) || "Last" }) ;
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
    if (data.accounts.some((x) => x.email.toLowerCase() === email)) return fail("An account with this email already exists. Try logging in.", "email");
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
      Object.assign(m, { name: str("shop"), style: str("style"), area: str("area"), bio: str("bio") });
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
    if (u.pw !== hashPw(u.email, String(f.get("password") || ""))) return fail("That password is incorrect.", "password");
    if (!f.get("sure")) return fail("Please tick the box to confirm.", "sure");
    if (u.role === "creator") {
      const mid = u.makerId;
      data.makers = data.makers.filter((m) => m.id !== mid);
      delete data.items[mid];
      data.creatorPopups = data.creatorPopups.filter((p) => !p.makers.includes(mid));
      data.reservations = data.reservations.filter((r) => r.makerId !== mid);
      data.accounts.forEach((a) => { if (a.follows && a.follows[mid]) { a.follows = { ...a.follows }; delete a.follows[mid]; } });
    } else {
      data.reservations.filter((r) => r.shopperId === u.id && r.status === "reserved").forEach((r) => {
        const it = item(r.makerId, r.itemId); if (it) data.inventory[it.id] = stockOf(it) + 1;
      });
      data.reservations = data.reservations.filter((r) => r.shopperId !== u.id);
    }
    data.accounts = data.accounts.filter((a) => a.id !== u.id);
    data.session = null;
    persist();
    ui.history = []; ui.view = "welcome"; ui.params = {}; ui.form = {};
    render(true);
    return toast("Your account was deleted");
  }

  if (id === "itemForm") {
    const name = str("name"), price = Number(f.get("price")), stock = Number(f.get("stock"));
    const sizes = ui.form.sizes || [];
    if (name.length < 3) return fail("Please give the piece a name.");
    if (!(price >= 50 && price <= 20000)) return fail("Enter a price between ₱50 and ₱20,000.");
    if (!(stock >= 1 && stock <= 200)) return fail("Enter how many pieces you have (1 to 200).");
    if (!sizes.length) return fail("Pick at least one size.");
    const mid = myMakerId();
    data.items[mid] = [...itemsOf(mid), { id: "it" + Date.now().toString(36), name, price, type: str("type"), sizes: SIZES.filter((z) => sizes.includes(z)), stock }];
    persist();
    ui.form = {};
    back();
    return toast("Piece added to your shop");
  }

  if (id === "newPopup") {
    const title = str("title");
    const date = str("date"), start = str("start"), end = str("end");
    if (title.length < 3 || !date || !start || !end) { toast("Please add a name, date and time"); return; }
    if (end <= start) { toast("End time must be after the start"); return; }
    const m = maker(myMakerId());
    data.creatorPopups.push({ id: "c" + Date.now(), title, venue: str("venue"), date, start, end, makers: [m.id] });
    persist();
    tab("creator-home");
    toast(m.verified ? "Published! It's on the shopper map now." : "Saved. It goes public once you're verified.");
  }
});

document.getElementById("resetDemo")?.addEventListener("click", () => {
  try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
  location.reload();
});

render(true);
