document.addEventListener("DOMContentLoaded", () => {
  const t = document.querySelector(".nav-toggle"), n = document.querySelector("#primary-nav");
  if (!t || !n) return;
  t.addEventListener("click", () => {
    const open = n.classList.toggle("is-open");
    t.setAttribute("aria-expanded", String(open));
  });
});
