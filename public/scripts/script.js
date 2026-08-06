const sections = [
  { trigger: "apropos", target: "aproposCible", block: "center" },
  { trigger: "parcours", target: "parcoursCible", block: "start" },
  { trigger: "projets", target: "projetsCible", block: "start" },
  { trigger: "contact", target: "contactCible", block: "center" },
];

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

sections.forEach(({ trigger, target, block }) => {
  const element = document.getElementById(trigger);
  const cible = document.getElementById(target);

  element.addEventListener("click", function (e) {
    e.preventDefault();
    cible.scrollIntoView({ behavior: "smooth", block: block });
  });
});

function openImage(imageElement) {
  let modal = document.getElementById("imageModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "imageModal";
    modal.className = "image-modal";

    const modalImage = document.createElement("img");
    modalImage.className = "image-modal-content";

    modal.appendChild(modalImage);
    document.body.appendChild(modal);

    modal.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }

  const modalImage = modal.querySelector(".image-modal-content");
  modalImage.src = imageElement.src;
  modalImage.alt = imageElement.alt;
  modal.style.display = "flex";
}

// Effet machine à écrire sur la commande "$ whoami" du hero
function typeText(el, text, speed = 90) {
  if (!el) return;
  if (prefersReducedMotion) {
    el.textContent = text;
    return;
  }
  let i = 0;
  el.textContent = "";
  const interval = setInterval(() => {
    el.textContent += text[i];
    i += 1;
    if (i >= text.length) clearInterval(interval);
  }, speed);
}

document.addEventListener("DOMContentLoaded", () => {
  typeText(document.getElementById("typedCommand"), "whoami");
});

// Apparition en fondu des fenêtres terminal au scroll
const revealTargets = document.querySelectorAll(".reveal");
if (revealTargets.length) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }
}

// Boutons "copier" (email / téléphone) dans contact.txt
function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  let succeeded = false;
  try {
    succeeded = document.execCommand("copy");
  } catch (err) {
    succeeded = false;
  }
  document.body.removeChild(textarea);
  return succeeded;
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  const icon = btn.querySelector("i");
  const originalIconClass = icon ? icon.className : "";
  const originalLabel = btn.getAttribute("aria-label");

  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    let succeeded = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        succeeded = true;
      } catch (err) {
        succeeded = fallbackCopy(value);
      }
    } else {
      succeeded = fallbackCopy(value);
    }

    if (!succeeded) return;

    if (icon) icon.className = "fas fa-check";
    btn.setAttribute("aria-label", "Copié !");
    btn.classList.add("text-teal");

    setTimeout(() => {
      if (icon) icon.className = originalIconClass;
      btn.setAttribute("aria-label", originalLabel);
      btn.classList.remove("text-teal");
    }, 1500);
  });
});

// Lien de navigation actif selon la section visible
if ("IntersectionObserver" in window) {
  const navLinkByTarget = {};
  sections.forEach(({ trigger, target }) => {
    navLinkByTarget[target] = document.getElementById(trigger);
  });

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navLinkByTarget[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          Object.values(navLinkByTarget).forEach((l) =>
            l.classList.remove("text-teal")
          );
          link.classList.add("text-teal");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  Object.keys(navLinkByTarget).forEach((targetId) => {
    const el = document.getElementById(targetId);
    if (el) spyObserver.observe(el);
  });
}
