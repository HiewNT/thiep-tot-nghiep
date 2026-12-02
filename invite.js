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

  document.querySelectorAll(".keepsake .letter, .keepsake .card, .wishes-paper").forEach((element) => {
    observer.observe(element);
  });
}

function mountPetals() {
  if (reducedMotion.matches) return;

  const layer = document.createElement("div");
  layer.className = "petal-layer";
  layer.setAttribute("aria-hidden", "true");

  for (let index = 0; index < 13; index++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--x", `${(index + Math.random()) / 13 * 100}%`);
    petal.style.setProperty("--size", `${7 + Math.random() * 9}px`);
    petal.style.setProperty("--drift", `${-48 + Math.random() * 96}px`);
    petal.style.setProperty("--delay", `${-Math.random() * 15}s`);
    petal.style.setProperty("--duration", `${10 + Math.random() * 7}s`);
    petal.style.setProperty("--spin", `${index % 2 ? 390 : -320}deg`);
    layer.append(petal);
  }

  document.body.append(layer);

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

mountPetals();

const photoViewer = document.querySelector("#photo-viewer");
const viewerImage = document.querySelector("#viewer-image");

if (typeof photoViewer.showModal === "function") {
  document.querySelectorAll(".image-preview").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewerImage.alt = link.querySelector("img").alt;
      viewerImage.src = link.href;
      photoViewer.showModal();
    });
  });

  photoViewer.addEventListener("click", (event) => {
    if (event.target === photoViewer) photoViewer.close();
  });
}
