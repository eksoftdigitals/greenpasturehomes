
import { useState } from "react";
import { BellRing, CheckCircle2, Send } from "lucide-react";
import { saveSubscriber } from "../lib/supabase.js";
import { trackEvent } from "../lib/analytics.js";
import { openWhatsApp } from "../lib/whatsapp.js";

export default function AlertSignup({
  variant = "footer",
  source = "footer",
}) {
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const val = contact.trim();

    if (!val || loading) return;

    const isEmail = val.includes("@");
    const channel = isEmail ? "email" : "whatsapp";

    setLoading(true);
    setError("");

    try {
      const res = await saveSubscriber({
        contact: val,
        channel,
        source,
      });

      if (!res.ok && !res.skipped) {
        console.error("Subscriber signup failed:", res.error);
        setError(res.error?.message || "Unable to complete your subscription. Please try WhatsApp.");
        return;
      }

      trackEvent("newsletter_signup", {
        source,
        channel,
      });

      setSent(true);
      setContact("");
    } catch (err) {
      console.error("Subscriber signup failed:", err);

      setError(
        "Unable to complete your subscription. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappSignup = () => {
    openWhatsApp(
      "Hello Greenpasture Homes, please add me to your new estate & promo alert list.",
      {
        source: "alert_signup",
      }
    );
  };

  if (variant === "card") {
    return (
      <div className="mt-16 rounded-2xl bg-gradient-to-br from-[#072719] via-g to-g2 p-7 text-white shadow-lg md:p-9">
        <div className="grid items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-g3/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-mint ring-1 ring-g3/40">
              <BellRing size={13} />
              Investor Alerts
            </span>

            <h2 className="mt-2.5 text-2xl md:text-3xl">
              Get notified on new estate launches
            </h2>

            <p className="mt-2 text-sm text-white/80">
              Be the first to hear about new phases, early-bird plot
              prices, and site progress updates.
            </p>
          </div>

          <div className="md:col-span-6">
            {sent ? (
              <div className="flex items-center gap-2.5 rounded-xl bg-white/10 p-4 text-sm font-semibold text-mint backdrop-blur-sm">
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-o"
                />
                <span>
                  You&apos;re subscribed! We&apos;ll send new launch
                  alerts directly to you.
                </span>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or WhatsApp number..."
                  aria-label="Email or WhatsApp number for estate alerts"
                  disabled={loading}
                  className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/60 outline-none backdrop-blur-sm focus:border-o focus:bg-white/15 disabled:opacity-60"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-o px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-o2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={15} />
                  {loading ? "Submitting..." : "Notify me"}
                </button>
              </form>
            )}

            {error && (
              <p role="alert" className="mt-2 text-xs font-medium text-red-300">
                {error}
              </p>
            )}

            <p className="mt-2.5 text-xs text-white/65">
              Prefer instant chat?{" "}
              <button
                type="button"
                onClick={whatsappSignup}
                className="font-semibold text-mint underline hover:text-o"
              >
                Join via WhatsApp
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 max-w-sm">
      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-mint">
        <BellRing size={13} className="text-o" />
        New-Estate Launch Alerts
      </p>

      {sent ? (
        <p className="mt-2 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2.5 text-xs font-medium text-mint">
          <CheckCircle2 size={15} className="shrink-0 text-o" />
          Subscribed! You&apos;ll be notified on new phases.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-2 flex gap-2">
          <input
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Email or WhatsApp number"
            aria-label="Email or WhatsApp number for estate alerts"
            disabled={loading}
            className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-white/55 outline-none focus:border-o focus:bg-white/15 disabled:opacity-60"
          />

          <button
            type="submit"
            disabled={loading}
            className="shrink-0 rounded-lg bg-o px-3.5 py-2 text-xs font-bold text-white transition hover:bg-o2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Saving..." : "Notify me"}
          </button>
        </form>
      )}

      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
