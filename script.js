// Kubo IT Solutions website settings
// IMPORTANT: Replace the placeholder below with your WhatsApp number
// in international format, without +, spaces or dashes. South Africa example: 27821234567.
const KUBO_WHATSAPP_NUMBER = "27XXXXXXXXX";

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const serviceSelect = document.querySelector("#service");
    if (serviceSelect) {
      const wanted = link.dataset.service;
      const matchingOption = [...serviceSelect.options].find(option => option.text === wanted);
      if (matchingOption) serviceSelect.value = matchingOption.value;
    }
  });
});

const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    if (!/^27\d{9}$/.test(KUBO_WHATSAPP_NUMBER)) {
      feedback.textContent = "The website owner must add the Kubo WhatsApp number in script.js before enquiries can be sent. Please contact Kubo through its published contact details.";
      return;
    }

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const business = formData.get("business").trim();
    const service = formData.get("service");
    const message = formData.get("message").trim();

    const enquiry = [
      "Hello Kubo IT Solutions, I'd like to make an enquiry.",
      "",
      `Name: ${name}`,
      business ? `Business: ${business}` : "",
      `Service: ${service}`,
      `Project details: ${message}`
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/${KUBO_WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
