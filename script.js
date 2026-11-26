const body = document.body;
const themeButton = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("restaurant-theme");
if (savedTheme === "dark") body.classList.add("dark");
function updateThemeButton() {
  if (themeButton) themeButton.textContent = body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
}
updateThemeButton();
themeButton?.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("restaurant-theme", body.classList.contains("dark") ? "dark" : "light");
  updateThemeButton();
});
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
const bookingForm = document.getElementById("booking-form");
bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("form-message").textContent =
    "Thank you! Your sample booking enquiry has been recorded on this page. This demo does not send it to a real restaurant.";
  bookingForm.reset();
});
