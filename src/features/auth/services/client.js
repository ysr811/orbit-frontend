import { getBackendUrl } from "@/features/materials/services/materials";

/**
 * Sends a server-to-server POST request to the Express backend auth API.
 */
export async function postAuthBackend(path, payload) {
  const baseUrl = getBackendUrl().replace(/\/+$/, "");
  const headers = {
    "Content-Type": "application/json",
    ...(process.env.API_SECRET
      ? { Authorization: `Bearer ${process.env.API_SECRET}` }
      : {}),
  };

  const res = await fetch(`${baseUrl}/api/auth${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const data = await res.json().catch(() => null);
  return {
    ok: res.ok,
    status: res.status,
    data,
  };
}
