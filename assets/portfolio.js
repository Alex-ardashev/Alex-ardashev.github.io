const root = document.documentElement;
const theme = document.querySelector(".theme");

function setTheme(dark) {
  root.classList.toggle("dark", dark);
  theme.setAttribute("aria-pressed", dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#1c1d1b" : "#faf9f5";
}

try {
  setTheme(localStorage.getItem("theme") === "dark");
} catch {
  // Storage can be unavailable in local previews.
}
theme.hidden = false;
theme.onclick = () => {
  setTheme(!root.classList.contains("dark"));
  try {
    localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
  } catch {
    // The theme will only apply to this page.
  }
};
