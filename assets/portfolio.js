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

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
function showMenu(open) {
  menu.setAttribute("aria-expanded", open);
  nav.classList.toggle("open", open);
}
menu.hidden = false;
menu.onclick = () => showMenu(!nav.classList.contains("open"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    showMenu(false);
    menu.focus();
  }
});
for (const type of ["click", "focusin"]) {
  document.addEventListener(type, event => {
    if (!menu.contains(event.target) && (type === "click" || !nav.contains(event.target))) {
      showMenu(false);
    }
  });
}
