"use client";

import { MoonIcon, SunIcon } from "./icons";
import { T } from "./T";

// Same storage key the marketplace uses for its theme; language has its own.
export const THEME_KEY = "mn-theme";
export const LANG_KEY = "mn-lang";

function persist(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode: the choice just won't survive a reload */
  }
}

function setLang(lang: "en" | "km") {
  const root = document.documentElement;
  root.setAttribute("data-lang", lang);
  root.lang = lang;
  persist(LANG_KEY, lang);
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  persist(THEME_KEY, next);
}

// Active states are driven purely by CSS off <html data-lang / data-theme>, so
// these controls hold no React state and can't drift out of sync.

export function LangToggle() {
  return (
    <div className="seg" role="group" aria-label="Language / ភាសា">
      <span className="seg-thumb" aria-hidden="true" />
      <button type="button" data-seg="en" lang="en" onClick={() => setLang("en")}>
        EN
      </button>
      <button type="button" data-seg="km" lang="km" onClick={() => setLang("km")}>
        ខ្មែរ
      </button>
    </div>
  );
}

export function ThemeToggle() {
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme}>
      <MoonIcon className="i-moon" />
      <SunIcon className="i-sun" />
      <span className="sr-only">
        <span className="i-moon">
          <T k="toDark" />
        </span>
        <span className="i-sun">
          <T k="toLight" />
        </span>
      </span>
    </button>
  );
}
