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
const wishForm = document.querySelector("#wish-form");
const wishStatus = document.querySelector("#wish-status");
const wishCopy = document.querySelector("#wish-copy");

wishForm.hidden = false;
wishForm.addEventListener("input", () => {
  wishStatus.textContent = "";
  wishCopy.hidden = true;
});

wishForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = new FormData(wishForm);
  const name = fields.get("guest").trim();
  const message = fields.get("message").trim();

  if (!name || !message) {
    wishStatus.textContent = "Bạn điền tên và lời chúc trước nhé.";
    return;
  }

  const wish = `Gửi Thanh Thảo,\n\n${message}\n\n${name}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Lời chúc tốt nghiệp cho Thanh Thảo", text: wish });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(wish);
    wishStatus.textContent = "Đã sao chép. Bạn có thể dán lời chúc vào tin nhắn cho Thanh Thảo.";
  } catch {
    wishCopy.value = wish;
    wishCopy.hidden = false;
    wishCopy.focus();
    wishCopy.select();
    wishStatus.textContent = "Sao chép lời chúc bên dưới để gửi cho Thanh Thảo.";
  }
});

const rsvpButton = document.querySelector("#rsvp-button");
const rsvpStatus = document.querySelector("#rsvp-status");
const rsvpKey = "thanh-thao-graduation-2026-attending";
let attending = false;
let rsvpCanPersist = true;

try {
  attending = localStorage.getItem(rsvpKey) === "true";
} catch {
  rsvpCanPersist = false;
}

function renderRsvp() {
  rsvpButton.setAttribute("aria-pressed", String(attending));
  rsvpStatus.textContent = attending
    ? rsvpCanPersist
      ? "Bạn đã đánh dấu tham gia trên thiết bị này."
      : "Bạn đã đánh dấu tham gia cho lần xem này."
    : "";
}

renderRsvp();
rsvpButton.hidden = false;
rsvpButton.addEventListener("click", () => {
  attending = !attending;
  try {
    localStorage.setItem(rsvpKey, String(attending));
    rsvpCanPersist = true;
  } catch {
    rsvpCanPersist = false;
  }
  renderRsvp();
});
