"use client";

import { usePathname } from "next/navigation";
import { getSessionId, getVisitorId } from "@/lib/clientIds";

// Enlace del botón flotante de WhatsApp: cuenta cada clic para las estadísticas.
export default function WhatsAppLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const pathname = usePathname();

  function track() {
    try {
      fetch("/api/track/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: pathname, visitorId: getVisitorId(), sessionId: getSessionId() }),
        keepalive: true,
      }).catch(() => {});
    } catch {}
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className={className}
      style={{ width: 52, height: 52 }}
      onClick={track}
      onAuxClick={track}
    >
      {children}
    </a>
  );
}
