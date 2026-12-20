"use client";

import dynamic from "next/dynamic";

/**
 * The form reads the URL (?product=, ?doc=), so it renders in the browser anyway; its own chunk keeps
 * /contact's initial JavaScript at the site-wide baseline (Phase 16 todo 17).
 */
export const LazyWhatsAppForm = dynamic(() => import("./WhatsAppForm").then((m) => m.WhatsAppForm), {
  ssr: false,
  loading: () => <p className="text-muted">Loading the form…</p>,
});
