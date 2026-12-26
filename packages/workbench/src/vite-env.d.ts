/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __APP_RELEASES__: import("@workbench/lib/release").ReleaseInfo[];

interface ImportMetaEnv {
    readonly VITE_AI_BASE_URL?: string;
}
