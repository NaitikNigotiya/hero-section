/// <reference types="vite/client" />

interface ImportMetaEnv {
  // No client-side API keys needed — all IGDB secrets are server-side only.
  // Add any VITE_* public env vars here if needed in the future.
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
