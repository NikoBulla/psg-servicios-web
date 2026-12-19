const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

document.querySelectorAll(".media-slot img").forEach((img) => {
  if (img.complete && img.naturalWidth > 0) {
    const placeholder = img.nextElementSibling;
    if (placeholder) placeholder.style.display = "none";
  }
});