const readButton = document.getElementById("readButton");
const letterSection = document.getElementById("letterSection");
const toast = document.getElementById("toast");

readButton.addEventListener("click", () => {
  letterSection.classList.remove("hidden");
  readButton.textContent = "message opened ♡";
  readButton.disabled = true;
  readButton.setAttribute("aria-expanded", "true");

  letterSection.scrollIntoView({ behavior: "smooth", block: "start" });

  toast.classList.add("show");
  window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
});
