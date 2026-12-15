// Ids anónimos del navegador (visitante persistente y sesión de la pestaña).
function uid() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function store(kind: "local" | "session", key: string, make: () => string): string {
  try {
    const s = kind === "local" ? localStorage : sessionStorage;
    let v = s.getItem(key);
    if (!v) { v = make(); s.setItem(key, v); }
    return v;
  } catch {
    return make();
  }
}

export const getVisitorId = () => store("local", "mit_vid", uid);
export const getSessionId = () => store("session", "mit_sid", uid);
