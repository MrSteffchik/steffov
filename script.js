document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill in all required fields.";
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    formStatus.textContent = "Sending your inquiry...";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "3ff0f962-8e27-4a51-8059-0bac200206af",
          subject: `[Steffov Inquiry] ${service} — ${name}`,
          from_name: "Steffov Website",
          name,
          email,
          service,
          message,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        formStatus.textContent =
          "Thank you! Your inquiry has been sent. We will reply within 24 hours.";
        contactForm.reset();
      } else {
        formStatus.textContent =
          "Could not send right now. Please email iskanderkontukov@gmail.com directly.";
      }
    } catch {
      formStatus.textContent =
        "Network error. Please email iskanderkontukov@gmail.com directly.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

document.querySelectorAll("[data-modal]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const modal = document.getElementById(trigger.dataset.modal);
    if (modal) modal.hidden = false;
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.querySelectorAll("[data-close]").forEach((closer) => {
    closer.addEventListener("click", () => {
      modal.hidden = true;
    });
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal:not([hidden])").forEach((modal) => {
      modal.hidden = true;
    });
  }
});
