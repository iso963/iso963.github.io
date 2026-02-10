const yearEl = document.getElementById("year");
const viewButtons = document.querySelectorAll(".view-btn");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function setViewMode(mode) {
  const isMobile = mode === "mobile";
  document.body.classList.toggle("preview-mobile", isMobile);

  viewButtons.forEach((btn) => {
    const active = btn.dataset.view === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  localStorage.setItem("previewMode", mode);
}

if (viewButtons.length) {
  const savedMode = localStorage.getItem("previewMode");
  setViewMode(savedMode === "mobile" ? "mobile" : "desktop");

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => setViewMode(btn.dataset.view));
  });
}
