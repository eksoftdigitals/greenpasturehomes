import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import { FadeUp } from "../components/Motion.jsx";
import { ESTATES } from "../data/estates.js";
import { PHONE, PHONE_RAW, EMAIL, HEAD_OFFICE, BRANCH_OFFICE } from "../data/site.js";

const TIMES = ["9:00am", "10:00am", "11:00am", "12:00pm", "1:00pm", "2:00pm", "3:00pm", "4:00pm"];
const SOURCES = ["Online search", "Social media", "Family or friend referral", "Other"];
const field =
  "mt-1 w-full rounded-lg border border-line bg-cream/60 px-3.5 py-3 text-sm text-ink outline-none transition focus:border-g2 focus:bg-white focus:ring-2 focus:ring-g3/25";

export default function Contact() {
  const [params] = useSearchParams();
  const [sent, setSent] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const submit = (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(ev.target));
    const msg = `Site inspection request\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nEstate: ${d.estate}\nVisitors: ${d.visitors}\nDate: ${d.date} at ${d.time}\nHeard about us: ${d.source}\nNotes: ${d.notes || "None"}`;
    window.open(`https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <>
      <PageHead badge="Visit Us" title="Book a site inspection">
        Tell us which estate and when. We will confirm your visit.
      </PageHead>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-5">
        <FadeUp className="rounded-2xl bg-gradient-to-br from-g to-g2 p-7 text-white shadow-lg lg:col-span-2">
          <h2 className="text-2xl text-mint">Reach us directly</h2>
          <div className="mt-6 space-y-5 text-sm">
            <p className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-o" />
              <span>
                <b className="block text-white">Phone</b>
                <a href={`tel:+${PHONE_RAW}`} className="text-white/85 hover:text-mint">
                  {PHONE}
                </a>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-o" />
              <span>
                <b className="block text-white">Email</b>
                <a href={`mailto:${EMAIL}`} className="text-white/85 hover:text-mint">
                  {EMAIL}
                </a>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-o" />
              <span>
                <b className="block text-white">Head office (Abuja)</b>
                <span className="text-white/80">{HEAD_OFFICE}</span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-o" />
              <span>
                <b className="block text-white">Branch office (Ogun)</b>
                <span className="text-white/80">{BRANCH_OFFICE}</span>
              </span>
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.1} className="lg:col-span-3">
          <form onSubmit={submit} className="grid gap-4 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-line sm:grid-cols-2">
            <label className="text-sm font-semibold text-ink">
              Full name *<input name="name" required className={field} />
            </label>
            <label className="text-sm font-semibold text-ink">
              Phone number *<input name="phone" type="tel" required className={field} />
            </label>
            <label className="text-sm font-semibold text-ink">
              Email address *<input name="email" type="email" required className={field} />
            </label>
            <label className="text-sm font-semibold text-ink">
              Number of visitors *<input name="visitors" type="number" min="1" defaultValue="1" required className={field} />
            </label>
            <label className="text-sm font-semibold text-ink sm:col-span-2">
              Estate of interest *
              <select
                name="estate"
                required
                defaultValue={ESTATES.find((e) => e.slug === params.get("estate"))?.name || ""}
                className={field}
              >
                <option value="" disabled>
                  Pick an estate
                </option>
                {ESTATES.map((e) => (
                  <option key={e.slug} value={e.name}>
                    {e.name}, {e.location}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold text-ink">
              Preferred visit day *<input name="date" type="date" min={today} required className={field} />
            </label>
            <label className="text-sm font-semibold text-ink">
              Preferred time *
              <select name="time" required defaultValue="" className={field}>
                <option value="" disabled>
                  Select time
                </option>
                {TIMES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold text-ink sm:col-span-2">
              How did you hear about us? *
              <select name="source" required defaultValue="" className={field}>
                <option value="" disabled>
                  Select option
                </option>
                {SOURCES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-semibold text-ink sm:col-span-2">
              Special requirements or questions
              <textarea name="notes" rows="3" className={field} />
            </label>
            <button className="flex items-center justify-center gap-2 rounded-xl bg-o px-6 py-3.5 font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2 sm:col-span-2">
              <MessageCircle size={18} /> Send request on WhatsApp
            </button>
            {sent && (
              <p role="status" className="flex items-center gap-2 rounded-xl bg-mint/60 p-3.5 text-sm font-medium text-g sm:col-span-2">
                <CheckCircle2 size={18} className="shrink-0 text-g2" />
                Your request opened in WhatsApp. Send the message to complete your booking.
              </p>
            )}
          </form>
        </FadeUp>
      </section>
    </>
  );
}
