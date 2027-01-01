export const MATERIALS_CACHE_KEY = "materials_index_cache";

export function getMaterialKey(item) {
  return `${item.major}-${item.level}-${item.semester}-${item.subject}-${item.instructor}-${item.driveId}`;
}

export function readMaterialsCache() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(MATERIALS_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.items) ? parsed.items : [];
  } catch {
    return [];
  }
}

export function writeMaterialsCache(items) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      MATERIALS_CACHE_KEY,
      JSON.stringify({
        items,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage quota or disabled localStorage errors
  }
}

function matchesNormalizedScope(item, scope) {
  if (scope.major && String(item.major || "").toLowerCase() !== scope.major) {
    return false;
  }
  if (scope.level > 0 && Number(item.level) !== scope.level) {
    return false;
  }
  if (scope.semester > 0 && Number(item.semester) !== scope.semester) {
    return false;
  }
  return true;
}

export function mergeScopedMaterials(existingItems = [], freshItems = [], scope = {}) {
  const normalized = {
    major: scope?.major ? String(scope.major).toLowerCase() : "",
    level: Number(scope?.level) || 0,
    semester: Number(scope?.semester) || 0,
  };

  if (!normalized.major && !normalized.level && !normalized.semester) {
    return freshItems;
  }

  const kept = existingItems.filter(
    (item) => !matchesNormalizedScope(item, normalized)
  );
  const merged = [...kept, ...freshItems];
  const seen = new Set();
  const deduped = [];

  for (const item of merged) {
    const key = getMaterialKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(item);
  }

  return deduped;
}
