import { ComponentType, lazy } from "react";

export function isChunkLoadError(error: unknown): boolean {
  const value = error as { name?: string; message?: string } | null;
  return value?.name === "ChunkLoadError" || /Loading (?:CSS )?chunk [\s\S]* failed|Failed to fetch dynamically imported module|Importing a module script failed/i.test(value?.message || "");
}

// Existing tabs can reference old chunk filenames after an extension rebuild.
// Reload once per tab, without touching saved settings or unsaved storage data.
export function lazyWithRecovery<T extends ComponentType<any>>(load: () => Promise<{ default: T }>) {
  return lazy(async () => {
    try {
      const module = await load();
      return module;
    } catch (error) {
      if (isChunkLoadError(error)) {
        try {
          if (sessionStorage.getItem("newtab_chunk_reload_attempted") !== "true") {
            sessionStorage.setItem("newtab_chunk_reload_attempted", "true");
            window.location.reload();
            return await new Promise<{ default: T }>(() => {});
          }
        } catch { /* Show the normal error boundary if session storage is unavailable. */ }
      }
      throw error;
    }
  });
}
