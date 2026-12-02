import { getLinks } from "./data/links.js";

const ALL = "הכול";
const CATEGORIES = ["לימוד", "כלים", "קהילה", "אישי"];
const THEME_KEY = "my-links-theme";
const COPY_LABEL = "העתקה";
const COPIED_LABEL = "הועתק";

const state = {
  links: [],
  query: "",
  category: ALL,
};

// ---------- Theme ----------
const root = document.documentElement;

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  root.dataset.theme = theme;
}

// Apply as early as possible to reduce a flash of the wrong theme.
applyTheme(readSavedTheme() === "dark" ? "dark" : "light");

function setupThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  toggle.checked = root.dataset.theme === "dark";
  toggle.addEventListener("change", () => {
    const theme = toggle.checked ? "dark" : "light";
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Storage may be unavailable (private mode); the theme still applies for this visit.
    }
  });
}

// ---------- Filters ----------
function setupFilters() {
  const container = document.getElementById("filters");
  for (const name of [ALL, ...CATEGORIES]) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.textContent = name;
    btn.dataset.category = name;
    btn.setAttribute("aria-pressed", String(name === state.category));
    container.append(btn);
  }

  container.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    state.category = btn.dataset.category;
    for (const b of container.querySelectorAll(".filter-btn")) {
      b.setAttribute("aria-pressed", String(b === btn));
    }
    render();
  });
}

function setupSearch() {
  const input = document.getElementById("search");
  input.addEventListener("input", () => {
    state.query = input.value.trim().toLowerCase();
    render();
  });
}

function filteredLinks() {
  return state.links.filter((link) => {
    const inCategory = state.category === ALL || link.category === state.category;
    if (!inCategory) return false;
    if (!state.query) return true;
    const haystack = `${link.title} ${link.description}`.toLowerCase();
    return haystack.includes(state.query);
  });
}

// ---------- Copy ----------
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts.
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("copy failed");
}

function setupCopy() {
  const timers = new WeakMap();
  document.getElementById("cards").addEventListener("click", async (event) => {
    const btn = event.target.closest(".copy-btn");
    if (!btn) return;
    try {
      await copyText(btn.dataset.url);
      btn.textContent = COPIED_LABEL;
      btn.classList.add("copied");
    } catch {
      btn.textContent = "ההעתקה נכשלה";
    }
    clearTimeout(timers.get(btn));
    timers.set(
      btn,
      setTimeout(() => {
        btn.textContent = COPY_LABEL;
        btn.classList.remove("copied");
      }, 2000),
    );
  });
}

// ---------- Rendering ----------
function isSafeUrl(url) {
  try {
    const { protocol } = new URL(url, location.href);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function createCard(link) {
  const li = document.createElement("li");
  li.className = "card";

  const category = document.createElement("span");
  category.className = "category";
  category.textContent = link.category;

  const title = document.createElement("h2");
  const anchor = document.createElement("a");
  anchor.textContent = link.title;
  if (isSafeUrl(link.url)) {
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  }
  title.append(anchor);

  const description = document.createElement("p");
  description.className = "description";
  description.textContent = link.description;

  const url = document.createElement("span");
  url.className = "url";
  url.textContent = link.url;

  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "copy-btn";
  copy.textContent = COPY_LABEL;
  copy.dataset.url = link.url;
  copy.setAttribute("aria-label", `העתקת הקישור ${link.title}`);

  li.append(category, title, description, url, copy);
  return li;
}

function render() {
  const list = document.getElementById("cards");
  const status = document.getElementById("status");
  const links = filteredLinks();

  list.replaceChildren(...links.map(createCard));
  status.textContent =
    links.length === 0 ? "לא נמצאו קישורים." : `מוצגים ${links.length} מתוך ${state.links.length} קישורים`;
}

// ---------- Init ----------
async function init() {
  setupThemeToggle();
  setupFilters();
  setupSearch();
  setupCopy();

  const status = document.getElementById("status");
  status.textContent = "טוען קישורים…";
  try {
    state.links = await getLinks();
    render();
  } catch {
    status.textContent = "לא הצלחנו לטעון את הקישורים.";
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
