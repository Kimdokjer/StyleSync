/* StyleSync app prototype
 * Vanilla JS, no build step. All data below is SAMPLE DATA for demonstration.
 * State is kept in localStorage so each visitor can try the full flow.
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

const CREATOR_ID = "m3"; // In this demo, the creator side is logged in as Puntada Crochet.
const STYLES = ["All", "Upcycled", "Streetwear", "Crochet", "Hand-painted", "Filipiniana-inspired", "Basics"];
const STORE_KEY = "stylesync-demo-v1";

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

// ---------- State ----------
function defaultState() {
  const p1 = isoDate(nextDateForDay(5));
  const p4 = isoDate(nextDateForDay(0));
  return {
    role: null,
    reservations: [
      { code: "SS-4821", itemId: "i31", makerId: "m3", size: "S", popupId: "p1", name: "Ana R.", status: "reserved", date: p1, demo: true },
      { code: "SS-3307", itemId: "i32", makerId: "m3", size: "One size", popupId: "p4", name: "Joy M.", status: "picked", date: p4, demo: true }
    ],
    follows: ["m4"],
    creatorPopups: [],
    pro: false,
    inventory: {}
  };
}
let saved;
try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { saved = null; }
const data = Object.assign(defaultState(), saved || {});
function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* storage unavailable: keep in memory */ }
}

// UI-only state (not saved)
const ui = {
  view: data.role === "creator" ? "creator-home" : data.role === "shopper" ? "explore" : "welcome",
  params: {},
  history: [],
  style: "All",
  sort: "distance",
  activePin: null,
  sheet: null, // { makerId, itemId, size, popupId, name }
  toast: null
};

// ---------- Helpers ----------
const $app = document.getElementById("app");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const peso = (n) => "₱" + Number(n).toLocaleString("en-PH");
const maker = (id) => MAKERS.find((m) => m.id === id);
const item = (makerId, itemId) => (ITEMS[makerId] || []).find((i) => i.id === itemId);
const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

function km(a, b) {
  const R = 6371, toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function stockOf(it) {
  return data.inventory[it.id] != null ? data.inventory[it.id] : it.stock;
}

function allPopups() {
  const seeded = SEED_POPUPS.map((p) => ({ ...p, date: isoDate(nextDateForDay(p.day)) }));
  const mine = data.creatorPopups.map((p) => ({ ...p, isNew: true }));
  return [...seeded, ...mine].map((p) => ({ ...p, distance: km(USER_LOC, VENUES[p.venue]) }));
}
function rankedPopups() {
  let list = allPopups();
  if (ui.style !== "All") list = list.filter((p) => p.makers.some((id) => maker(id).style === ui.style));
  const byDate = (a, b) => (a.date + a.start).localeCompare(b.date + b.start);
  list.sort(ui.sort === "distance" ? (a, b) => a.distance - b.distance || byDate(a, b) : (a, b) => byDate(a, b) || a.distance - b.distance);
  return list;
}
function popupsForMaker(id) {
  return allPopups().filter((p) => p.makers.includes(id)).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}

function go(view, params = {}) {
  ui.history.push({ view: ui.view, params: ui.params });
  ui.view = view;
  ui.params = params;
  ui.sheet = null;
  render(true);
}
function back() {
  const prev = ui.history.pop();
  if (prev) { ui.view = prev.view; ui.params = prev.params; }
  else ui.view = data.role === "creator" ? "creator-home" : "explore";
  render(true);
}
function tab(view) {
  ui.history = [];
  ui.view = view;
  ui.params = {};
  ui.sheet = null;
  render(true);
}
function toast(msg) {
  ui.toast = msg;
  render();
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { ui.toast = null; render(); }, 2400);
}

// ---------- Art ----------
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
  return `<div class="avatar ${cls}" style="background:${m.color}">${esc(initials(m.name))}</div>`;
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

// ---------- Views ----------
function topbar(title, opts = {}) {
  const left = opts.back
    ? `<button class="icon-btn" data-action="back" aria-label="Back">←</button>`
    : `<a href="../" class="logo-link" title="Go to the StyleSync website" aria-label="Go to the StyleSync website"><img src="Assets/STYLESYNCLOGO.png" alt="" class="mini-logo" /></a>`;
  return `<header class="topbar">${left}<h2>${title}${opts.sub ? `<span class="sub">${opts.sub}</span>` : ""}</h2><span class="demo-pill">Demo</span></header>`;
}

function tabbar() {
  const myRes = data.reservations.filter((r) => !r.demo && r.status === "reserved").length;
  const creatorPending = data.reservations.filter((r) => r.makerId === CREATOR_ID && r.status === "reserved").length;
  const tabs = data.role === "creator"
    ? [["creator-home", "▦", "Dashboard", creatorPending], ["creator-new", "＋", "New pop-up", 0], ["creator-pro", "★", "Pro", 0], ["switch", "⇄", "Shopper view", 0]]
    : [["explore", "◎", "Explore", 0], ["following", "♥", "Following", 0], ["reservations", "▤", "Reserved", myRes], ["switch", "⇄", "Creator view", 0]];
  const current = ["popup", "maker"].includes(ui.view) ? (data.role === "creator" ? "" : "explore") : ui.view;
  return `<nav class="tabbar" aria-label="App sections">${tabs.map(([v, i, l, c]) =>
    `<button class="tab ${current === v ? "active" : ""}" data-action="${v === "switch" ? "switch-role" : "tab"}" data-view="${v}">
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
      <button class="role-card" data-action="role" data-role="shopper">
        <span class="ri" aria-hidden="true">🛍️</span>
        <span><strong>I'm a shopper</strong><span>Find this week's pop-ups and reserve local pieces.</span></span>
      </button>
      <button class="role-card" data-action="role" data-role="creator">
        <span class="ri" aria-hidden="true">🧵</span>
        <span><strong>I'm a creator</strong><span>Put your pop-up on the map and manage reservations.</span></span>
      </button>
      <p class="fine">Prototype with sample data. Free for shoppers.</p>
      <a class="site-link" href="../">ⓘ About StyleSync: visit our website</a>
    </div>
  </div>`;
}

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
        ${p.makers.slice(0, 3).map((id) => `<span class="badge badge-soft">${esc(maker(id).style)}</span>`).join("")}
      </div>
    </div>
    <div style="text-align:right"><div class="dist">${p.distance.toFixed(1)} km</div><div class="rank">#${rank}</div></div>
  </button>`;
}

function viewExplore() {
  const list = rankedPopups();
  return `${topbar("This week near you", { sub: `${list.length} pop-ups · Zamboanga City` })}
  <main class="screen">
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
  const p = allPopups().find((x) => x.id === ui.params.id);
  if (!p) return viewExplore();
  const v = VENUES[p.venue];
  const maps = `https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}`;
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
      <div class="section-title" style="margin-top:1.2rem"><h3>Makers at this pop-up</h3><span>${p.makers.length} verified</span></div>
      ${p.makers.map((id) => { const m = maker(id); return `<button class="maker-row" data-action="open-maker" data-id="${m.id}">
        ${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong><span>${esc(m.style)} · ${ITEMS[m.id].length} pieces</span></div>
        <span class="badge badge-verified">✓ Verified</span><span class="chev">›</span></button>`; }).join("")}
    </div>
  </main>`;
}

function viewMaker() {
  const m = maker(ui.params.id);
  if (!m) return viewExplore();
  const following = data.follows.includes(m.id);
  const ups = popupsForMaker(m.id);
  return `${topbar(esc(m.name), { back: true })}
  <main class="screen no-pad">
    <div class="hero-band">
      <div class="maker-head">${avatar(m, "lg")}<div>
        <span class="badge">✓ Verified local maker</span>${m.pro || (m.id === CREATOR_ID && data.pro) ? ` <span class="badge badge-pro">PRO</span>` : ""}
        <h1 style="margin-bottom:0.1rem">${esc(m.name)}</h1>
        <p>${esc(m.style)} · ${esc(m.area)}, Zamboanga City</p>
      </div></div>
      <p style="margin-top:0.8rem">${esc(m.bio)}</p>
      <div class="follow-row">
        <button class="btn ${following ? "btn-ghost" : "btn-light"}" data-action="follow" data-id="${m.id}">${following ? "✓ Following" : "♥ Follow for pop-up alerts"}</button>
      </div>
    </div>
    <div class="pad">
      <div class="section-title"><h3>Next pop-ups</h3><span>${ups.length}</span></div>
      ${ups.map((p, i) => popupCard(p, i + 1)).join("") || `<p class="empty">No pop-ups scheduled this week.</p>`}
      <div class="section-title" style="margin-top:0.8rem"><h3>Pieces</h3><span>Tap to reserve</span></div>
      <div class="item-grid">
        ${ITEMS[m.id].map((it) => { const st = stockOf(it); return `<button class="item-card" data-action="open-item" data-maker="${m.id}" data-item="${it.id}" ${st <= 0 ? "disabled" : ""}>
          <div class="item-art" style="${artBg(m.color)}">${garment(it.type, m.color)}</div>
          <div class="ib"><strong>${esc(it.name)}</strong><span class="price">${peso(it.price)}</span><div class="stock">${st > 0 ? `${st} left` : "Sold out"}</div></div>
        </button>`; }).join("")}
      </div>
    </div>
  </main>`;
}

function sheetReserve() {
  const s = ui.sheet;
  const m = maker(s.makerId), it = item(s.makerId, s.itemId);
  const ups = popupsForMaker(m.id);
  if (!s.popupId && ups.length) s.popupId = ups[0].id;
  if (!s.size && it.sizes.length === 1) s.size = it.sizes[0];
  const ready = s.size && s.popupId && s.name && s.name.trim().length > 1;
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
      <div class="field"><label for="resName">Your name</label>
        <input id="resName" data-action="res-name" value="${esc(s.name || "")}" placeholder="So the maker knows it's you" autocomplete="name" /></div>
      <p class="pay-note">💳 No payment now. Pay the maker at the pop-up by GCash or cash when you pick it up. Reservations are held until the pop-up ends.</p>
      <button class="btn btn-primary btn-block" data-action="confirm-reserve" ${ready ? "" : "disabled"}>Reserve for pickup</button>
    </div>
  </div>`;
}

function viewReserved() {
  const r = data.reservations.find((x) => x.code === ui.params.code);
  if (!r) return viewExplore();
  const m = maker(r.makerId), it = item(r.makerId, r.itemId), p = allPopups().find((x) => x.id === r.popupId);
  return `${topbar("Reserved", { back: true })}
  <main class="screen">
    <div class="confirm">
      <div class="check">✓</div>
      <h2>You're all set!</h2>
      <p>${esc(it.name)} (${esc(r.size)}) is reserved with <strong>${esc(m.name)}</strong>.</p>
      <div class="code">${r.code}</div>
      <p>Show this code at <strong>${esc(p ? p.title : "the pop-up")}</strong>${p ? `, ${fmtDay(p.date)} from ${fmtTime(p.start)} at ${esc(VENUES[p.venue].name)}` : ""}. Pay ${peso(it.price)} by GCash or cash when you pick it up.</p>
      <button class="btn btn-primary btn-block" data-action="tab" data-view="reservations">See my reservations</button>
      <p class="note-sm">Tip: switch to the Creator view to see this reservation arrive on the maker's side.</p>
    </div>
  </main>`;
}

function resCard(r, forCreator) {
  const m = maker(r.makerId), it = item(r.makerId, r.itemId), p = allPopups().find((x) => x.id === r.popupId);
  return `<div class="res-card">
    <div class="top"><div><strong>${esc(it.name)}</strong> · ${esc(r.size)}<div class="muted">${forCreator ? `Reserved by ${esc(r.name)}` : esc(m.name)} · ${peso(it.price)}</div></div>
      <span class="status ${r.status}">${r.status === "picked" ? "Picked up" : "Reserved"}</span></div>
    <div class="muted" style="margin-top:0.35rem">📍 ${esc(p ? p.title : "Pop-up")} · ${p ? fmtDay(p.date) + " · " + fmtTime(p.start) : ""}</div>
    <div class="muted">Code <strong style="color:var(--ink)">${r.code}</strong></div>
    ${r.status === "reserved" ? `<div class="res-actions">
      ${forCreator ? `<button class="btn btn-primary" data-action="mark-picked" data-code="${r.code}">Mark picked up and paid</button>` : `<button class="btn btn-outline" data-action="cancel-res" data-code="${r.code}">Cancel reservation</button>`}
    </div>` : ""}
  </div>`;
}

function viewReservations() {
  const mine = data.reservations.filter((r) => !r.demo);
  return `${topbar("My reservations", { sub: "Pay and pick up at the pop-up" })}
  <main class="screen">
    ${mine.length ? mine.slice().reverse().map((r) => resCard(r, false)).join("")
      : `<div class="empty"><span class="ei">🧺</span>No reservations yet.<br/>Open a maker on the Explore tab and reserve a piece.</div>`}
  </main>`;
}

function viewFollowing() {
  const ms = data.follows.map(maker).filter(Boolean);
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
    ${ms.map((m) => `<button class="maker-row" data-action="open-maker" data-id="${m.id}">${avatar(m)}<div class="body"><strong>${esc(m.name)}</strong><span>${esc(m.style)}</span></div><span class="chev">›</span></button>`).join("")}
  </main>`;
}

// ----- Creator side -----
function viewCreatorHome() {
  const m = maker(CREATOR_ID);
  const res = data.reservations.filter((r) => r.makerId === CREATOR_ID);
  const pending = res.filter((r) => r.status === "reserved");
  const ups = popupsForMaker(CREATOR_ID);
  const followers = 128 + (data.follows.includes(CREATOR_ID) ? 1 : 0);
  return `${topbar("Creator dashboard", { sub: esc(m.name) })}
  <main class="screen">
    <div class="creator-head">${avatar(m)}<div><strong>${esc(m.name)} ${data.pro ? `<span class="badge badge-pro">PRO</span>` : ""}</strong><span>✓ Verified local maker · ${esc(m.area)}</span></div></div>
    <div class="stats">
      <div class="stat"><strong>${ups.length}</strong><span>Pop-ups this week</span></div>
      <div class="stat"><strong>${pending.length}</strong><span>To pick up</span></div>
      <div class="stat"><strong>${followers}</strong><span>Followers</span></div>
    </div>
    <button class="btn btn-primary btn-block" data-action="tab" data-view="creator-new">＋ Post a pop-up</button>
    <div class="section-title" style="margin-top:1.2rem"><h3>Reservations</h3><span>${pending.length} waiting</span></div>
    ${res.length ? res.slice().reverse().map((r) => resCard(r, true)).join("") : `<p class="empty">No reservations yet.</p>`}
    <div class="section-title" style="margin-top:1rem"><h3>Your pop-ups</h3><span>${ups.length}</span></div>
    ${ups.map((p, i) => popupCard(p, i + 1)).join("")}
  </main>`;
}

function viewCreatorNew() {
  const today = isoDate(new Date());
  return `${topbar("Post a pop-up", { sub: "It appears on the shopper map right away" })}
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
      <p class="pay-note">🔔 Your ${128 + (data.follows.includes(CREATOR_ID) ? 1 : 0)} followers get an alert when you post. Posting is free on every plan.</p>
      <button class="btn btn-primary btn-block" type="submit">Publish to the map</button>
    </form>
  </main>`;
}

function viewCreatorPro() {
  const its = ITEMS[CREATOR_ID];
  return `${topbar("StyleSync Pro", { sub: "Tools for creators. Never paid ranking." })}
  <main class="screen">
    <div class="pro-card">
      <span class="badge badge-pro" style="background:rgba(255,255,255,0.18)">FOR CREATORS</span>
      <h3>Run your shop, not your DMs.</h3>
      <div class="pp">₱149<span>/month</span></div>
      <ul>
        <li>Inventory tracking that updates your "pieces left"</li>
        <li>Custom shop page and branding</li>
        <li>Reservation management and simple sales analytics</li>
      </ul>
      <button class="btn ${data.pro ? "btn-ghost" : "btn-light"} btn-block" data-action="toggle-pro">${data.pro ? "✓ Pro active (demo) · Turn off" : "Try Pro (demo, no payment)"}</button>
    </div>
    <div class="section-title"><h3>Inventory</h3><span>${data.pro ? "Tap + or − to update stock" : "Pro feature"}</span></div>
    <div class="${data.pro ? "" : "locked"}">
      ${its.map((it) => `<div class="inv-row">
        <div class="item-art" style="${artBg(maker(CREATOR_ID).color)}">${garment(it.type, maker(CREATOR_ID).color)}</div>
        <div class="body"><strong>${esc(it.name)}</strong><div style="color:var(--muted);font-size:0.75rem">${peso(it.price)}</div></div>
        <div class="stepper"><button data-action="inv" data-item="${it.id}" data-d="-1" aria-label="Decrease stock" ${data.pro ? "" : "disabled"}>−</button><span>${stockOf(it)}</span><button data-action="inv" data-item="${it.id}" data-d="1" aria-label="Increase stock" ${data.pro ? "" : "disabled"}>+</button></div>
      </div>`).join("")}
    </div>
    <p class="note-sm">Basic is free forever: profile, pop-up listings and messages. Pro never changes your place on the map.</p>
  </main>`;
}

// ---------- Render ----------
function render(scrollTop) {
  const views = {
    welcome: viewWelcome, explore: viewExplore, popup: viewPopup, maker: viewMaker, reserved: viewReserved,
    reservations: viewReservations, following: viewFollowing,
    "creator-home": viewCreatorHome, "creator-new": viewCreatorNew, "creator-pro": viewCreatorPro
  };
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
  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) { el.focus(); if (selStart != null && el.setSelectionRange) el.setSelectionRange(selStart, selStart); }
  }
}

// ---------- Events ----------
$app.addEventListener("click", (e) => {
  const sheet = e.target.closest("[data-stop]");
  const el = e.target.closest("[data-action]");
  if (!el) return;
  // Clicks inside the sheet should not close it
  if (el.dataset.action === "close-sheet" && sheet) return;
  const a = el.dataset.action;

  if (a === "role") {
    data.role = el.dataset.role; persist();
    ui.history = [];
    ui.view = data.role === "creator" ? "creator-home" : "explore";
    render(true);
  } else if (a === "switch-role") {
    data.role = data.role === "creator" ? "shopper" : "creator"; persist();
    tab(data.role === "creator" ? "creator-home" : "explore");
  } else if (a === "tab") tab(el.dataset.view);
  else if (a === "back") back();
  else if (a === "style") { ui.style = el.dataset.style; render(); }
  else if (a === "pin") {
    ui.activePin = el.dataset.id; render();
    const card = $app.querySelector(`.popup-card[data-id="${el.dataset.id}"]`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  else if (a === "open-popup") go("popup", { id: el.dataset.id });
  else if (a === "open-maker") go("maker", { id: el.dataset.id });
  else if (a === "follow") {
    const id = el.dataset.id;
    data.follows = data.follows.includes(id) ? data.follows.filter((x) => x !== id) : [...data.follows, id];
    persist();
    toast(data.follows.includes(id) ? `You'll get alerts from ${maker(id).name}` : `Unfollowed ${maker(id).name}`);
  } else if (a === "open-item") {
    ui.sheet = { makerId: el.dataset.maker, itemId: el.dataset.item, size: null, popupId: null, name: ui.lastName || "" };
    render();
  } else if (a === "close-sheet") { ui.sheet = null; render(); }
  else if (a === "size") { ui.sheet.size = el.dataset.size; render(); }
  else if (a === "confirm-reserve") {
    const s = ui.sheet, it = item(s.makerId, s.itemId);
    const code = "SS-" + String(Math.floor(1000 + Math.random() * 9000));
    data.reservations.push({ code, itemId: s.itemId, makerId: s.makerId, size: s.size, popupId: s.popupId, name: s.name.trim(), status: "reserved" });
    data.inventory[it.id] = Math.max(0, stockOf(it) - 1);
    ui.lastName = s.name.trim();
    persist();
    go("reserved", { code });
  } else if (a === "cancel-res") {
    const r = data.reservations.find((x) => x.code === el.dataset.code);
    if (r) { const it = item(r.makerId, r.itemId); data.inventory[it.id] = stockOf(it) + 1; }
    data.reservations = data.reservations.filter((x) => x.code !== el.dataset.code);
    persist(); toast("Reservation cancelled");
  } else if (a === "mark-picked") {
    const r = data.reservations.find((x) => x.code === el.dataset.code);
    if (r) r.status = "picked";
    persist(); toast("Marked as picked up and paid");
  } else if (a === "toggle-pro") {
    data.pro = !data.pro; persist();
    toast(data.pro ? "Pro turned on (demo)" : "Back to Basic");
  } else if (a === "inv") {
    const it = item(CREATOR_ID, el.dataset.item);
    data.inventory[it.id] = Math.max(0, stockOf(it) + Number(el.dataset.d));
    persist(); render();
  }
});

$app.addEventListener("change", (e) => {
  const a = e.target.dataset.action;
  if (a === "sort") { ui.sort = e.target.value; render(); }
  if (a === "pickup") { ui.sheet.popupId = e.target.value; render(); }
});

$app.addEventListener("input", (e) => {
  if (e.target.dataset.action === "res-name") {
    ui.sheet.name = e.target.value;
    const btn = $app.querySelector('[data-action="confirm-reserve"]');
    if (btn) btn.disabled = !(ui.sheet.size && ui.sheet.popupId && ui.sheet.name.trim().length > 1);
  }
});

$app.addEventListener("submit", (e) => {
  if (e.target.id !== "newPopup") return;
  e.preventDefault();
  const f = new FormData(e.target);
  const title = String(f.get("title") || "").trim();
  const date = String(f.get("date") || "");
  const start = String(f.get("start") || ""), end = String(f.get("end") || "");
  if (title.length < 3 || !date || !start || !end) { toast("Please add a name, date and time"); return; }
  if (end <= start) { toast("End time must be after the start"); return; }
  const id = "c" + Date.now();
  data.creatorPopups.push({ id, title, venue: String(f.get("venue")), date, start, end, makers: [CREATOR_ID] });
  persist();
  tab("creator-home");
  toast("Published! It's on the shopper map now.");
});

document.getElementById("resetDemo")?.addEventListener("click", () => {
  try { localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ }
  location.reload();
});

render(true);
