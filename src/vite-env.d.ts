/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Full API base, set in .env (e.g. https://api-dev.pitchlinkapp.net/api/v1). Unset → /api/v1, proxied by the dev server. */
  readonly VITE_API_BASE_URL?: string;
}
