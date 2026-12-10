const preloader = document.querySelector("#preloader");
const site = document.querySelector("#site");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const trackingForm = document.querySelector("#tracking-form");
const trackingResult = document.querySelector("#tracking-result");
const countrySelect = document.querySelector("#phone-country");
const phoneNumber = document.querySelector("#phone-number");
const salesForm = document.querySelector("#sales-form");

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

if (countrySelect && phoneNumber) {
  countrySelect.addEventListener("change", () => {
    const selectedCountry = countrySelect.selectedOptions[0];
    phoneNumber.placeholder = selectedCountry.dataset.placeholder || "Enter your phone number";
    phoneNumber.setAttribute("aria-label", `Phone number with country code ${selectedCountry.value}`);
  });
}

if (salesForm) {
  const steps = Array.from(salesForm.querySelectorAll(".sales-step"));
  const progressItems = Array.from(document.querySelectorAll("[data-progress-step]"));
  const stepTitle = document.querySelector("#sales-step-title");
  const stepCount = document.querySelector("#sales-step-count");
  const formStatus = document.querySelector("#sales-form-status");
  const backButton = document.querySelector("#sales-back");
  const nextButton = document.querySelector("#sales-next");
  const submitButton = document.querySelector("#sales-submit");
  const stepTitles = ["Contact Info", "Channels / Products", "Requirements"];
  let activeStep = 0;

  const showStep = (step) => {
    activeStep = step;
    steps.forEach((panel, index) => {
      panel.hidden = index !== activeStep;
    });
    progressItems.forEach((item, index) => {
      item.classList.toggle("is-current", index === activeStep);
      item.classList.toggle("is-complete", index < activeStep);
      if (index === activeStep) {
        item.setAttribute("aria-current", "step");
      } else {
        item.removeAttribute("aria-current");
      }
    });
    stepTitle.textContent = stepTitles[activeStep];
    stepCount.textContent = `Step ${activeStep + 1} of ${steps.length}`;
    backButton.hidden = activeStep === 0;
    nextButton.hidden = activeStep === steps.length - 1;
    submitButton.hidden = activeStep !== steps.length - 1;
    formStatus.textContent = "";
  };

  const advanceStep = () => {
    const activePanel = steps[activeStep];

    if (activeStep === 1 && !activePanel.querySelector('input[name="channels"]:checked')) {
      formStatus.textContent = "Select at least one sales channel to continue.";
      activePanel.querySelector('input[name="channels"]').focus();
      return;
    }

    const invalidField = Array.from(activePanel.querySelectorAll("input, textarea, select"))
      .find((field) => !field.checkValidity());

    if (invalidField) {
      invalidField.reportValidity();
      return;
    }

    showStep(Math.min(activeStep + 1, steps.length - 1));
    const firstField = steps[activeStep].querySelector("input, textarea, select");
    if (firstField) {
      firstField.focus();
    }
  };

  nextButton.addEventListener("click", advanceStep);
  backButton.addEventListener("click", () => showStep(Math.max(activeStep - 1, 0)));

  salesForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (activeStep < steps.length - 1) {
      advanceStep();
      return;
    }

    const invalidField = Array.from(steps[activeStep].querySelectorAll("input, textarea, select"))
      .find((field) => !field.checkValidity());
    if (invalidField) {
      invalidField.reportValidity();
      return;
    }

    const formData = new FormData(salesForm);
    const channels = formData.getAll("channels").join(", ");
    const message = [
      `Name: ${formData.get("name")}`,
      `Company email: ${formData.get("email")}`,
      `Phone: ${formData.get("country-code")} ${formData.get("phone-number")}`,
      `Sales channels: ${channels}`,
      `Products: ${formData.get("products")}`,
      `Requirements: ${formData.get("requirements")}`,
      `Additional details: ${formData.get("additional-details") || "None"}`
    ].join("\n");
    const subject = `Fulfillment enquiry from ${formData.get("name")}`;

    formStatus.textContent = "Your email app will open with your enquiry ready to send.";
    window.location.href = `mailto:richnesslogisticservices@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  });
}

document.querySelectorAll(".copy-address").forEach((button) => {
  button.addEventListener("click", async () => {
    const card = button.closest(".warehouse-card");
    const address = card.querySelector(".warehouse-address").innerText.trim();
    const feedback = card.querySelector(".copy-feedback");

    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard access is unavailable.");
      }
      await navigator.clipboard.writeText(address);
      feedback.textContent = "Address copied";
    } catch (error) {
      feedback.textContent = "Could not copy. Select the address and copy it manually.";
    }
  });
});
