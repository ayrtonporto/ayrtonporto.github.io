document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  let pointerFrame = 0;
  window.addEventListener("pointermove", (event) => {
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
      pointerFrame = 0;
    });
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    const surface = card.matches(".card-surface, .stage-surface") ? card : card.querySelector(":scope > *");
    const strength = Number(card.dataset.tiltStrength || card.closest("[data-tilt-strength]")?.dataset.tiltStrength || 3);
    if (!surface) return;

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      surface.style.setProperty("--tilt-x", `${(0.5 - y) * strength}deg`);
      surface.style.setProperty("--tilt-y", `${(x - 0.5) * strength}deg`);
      surface.style.setProperty("--local-x", `${x * 100}%`);
      surface.style.setProperty("--local-y", `${y * 100}%`);
    });

    card.addEventListener("pointerleave", () => {
      surface.style.setProperty("--tilt-x", "0deg");
      surface.style.setProperty("--tilt-y", "0deg");
    });
  });
}

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    if (window.matchMedia("(max-width: 980px)").matches) card.classList.toggle("is-open");
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("is-open");
    }
  });
});

const indexedSections = document.querySelectorAll("[data-index-section]");
const indexItems = document.querySelectorAll(".state-index [data-section]");

if (indexedSections.length && indexItems.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    const active = visible.target.dataset.indexSection;
    indexItems.forEach((item) => item.classList.toggle("is-active", item.dataset.section === active));
  }, { rootMargin: "-25% 0px -45%", threshold: [0.05, 0.2, 0.45] });

  indexedSections.forEach((section) => sectionObserver.observe(section));
}
