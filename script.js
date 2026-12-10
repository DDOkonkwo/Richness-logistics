const preloader = document.querySelector("#preloader");
const site = document.querySelector("#site");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const trackingForm = document.querySelector("#tracking-form");
const trackingResult = document.querySelector("#tracking-result");

document.body.classList.add("loading");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    preloader.classList.add("is-hidden");
    site.classList.add("is-ready");
    document.body.classList.remove("loading");
  }, 1250);
}, { once: true });

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

if (trackingForm && trackingResult) {
  trackingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const trackingNumber = new FormData(trackingForm).get("tracking-number").trim();

    if (!trackingNumber) {
      trackingResult.textContent = "Enter your tracking reference to request a shipment update.";
      return;
    }

    trackingResult.textContent = `Thanks — live tracking isn’t connected yet. Share reference ${trackingNumber} with your Richness Logistics representative for an update.`;
  });
}

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}
