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

function openProject() {
  const project = document.getElementById(location.hash.slice(1));
  if (project instanceof HTMLDetailsElement) project.open = true;
}

openProject();
window.addEventListener("hashchange", openProject);

if (!location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const star = document.createElement("div");
  star.setAttribute("aria-hidden", "true");
  star.className = "star";
  document.body.append(star);

  const frames = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    const rise = Math.expm1(4 * t) / Math.expm1(4);
    const angle = Math.atan2(-4 * Math.exp(4 * t) * innerHeight, Math.expm1(4) * innerWidth);
    return {
      transform: `translate(${100 * t}vw, ${-100 * rise}vh) rotate(${angle}rad)`,
      opacity: Math.min(1, t * 9, (1 - t) * 11)
    };
  });
  star.animate(frames, { duration: 1800, delay: 150, fill: "both" })
    .finished.finally(() => star.remove());
}
