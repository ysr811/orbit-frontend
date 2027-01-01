"use server";

import { getBackendUrl } from "./materials";

/**
 * Fetches live materials for the requested academic scope from the Express backend.
 * Returns { ok: false, items: [] } on transient errors so cached client data stays intact.
 */
export async function syncMaterialsAction(scope = {}) {
  try {
    const rawMajor =
      typeof scope?.major === "string" ? scope.major.trim().toLowerCase() : "";
    const major = rawMajor === "cs" || rawMajor === "it" ? rawMajor : "";

    const parsedLevel = Number.parseInt(String(scope?.level || ""), 10);
    const level =
      Number.isInteger(parsedLevel) && parsedLevel >= 1 && parsedLevel <= 10
        ? parsedLevel
        : 0;

    const parsedSemester = Number.parseInt(String(scope?.semester || ""), 10);
    const semester =
      Number.isInteger(parsedSemester) &&
      parsedSemester >= 1 &&
      parsedSemester <= 4
        ? parsedSemester
        : 0;

    const params = new URLSearchParams();
    if (major) params.set("major", major);
    if (level > 0) params.set("level", String(level));
    if (semester > 0) params.set("semester", String(semester));
    if (major || level > 0 || semester > 0) {
      params.set("fresh", "1");
    }

    const qs = params.toString();
    const res = await fetch(`${getBackendUrl()}/api/materials${qs ? `?${qs}` : ""}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });

    if (!res.ok) {
      return { ok: false, items: [] };
    }

    const payload = await res.json();
    return {
      ok: true,
      items: Array.isArray(payload?.data) ? payload.data : [],
      updatedAt: payload?.updatedAt || new Date().toISOString(),
    };
  } catch {
    return { ok: false, items: [] };
  }
}
