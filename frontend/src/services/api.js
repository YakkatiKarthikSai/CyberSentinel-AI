const API_ROOT = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_ROOT}${path}`, {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch {
    throw new Error("Cannot reach the CyberSentinel API. Confirm the backend is running on port 8000.");
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.detail || `The API returned HTTP ${response.status}.`);
  }
  return body;
}

export const api = {
  health: () => request("/api/health"),
  analytics: () => request("/api/analytics"),
  events: (params = {}) => request(`/api/events?${new URLSearchParams(params)}`),
  event: (id) => request(`/api/events/${encodeURIComponent(id)}`),
  investigate: (id, memoryEnabled) =>
    request(`/api/events/${encodeURIComponent(id)}/investigate`, {
      method: "POST",
      body: JSON.stringify({ memory_enabled: memoryEnabled }),
    }),
  compare: (id) =>
    request(`/api/investigations/compare/${encodeURIComponent(id)}`, { method: "POST" }),
  investigations: () => request("/api/investigations"),
  investigation: (id) => request(`/api/investigations/${encodeURIComponent(id)}`),
  feedback: (id, data) =>
    request(`/api/investigations/${encodeURIComponent(id)}/feedback`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  memories: () => request("/api/memories"),
};
