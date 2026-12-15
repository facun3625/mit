"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getSessionId, getVisitorId, store } from "@/lib/clientIds";

// Registra una visita por cada página que se ve en el sitio público.
export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const visitorId = getVisitorId();
    const sessionId = getSessionId();

    // La fuente (referrer / UTM) se captura al entrar y se reutiliza durante toda la sesión.
    const acquisition = JSON.parse(
      store("session", "mit_acq", () => {
        const q = new URLSearchParams(location.search);
        return JSON.stringify({
          referrer: document.referrer || null,
          utmSource: q.get("utm_source"),
          utmMedium: q.get("utm_medium"),
          utmCampaign: q.get("utm_campaign"),
        });
      })
    );

    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: pathname, visitorId, sessionId, idioma: navigator.language, ...acquisition }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
