const opening = document.querySelector("#opening");
const invitation = document.querySelector("#invitation");
const viewInvitation = document.querySelector("#view-invitation");
const heading = document.querySelector("#name");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!window.location.hash) {
  opening.hidden = false;
  invitation.hidden = true;
  scatterPetals();
}

function revealInvitation() {
  opening.hidden = true;
  invitation.hidden = false;
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
  scatterPetals();
}

viewInvitation.addEventListener("click", () => {
  if (reducedMotion.matches) {
    revealInvitation();
    return;
  }
  opening.classList.add("is-opening");
  window.setTimeout(revealInvitation, 380);
}, { once: true });

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("has-entered");
      if (entry.target.matches(".card")) scatterPetals();
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll(".keepsake .letter, .keepsake .card").forEach((element) => {
    observer.observe(element);
  });
}

function scatterPetals() {
  if (reducedMotion.matches) return;
  document.querySelector(".petal-layer")?.remove();

  const layer = document.createElement("div");
  layer.className = "petal-layer";
  layer.setAttribute("aria-hidden", "true");

  for (let index = 0; index < 13; index++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--x", `${(index + Math.random()) / 13 * 100}%`);
    petal.style.setProperty("--size", `${7 + Math.random() * 9}px`);
    petal.style.setProperty("--drift", `${-48 + Math.random() * 96}px`);
    petal.style.setProperty("--delay", `${Math.random() * .65}s`);
    petal.style.setProperty("--duration", `${3.2 + Math.random() * 1.05}s`);
    layer.append(petal);
  }

  document.body.append(layer);
  window.setTimeout(() => layer.remove(), 4950);
}