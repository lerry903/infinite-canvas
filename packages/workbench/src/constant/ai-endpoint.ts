import type { RuntimeConfig } from "@infinite-canvas/shared/runtime";

const runtime = typeof window === "undefined" ? undefined : (window as Window & { __RUNTIME_CONFIG__?: RuntimeConfig }).__RUNTIME_CONFIG__;
export const AI_BASE_URL = (runtime?.AI_BASE_URL?.trim() || import.meta.env?.VITE_AI_BASE_URL?.trim() || "https://api.smartxai.cn").replace(/\/+$/, "");
