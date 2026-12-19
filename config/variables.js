// ============================================================
// NURO DOWNLOADER - SERVER CONFIGURATION
// Edit your API keys and settings in THIS FILE.
// IMPORTANT: Backend-only file. Never import it in frontend JS.
// ============================================================

export const VARIABLES = Object.freeze({
  // API KEYS
  SUPUN_API_KEY: "supun_fb7143ff99377bc2f0bf07da2b7a7431",
  SUBVERSE_API_KEY: "lsk_fB03TXvSxM2tIGP_uIsrJv4B",
  GEMINI_API_KEY: "AQ.Ab8RN6LwzNjeUQ9nyKtZXVRrm_gG8uki3QQtK0BPGFcEy39dCg",

  // API SETTINGS
  GEMINI_MODEL: "gemini-3.5-flash-lite",
  DTZ_API_BASE_URL: "https://dtz-movie-script.vercel.app",

  // DOWNLOAD PROXY SECURITY
  // Replace this with a long random secret before deploying.
  PROXY_SECRET: "nuro#1234@",
  PROXY_DOWNLOADS: true,

  // OPTIONAL SERVER SETTINGS
  FRONTEND_ORIGIN: "https://www.allneedtools.com/",
  MAX_RESOLVES_PER_MINUTE: 30,
  MAX_SEO_AI_PER_MINUTE: 8,
  DEBUG: false
});
