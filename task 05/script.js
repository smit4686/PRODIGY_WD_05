// Simple: Open weather in browser using Google result

const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const feedback = document.getElementById("feedback");

function showFeedback(msg) {
  feedback.textContent = msg;
  feedback.classList.remove("hidden");
  feedback.classList.add("error");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) {
    showFeedback("Please enter a city name.");
    return;
  }

  // Build Google weather URL
  const q = encodeURIComponent(city);
  const url = `https://www.google.com/search?q=weather+${q}`;

  // Open in new browser tab
  window.open(url, "_blank");

  // Clear feedback if any
  feedback.classList.add("hidden");
});