import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { FadeUp } from "../components/Motion.jsx";
import { EMAIL, HEAD_OFFICE, PHONE, PHONE_RAW } from "../data/site.js";

const SECTIONS = [
  {
    title: "1. Who we are",
    body: [
      "Greenpasture Homes (RC: 1138175) is a real estate development company registered with the Corporate Affairs Commission (CAC) and the Real Estate Developers Association of Nigeria (REDAN), with offices in Abuja and Ogun State.",
      "This Privacy Policy explains how we collect, use, and protect personal information when you browse our website, explore our estates, use our payment calculator, or submit an enquiry or site inspection request.",
    ],
  },
  {
    title: "2. Information you provide to us",
    body: [
      "We only collect personal information that you voluntarily submit through our forms and interactive tools:",
    ],
    list: [
      "Contact & general enquiries: your full name, email address, phone number (optional), reason for contact, estate of interest, and your message.",
      "Site inspection bookings (in-person or live virtual tours): your full name, phone/WhatsApp number, email address, preferred estate, visit mode, preferred date and time, number of visitors, referral source, and any notes.",
      "Payment plan inquiries: if you choose to send a calculated payment plan via WhatsApp, the selected estate, plot/unit option, deposit percentage, and installment duration are included in your pre-filled message.",
    ],
  },
  {
    title: "3. How we use your information",
    list: [
      "To respond to property enquiries, confirm physical or virtual site inspections, and share estate documentation or pricing details.",
      "To guide you through payment plans, allocation steps, and title verification (such as CofO and RofO).",
      "To keep an internal record of enquiries so our sales and client-service team can follow up promptly.",
      "To improve our website, estate listings, and customer experience.",
    ],
  },
  {
    title: "4. WhatsApp, database storage & third-party services",
    body: [
      "Our website uses a small set of trusted services to operate smoothly:",
    ],
    list: [
      "Supabase: used to store submitted enquiries securely and to serve estate listings, news articles, and gallery photos.",
      "WhatsApp: when you submit a contact form, inspection request, or payment plan, the site opens WhatsApp with a pre-filled message so you can chat directly with our team. Messages sent on WhatsApp are also subject to WhatsApp's privacy policy.",
      "Google Maps & Google Fonts: Estate detail pages embed Google Maps so you can view estate locations in Abuja and Ogun State, and pages load typography from Google Fonts.",
      "Browser sessionStorage: used strictly to remember if you dismissed the welcome inspection popup during your current browsing session. We do not use third-party advertising trackers.",
    ],
  },
  {
    title: "5. Data sharing & security",
    body: [
      "We do not sell, rent, or trade your personal information to third-party marketers or advertising networks.",
      "Access to submitted enquiries is restricted to authorised Greenpasture Homes staff handling client support, inspections, and property transactions.",
    ],
  },
  {
    title: "6. Your rights & data retention",
    body: [
      "We keep enquiry records only as long as needed to assist you with your property search, ongoing transaction, or legal obligations.",
      "In line with applicable data protection standards (including the Nigeria Data Protection Act), you may request access to, correction of, or deletion of your personal information at any time by contacting us.",
    ],
  },
  {
    title: "7. Updates to this policy",
    body: [
      "We may update this Privacy Policy from time to time as our website or services evolve. Any updates will be published on this page with the revised effective date.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="How Greenpasture Homes collects, uses, and protects your information across our website and enquiry forms."
      />
      <PageHead badge="Legal & Trust" title="Privacy policy" hero="privacy">
        Your privacy. Respected. Protected.
      </PageHead>

      <article className="mx-auto max-w-3xl px-5 py-16">
        <FadeUp>
          <p className="text-sm font-semibold text-g2">Last updated: December 2026</p>
          <p className="mt-3 text-mut">
            This policy explains what information Greenpasture Homes collects through our website, how we use it to assist with your property enquiries and site inspections, and how you can reach us regarding your data.
          </p>
        </FadeUp>

        {SECTIONS.map((s) => (
          <FadeUp key={s.title} className="mt-10">
            <h2 className="text-2xl text-g">{s.title}</h2>
            {s.body?.map((p) => (
              <p key={p} className="mt-3 text-mut">
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-3 list-disc space-y-2 pl-6 text-mut">
                {s.list.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            )}
          </FadeUp>
        ))}

        <FadeUp className="mt-12 rounded-2xl border-l-4 border-o bg-white p-6 shadow-sm ring-1 ring-line">
          <h2 className="text-2xl text-g">Questions about your information</h2>
          <p className="mt-3 text-mut">
            If you have any questions about this policy or would like to update or remove your details, contact us at{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-o2 hover:underline">
              {EMAIL}
            </a>{" "}
            or call{" "}
            <a href={`tel:+${PHONE_RAW}`} className="font-semibold text-g hover:underline">
              {PHONE}
            </a>
            .
          </p>
          <p className="mt-2 text-xs text-mut">Head office: {HEAD_OFFICE}</p>
        </FadeUp>
      </article>
    </>
  );
}
