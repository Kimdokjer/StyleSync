// ===== Settings =====
// Replace with your team's real email address. It is used by the contact form
// and by the "Email us directly" link.
const CONTACT_EMAIL = "stylesync.team@example.com";

// ===== Mobile navigation =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && e.target !== navToggle) setMenu(false);
  });
}

// ===== Highlight the current section in the nav =====
const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = navLinks ? [...navLinks.querySelectorAll('a[href^="#"]')] : [];

if ("IntersectionObserver" in window && navAnchors.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

// ===== Contact email link =====
const emailLink = document.getElementById("contactEmailLink");
if (emailLink) {
  emailLink.href = `mailto:${CONTACT_EMAIL}`;
  emailLink.textContent = CONTACT_EMAIL;
}

// ===== Buttons that preselect the inquiry type (e.g. "Join as a creator") =====
const inquirySelect = document.getElementById("inquiryType");
document.querySelectorAll("[data-inquiry]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (inquirySelect) inquirySelect.value = btn.dataset.inquiry;
  });
});

// ===== Contact form =====
// There is no server behind this static site, so the form opens the visitor's
// email app with the message filled in, addressed to CONTACT_EMAIL.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const message = document.getElementById("userMessage").value.trim();
    const type = inquirySelect ? inquirySelect.value : "venture";

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formFeedback.textContent = "Please enter your name and a valid email address.";
      formFeedback.classList.add("error");
      return;
    }
    formFeedback.classList.remove("error");

    const labels = {
      shopper: "Shopper early access",
      creator: "Creator partnership",
      organizer: "Event organizer",
      venture: "General inquiry"
    };
    const subject = `StyleSync: ${labels[type] || "Inquiry"} from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nI am a: ${labels[type] || type}\n\n${message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    formFeedback.textContent = `Thanks, ${name}! Your email app should open with your message ready to send.`;
    contactForm.reset();
  });
}

// ===== Footer year =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
