// ============================================================
// NURO DOWNLOADER - CENTRAL BACKEND API CONFIG
// Add/edit provider URLs and API keys here.
// This file is imported by backend files only. Never load it in HTML.
// ============================================================

export const CONFIG = Object.freeze({
  // API KEYS
  SUPUN_API_KEY: "supun_fb7143ff99377bc2f0bf07da2b7a7431",
  SUBVERSE_API_KEY: "lsk_fB03TXvSxM2tIGP_uIsrJv4B",
  GEMINI_API_KEY: "AQ.Ab8RN6LwzNjeUQ9nyKtZXVRrm_gG8uki3QQtK0BPGFcEy39dCg",

  // PROVIDER BASE URLS
  SUPUN_BASE_URL: "https://supunofc.site/api/download",
  TIKWM_BASE_URL: "https://www.tikwm.com",
  SUBVERSE_BASE_URL: "https://subverse-apis.vercel.app/api",
  DTZ_BASE_URL: "https://dtz-movie-script.vercel.app",
  DTZ_HUB_TIKTOK_URL: "https://dtz-api-hub-v-01.vercel.app/api/download/tiktok",

  // GEMINI
  GEMINI_MODEL: "gemini-3.5-flash-lite",

  // DOWNLOAD PROXY
  PROXY_SECRET: "nuro-1234#@",
  PROXY_DOWNLOADS: true,

  // SERVER OPTIONS
  FRONTEND_ORIGIN: "https://www.allneedtools.com/",
  MAX_RESOLVES_PER_MINUTE: 30,
  MAX_SEO_AI_PER_MINUTE: 8,
  DEBUG: false
});

// Provider list already supported by the backend.
// TikTok: Supun -> TikWM -> DTZ API Hub -> DTZ legacy
// Facebook: SUBVERSE
// Instagram: SUBVERSE
// YouTube: Supun
