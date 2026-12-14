// Theme constants and the "before first paint" script.
// Kept in a plain file (not "use client") so the server layout can import it.

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "studyflow-theme";
export const DEFAULT_THEME: Theme = "dark";

/** Runs before the page paints so there is no flash of the wrong theme. Used in app/layout.tsx. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t!=="light"&&t!=="dark")t=${JSON.stringify(DEFAULT_THEME)};var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.classList.toggle("light",t==="light");r.style.colorScheme=t;}catch(e){}})();`;
