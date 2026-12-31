import { PHONE_RAW } from "../data/site.js";
import { saveEnquiry } from "./supabase.js";
import { trackEvent } from "./analytics.js";

export function openWhatsApp(message, meta = {}) {
  trackEvent("whatsapp_click", meta);
  window.open(`https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

export function submitEnquiry({ message, payload }) {
  if (payload) {
    saveEnquiry(payload);
    const eventName =
      payload.kind === "contact" ? "enquiry_submit" : "inspection_submit";
    trackEvent(eventName, {
      estate: payload.estate || "unspecified",
      reason: payload.reason || payload.visit_mode || "",
    });
  }
  openWhatsApp(message, {
    source: payload?.kind || "form",
    estate: payload?.estate || "unspecified",
  });
}
