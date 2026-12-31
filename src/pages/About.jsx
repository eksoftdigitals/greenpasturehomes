import { Quote } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { FadeUp, StaggerGrid, StaggerItem } from "../components/Motion.jsx";
import { VALUES, LEADERS } from "../data/site.js";

export default function About() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about Greenpasture Homes—CAC & REDAN registered real estate developer in Abuja and Ogun State since 2013."
      />
      <PageHead badge="Since 2013" title="About Greenpasture Homes" hero="about">
        Building with Purpose. Delivering with Integrity.
      </PageHead>
      <section className="mx-auto max-w-4xl px-5 py-16">
        <FadeUp>
          <h2 className="text-3xl text-g">Who we are</h2>
          <p className="mt-4 text-mut">
            We are a modern real estate development company with mass housing properties in the FCT, Abuja. We are registered with the Corporate Affairs Commission (CAC) and the Real Estate Developers Association of Nigeria (REDAN).
          </p>
          <p className="mt-4 text-mut">
            The quest for quality, affordable housing brought us into real estate development in 2013. We are developing 32.1 hectares across Greenpasture Homes Housing Estates Phases 1 to 5 in Apo Resettlement, Abuja, and now have an estate in Ogun State.
          </p>
        </FadeUp>

        <FadeUp delay={0.08} className="mt-14">
          <h2 className="text-3xl text-g">Our experience</h2>
          <p className="mt-4 text-mut">
            Built on years of hands-on real estate development experience, Greenpasture Homes understands what truly matters to homeowners and investors: quality, trust, value, and timely delivery. Our expertise covers the development of well-planned residential estates and investment-ready properties in strategic locations within Abuja, designed to meet modern living standards.
          </p>
          <p className="mt-4 text-mut">
            Backed by a diverse and highly skilled team of professionals, engineers, and project managers, we work with clients and investors from different backgrounds, offering clarity, transparency, and a deep understanding of their unique needs every step of the way.
          </p>

          <blockquote className="mt-8 rounded-2xl bg-linear-to-br from-[#072719] via-g to-g2 p-7 text-white shadow-lg">
            <Quote size={26} className="text-o" />
            <p className="mt-3 font-serif text-2xl leading-snug">
              “Excellence isn’t just our standard—it’s where we begin.”
            </p>
            <footer className="mt-3 text-sm font-semibold text-mint">
              — Oluwale Oloyede, Founder & CEO
            </footer>
          </blockquote>
        </FadeUp>

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          <StaggerItem>
            <div className="h-full rounded-2xl bg-linear-to-br from-g to-g2 p-7 text-white shadow-lg">
              <h3 className="text-2xl text-mint">Our vision</h3>
              <p className="mt-3 text-white/85">
                To ensure that houses and housing services are available, affordable and accessible to everyone at all times.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="h-full rounded-2xl bg-linear-to-br from-g2 to-g p-7 text-white shadow-lg">
              <h3 className="text-2xl text-mint">Our mission</h3>
              <p className="mt-3 text-white/85">
                To establish a reliable and trustworthy real estate development company that partners with individuals, groups and corporate organisations to make their housing dreams come true.
              </p>
            </div>
          </StaggerItem>
        </StaggerGrid>

        <FadeUp className="mt-16 rounded-2xl border-l-4 border-g3 bg-sage/80 p-7 ring-1 ring-line">
          <h2 className="text-2xl text-g">Our commitment</h2>
          <p className="mt-2 text-ink/85">
            At Greenpasture Homes, we value transparency, responsiveness, and trust. Every enquiry is treated with the attention and respect it deserves.
          </p>
        </FadeUp>

        <FadeUp className="mt-16">
          <h2 className="text-3xl text-g">Our core values</h2>
        </FadeUp>
        <StaggerGrid className="mt-5 grid gap-3 sm:grid-cols-2">
          {VALUES.map((v) => (
            <StaggerItem key={v}>
              <li className="list-none rounded-xl border-l-4 border-o bg-white px-5 py-3.5 font-semibold text-g shadow-sm ring-1 ring-line">
                {v}
              </li>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <FadeUp className="mt-16">
          <h2 className="text-3xl text-g">Leadership team</h2>
        </FadeUp>
        <StaggerGrid className="mt-6 grid gap-6 sm:grid-cols-3">
          {LEADERS.map(([n, r, img]) => (
            <StaggerItem key={n}>
              <div className="group overflow-hidden rounded-2xl bg-white ring-1 ring-line transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-64 w-full overflow-hidden bg-sage">
                  <img
                    src={img}
                    alt={`${n} — ${r}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="font-serif text-xl text-g">{n}</p>
                  <p className="mt-0.5 text-sm font-medium text-g2">{r}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </>
  );
}
