export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before the page paints. Light mode is the default for everyone;
 * dark mode only applies when the visitor picked it with the toggle (saved choice).
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}})();`;
