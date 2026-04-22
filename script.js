const THEME_KEY = "theme";
const DARK = "dark";
const LIGHT = "light";

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function prefersDarkMode() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(theme) {
  const isDark = theme === DARK;
  document.body.classList.toggle("dark-mode", isDark);
  themeIcon.textContent = isDark ? "🌙" : "🌞";
  themeLabel.textContent = isDark ? "Dark" : "Light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === DARK || savedTheme === LIGHT) {
    return savedTheme;
  }
  return prefersDarkMode() ? DARK : LIGHT;
}

function toggleTheme() {
  const isDarkActive = document.body.classList.contains("dark-mode");
  const nextTheme = isDarkActive ? LIGHT : DARK;
  applyTheme(nextTheme);
  localStorage.setItem(THEME_KEY, nextTheme);
}

const initialTheme = getInitialTheme();
applyTheme(initialTheme);

themeToggle.addEventListener("click", toggleTheme);
