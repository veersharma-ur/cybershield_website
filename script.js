// IMPORTANT: Replace with your real business email before publishing.
const BUSINESS_EMAIL = "hello@yourdomain.com";
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
menu.addEventListener("click", () => {
  links.classList.toggle("open");
  menu.setAttribute("aria-expanded", links.classList.contains("open"));
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  if (BUSINESS_EMAIL === "hello@yourdomain.com") {
    document.getElementById("formNote").textContent = "Demo form: configure BUSINESS_EMAIL in script.js with your real email before publishing.";
    return;
  }
  const subject = encodeURIComponent(`New ${data.get("service")} enquiry from ${data.get("name")}`);
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nService: ${data.get("service")}\n\nDetails:\n${data.get("message")}`);
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});
