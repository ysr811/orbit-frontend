"use client";

import { useState, useCallback, useRef, useSyncExternalStore } from "react";
import { syncMaterialsAction } from "@/features/materials/services/sync";
import {
  MATERIALS_CACHE_KEY,
  readMaterialsCache,
  writeMaterialsCache,
  mergeScopedMaterials,
} from "@/features/materials/utils/cache";

const EMPTY_ITEMS = Object.freeze([]);
const CACHE_EVENT = "materials_cache_updated";

let cachedRaw = null;
let cachedItems = EMPTY_ITEMS;

function getCacheSnapshot() {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  let raw = null;
  try {
    raw = localStorage.getItem(MATERIALS_CACHE_KEY);
  } catch {
    return EMPTY_ITEMS;
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    const parsed = readMaterialsCache();
    cachedItems = parsed.length > 0 ? parsed : EMPTY_ITEMS;
  }
  return cachedItems;
}

function subscribeCache(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CACHE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CACHE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function subscribeHydration() {
  return () => {};
}

/**
 * Stale-while-revalidate materials hook backed by localStorage.
 * Shows cached items immediately after hydration, then refreshes the active scope from Drive.
 */
export function useSmartMaterials() {
  const items = useSyncExternalStore(
    subscribeCache,
    getCacheSnapshot,
    () => EMPTY_ITEMS
  );
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const [isSyncing, setIsSyncing] = useState(false);

  const requestIdRef = useRef(0);

  const syncScope = useCallback(async ({ major, level, semester } = {}) => {
    const reqId = requestIdRef.current + 1;
    requestIdRef.current = reqId;
    setIsSyncing(true);

    try {
      const result = await syncMaterialsAction({ major, level, semester });
      if (reqId !== requestIdRef.current || !result?.ok) return;

      const latestCached = readMaterialsCache();
      const merged = mergeScopedMaterials(latestCached, result.items, {
        major,
        level,
        semester,
      });
      writeMaterialsCache(merged);
      window.dispatchEvent(new Event(CACHE_EVENT));
    } finally {
      if (reqId === requestIdRef.current) {
        setIsSyncing(false);
      }
    }
  }, []);

  return {
    items,
    isHydrated,
    isSyncing,
    syncScope,
  };
}
