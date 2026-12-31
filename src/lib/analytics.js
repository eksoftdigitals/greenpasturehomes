const GA_ID = import.meta.env.VITE_GA_ID;
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;

let initialized = false;

const META_EVENT_MAP = {
  book_inspection_open: "Schedule",
  inspection_submit: "Lead",
  enquiry_submit: "Lead",
  whatsapp_click: "Contact",
  calculator_open: "ViewContent",
  payment_plan_whatsapp: "InitiateCheckout",
  brochure_download: "ViewContent",
};

export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { send_page_view: false });

    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(s);
  }

  if (PIXEL_ID) {
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq("init", PIXEL_ID);
  }
}

export function trackPageView(path, title = document.title) {
  if (typeof window === "undefined") return;
  if (GA_ID && typeof window.gtag === "function") {
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: title,
    });
  }
  if (PIXEL_ID && typeof window.fbq === "function") {
    window.fbq("track", "PageView");
  }
}

export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;
  if (GA_ID && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
  if (PIXEL_ID && typeof window.fbq === "function") {
    const standard = META_EVENT_MAP[name];
    if (standard) {
      window.fbq("track", standard, params);
    } else {
      window.fbq("trackCustom", name, params);
    }
  }
}
