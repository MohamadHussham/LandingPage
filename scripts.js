// Hero CTA
document.getElementById("heroBtn").addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// Contact form fake submit (client-ready UI)
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", e => {
  e.preventDefault();

  status.textContent = "Sending...";
  status.style.color = "#38bdf8";

  setTimeout(() => {
    status.textContent = "Message sent successfully!";
    status.style.color = "#22c55e";
    form.reset();
  }, 1200);
});
