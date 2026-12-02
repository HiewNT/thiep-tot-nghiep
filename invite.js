const opening = document.querySelector("#opening");
const invitation = document.querySelector("#invitation");
const viewInvitation = document.querySelector("#view-invitation");
const heading = document.querySelector("#name");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!window.location.hash) {
  opening.hidden = false;
  invitation.hidden = true;
}

function revealInvitation() {
  opening.hidden = true;
  invitation.hidden = false;
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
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
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll(".keepsake .letter, .keepsake .card").forEach((element) => {
    observer.observe(element);
  });
}
