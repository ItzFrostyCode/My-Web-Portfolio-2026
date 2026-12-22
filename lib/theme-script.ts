export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before the page paints: saved choice, else the device setting.
 * Keeps dark-mode visitors from seeing a white flash.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})();`;

