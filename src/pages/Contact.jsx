import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { FadeUp } from "../components/Motion.jsx";
import useEstates from "../hooks/useEstates.js";
import { PHONE, PHONE_RAW, EMAIL, HEAD_OFFICE, BRANCH_OFFICE } from "../data/site.js";
import { submitEnquiry } from "../lib/whatsapp.js";

const TIMES = ["9:00am", "10:00am", "11:00am", "12:00pm", "1:00pm", "2:00pm", "3:00pm", "4:00pm"];
const SOURCES = ["Online search", "Social media", "Family or friend referral", "Other"];
const REASONS = [
  "Property enquiry",
  "Site inspection",
  "Payment plan & financing",
  "Title & documentation (CofO / RofO)",
  "Diaspora investment",
  "Architectural & construction services",
  "Consultancy & property management",
  "Partnership / corporate acquisition",
  "Other",
];

const field =
  "mt-1 w-full rounded-lg border border-line bg-cream/60 px-3.5 py-3 text-sm text-ink outline-none transition focus:border-g2 focus:bg-white focus:ring-2 focus:ring-g3/25";

export default function Contact() {
  const ESTATES = useEstates();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const isBookRoute = pathname === "/book" || Boolean(params.get("estate"));

  const [mode, setMode] = useState(isBookRoute ? "inspection" : "message");
  const [reason, setReason] = useState("");
  const [sent, setSent] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setMode(isBookRoute ? "inspection" : "message");
    setSent(false);
  }, [isBookRoute, pathname]);

  const submitMessage = (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(ev.target));
    const lines = [
      "New contact message",
      `Full Name: ${d.name}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone || "Not provided"}`,
      `Reason for Contact: ${d.reason}`,
    ];
    if (d.estate) lines.push(`Estate of Interest: ${d.estate}`);
    if (d.preferredDate) lines.push(`Preferred Date: ${d.preferredDate}`);
    lines.push(`Message: ${d.message || "None"}`);
    const body = lines.join("\n");
    submitEnquiry({
      message: body,
      payload: {
        kind: "contact",
        name: d.name,
        email: d.email,
        phone: d.phone || "",
        reason: d.reason,
        estate: d.estate || "",
        preferred_date: d.preferredDate || null,
        message: d.message || "",
      },
    });
    setSent(true);
  };

  const submitInspection = (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(ev.target));
    const msg = `Site inspection request\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nEstate: ${d.estate}\nVisitors: ${d.visitors}\nDate: ${d.date} at ${d.time}\nHeard about us: ${d.source}\nNotes: ${d.notes || "None"}`;
    submitEnquiry({
      message: msg,
      payload: {
        kind: "inspection",
        name: d.name,
        email: d.email,
        phone: d.phone,
        estate: d.estate,
        visitors: Number(d.visitors || 1),
        preferred_date: d.date,
        preferred_time: d.time,
        source: d.source,
        message: d.notes || "",
      },
    });
    setSent(true);
  };

  const showEstateField = reason === "Property enquiry" || reason === "Site inspection";

  return (
    <>
      <SeoHead
        title={mode === "inspection" ? "Book a Site Inspection" : "Contact Us"}
        description="Contact Greenpasture Homes or schedule a physical or virtual site inspection for our Abuja and Ogun State estates."
      />
      <PageHead
        badge={mode === "inspection" ? "Visit Us" : "Get in Touch"}
        title={mode === "inspection" ? "Book a site inspection" : "Contact Greenpasture Homes"}
        hero="contact"
      >
        {mode === "inspection"
          ? "Tell us which estate and when. We will confirm your visit."
          : "Have a question about an estate, payment plan, or site visit? We are here to help."}
      </PageHead>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-5">
        <FadeUp className="rounded-2xl bg-linear-to-br from-g to-g2 p-7 text-white shadow-lg lg:col-span-2">
          <h2 className="text-2xl text-mint">Reach us directly</h2>
          <p className="mt-2 text-sm text-white/75">
            At Greenpasture Homes, every enquiry is treated with the attention and respect it deserves.
          </p>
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
          <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-line">
            {/* Mode Switcher */}
            <div className="mb-6 flex gap-2 rounded-xl bg-sage p-1.5">
              {[
                ["message", "Send Us a Message", Send],
                ["inspection", "Book a Site Inspection", Calendar],
              ].map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setMode(id);
                    setSent(false);
                  }}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    mode === id
                      ? "bg-g text-white shadow-sm"
                      : "text-g hover:bg-mint/70"
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {mode === "message" ? (
                <motion.form
                  key="message"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={submitMessage}
                  className="grid gap-4 sm:grid-cols-2"
                >
                  <div className="mb-1 sm:col-span-2">
                    <h2 className="text-2xl text-g">Send Us a Message</h2>
                    <p className="mt-1 text-sm text-mut">
                      Fill out the contact form and a member of our team will get back to you promptly.
                    </p>
                  </div>

                  <label className="text-sm font-semibold text-ink">
                    Full Name *
                    <input name="name" required placeholder="John Ibrahim" className={field} />
                  </label>

                  <label className="text-sm font-semibold text-ink">
                    Email Address *
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="john.ibrahim@email.com"
                      className={field}
                    />
                  </label>

                  <label className="text-sm font-semibold text-ink">
                    Phone Number
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+234 (805) 123-4567"
                      className={field}
                    />
                  </label>

                  <label className="text-sm font-semibold text-ink">
                    Reason for Contact *
                    <select
                      name="reason"
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className={field}
                    >
                      <option value="" disabled>
                        Select a reason...
                      </option>
                      {REASONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </label>

                  <AnimatePresence>
                    {showEstateField && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="grid gap-4 overflow-hidden sm:col-span-2 sm:grid-cols-2"
                      >
                        <label className="text-sm font-semibold text-ink">
                          Estate of Interest
                          <select name="estate" defaultValue="" className={field}>
                            <option value="">Any / Not sure yet</option>
                            {ESTATES.map((e) => (
                              <option key={e.slug} value={`${e.name}, ${e.location}`}>
                                {e.name} — {e.location}
                              </option>
                            ))}
                          </select>
                        </label>
                        {reason === "Site inspection" && (
                          <label className="text-sm font-semibold text-ink">
                            Preferred Visit Date
                            <input name="preferredDate" type="date" min={today} className={field} />
                          </label>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <label className="text-sm font-semibold text-ink sm:col-span-2">
                    How can we help you?
                    <textarea
                      name="message"
                      rows="4"
                      placeholder="Tell us about your dream property..."
                      className={field}
                    />
                  </label>

                  <button className="flex items-center justify-center gap-2 rounded-xl bg-o px-6 py-3.5 font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2 sm:col-span-2">
                    <Send size={17} /> Send Message
                  </button>

                  {sent && (
                    <div
                      role="status"
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-mint/60 p-3.5 text-sm font-medium text-g sm:col-span-2"
                    >
                      <span className="flex items-center gap-2">
                        <CheckCircle2 size={18} className="shrink-0 text-g2" />
                        Your message opened in WhatsApp. Hit send there and our team will respond promptly.
                      </span>
                      <a href={`mailto:${EMAIL}`} className="text-xs font-bold underline hover:text-o2">
                        Or email {EMAIL}
                      </a>
                    </div>
                  )}
                </motion.form>
              ) : (
                <motion.form
                  key="inspection"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={submitInspection}
                  className="grid gap-4 sm:grid-cols-2"
                >
                  <div className="mb-1 sm:col-span-2">
                    <h2 className="text-2xl text-g">Schedule a Site Inspection</h2>
                    <p className="mt-1 text-sm text-mut">
                      Pick your preferred estate, date and time for a guided tour.
                    </p>
                  </div>

                  <label className="text-sm font-semibold text-ink">
                    Full name *<input name="name" required placeholder="John Ibrahim" className={field} />
                  </label>
                  <label className="text-sm font-semibold text-ink">
                    Phone number *<input name="phone" type="tel" required placeholder="+234 (805) 123-4567" className={field} />
                  </label>
                  <label className="text-sm font-semibold text-ink">
                    Email address *<input name="email" type="email" required placeholder="john.ibrahim@email.com" className={field} />
                  </label>
                  <label className="text-sm font-semibold text-ink">
                    Number of visitors *<input name="visitors" type="number" min="1" defaultValue="1" required className={field} />
                  </label>
                  <label className="text-sm font-semibold text-ink sm:col-span-2">
                    Estate of interest *
                    <select
                      key={ESTATES.length}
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
                    <textarea name="notes" rows="3" placeholder="Any specific plot size or questions..." className={field} />
                  </label>
                  <button className="flex items-center justify-center gap-2 rounded-xl bg-o px-6 py-3.5 font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2 sm:col-span-2">
                    <MessageCircle size={18} /> Send request on WhatsApp
                  </button>
                  {sent && (
                    <p
                      role="status"
                      className="flex items-center gap-2 rounded-xl bg-mint/60 p-3.5 text-sm font-medium text-g sm:col-span-2"
                    >
                      <CheckCircle2 size={18} className="shrink-0 text-g2" />
                      Your request opened in WhatsApp. Send the message to complete your booking.
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeUp>
      </section>
    </>
  );
}