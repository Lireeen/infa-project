let currentSize = 16;

function changeTextSize(step) {
  currentSize += step;
  if (currentSize < 14) currentSize = 14;
  if (currentSize > 24) currentSize = 24;

  document.body.style.fontSize = currentSize + "px";

  localStorage.setItem("fontSize", currentSize);
}

function increaseText() {
  document.body.style.fontSize = "18px";
  localStorage.setItem("fontSize", 18);
}

function highContrast() {
  document.body.classList.toggle("high-contrast");


  const isActive = document.body.classList.contains("high-contrast");
  localStorage.setItem("contrast", isActive);
}

function searchSite() {
  const input = document.getElementById("searchInput")?.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  if (!input) {
    cards.forEach(card => card.style.display = "");
    return;
  }

  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(input) ? "" : "none";
  });
}

window.onload = function () {

  /* відновлення тексту */
  const savedSize = localStorage.getItem("fontSize");
  if (savedSize) {
    document.body.style.fontSize = savedSize + "px";
    currentSize = parseInt(savedSize);
  }

  const contrast = localStorage.getItem("contrast");
  if (contrast === "true") {
    document.body.classList.add("high-contrast");
  }
};