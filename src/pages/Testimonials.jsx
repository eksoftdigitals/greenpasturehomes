import { Quote } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { StaggerGrid, StaggerItem } from "../components/Motion.jsx";
import { TESTIMONIALS } from "../data/site.js";

export default function Testimonials() {
  return (
    <>
      <SeoHead
        title="Client Testimonials"
        description="Read stories from homeowners and diaspora investors who bought land and homes with Greenpasture Homes."
      />
      <PageHead badge="Client Stories" title="Client testimonials" hero="testimonials">
        For more than ten years, we have helped clients buy land and homes with confidence.
      </PageHead>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <StaggerGrid className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="flex h-full flex-col justify-between rounded-2xl bg-white p-7 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <Quote size={26} className="text-g3/60" />
                  <h2 className="mt-3 text-xl text-g">{t.title}</h2>
                  <blockquote className="mt-3 text-mut">{t.text}</blockquote>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4 font-semibold text-g">
                  {t.name}
                  <span className="block text-sm font-normal text-mut">{t.role}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </>
  );
}
