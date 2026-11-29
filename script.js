// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Company Contact / Partnership Form
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("userName").value.trim();
    const inquiryType = document.getElementById("inquiryType").value;
    const labels = {
      creator: "an independent creator partnership",
      shopper: "shopper community updates",
      venture: "a company / venture inquiry"
    };
    formFeedback.textContent = `Thank you, ${name}. Your inquiry regarding ${labels[inquiryType] || "StyleSync"} has been recorded.`;
    contactForm.reset();
  });
}
