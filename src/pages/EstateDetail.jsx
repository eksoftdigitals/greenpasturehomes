import { Link, useParams } from "react-router-dom";
import { Calculator, Calendar, Check, MapPin } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import { FadeUp, StaggerGrid, StaggerItem } from "../components/Motion.jsx";
import { PaymentCalculatorWidget } from "../components/PaymentCalculatorModal.jsx";
import { useModals } from "../components/ModalContext.jsx";
import { ESTATES, bySlug } from "../data/estates.js";

export default function EstateDetail() {
  const e = bySlug(useParams().slug);
  const { openInspection, openCalculator } = useModals();

  if (!e) {
    return (
      <div className="px-5 py-32 text-center">
        <h1 className="text-3xl text-g">Estate not found</h1>
        <Link to="/estates" className="mt-4 inline-block font-semibold text-o2">
          Back to all estates
        </Link>
      </div>
    );
  }

  const unit = e.kind === "plot" ? "plot" : "unit";

  return (
    <>
      <PageHead badge={`${e.state} · ${e.kind === "plot" ? "Serviced Plots" : "Ready Units"}`} title={e.name}>
        {e.tagline}
      </PageHead>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <FadeUp className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line">
          <div>
            <p className="flex items-center gap-2 font-medium text-g">
              <MapPin size={18} className="text-g2" />
              {e.location}
            </p>
            {e.note && <p className="mt-2 max-w-2xl text-sm text-mut">{e.note}</p>}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => openCalculator(e)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-4 py-2.5 text-sm font-bold text-g transition hover:bg-mint"
            >
              <Calculator size={16} /> Payment plan
            </button>
            <button
              onClick={() => openInspection(e.slug)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-o px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2"
            >
              <Calendar size={16} /> Book inspection
            </button>
          </div>
        </FadeUp>

        <FadeUp delay={0.05}>
          <h2 className="mt-12 text-2xl text-g md:text-3xl">
            {e.kind === "plot" ? "Plot sizes and prices" : "Units and prices"}
          </h2>
        </FadeUp>
        <StaggerGrid className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {e.options.map((o) => (
            <StaggerItem key={o.type + o.price}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg">
                <div>
                  {o.size && <p className="font-serif text-3xl text-g">{o.size}</p>}
                  <p className={o.size ? "mt-1.5 text-mut" : "font-serif text-xl text-g"}>{o.type}</p>
                </div>
                <p className="mt-5 border-t border-line pt-4 text-2xl font-bold text-o2">
                  {o.price}{" "}
                  <span className="text-sm font-normal text-mut">per {unit}</span>
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <FadeUp className="mt-14">
          <h2 className="text-2xl text-g md:text-3xl">What the estate includes</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {e.amenities.map((a) => (
              <li key={a} className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm text-ink ring-1 ring-line">
                <Check size={18} className="mt-0.5 shrink-0 text-g3" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </FadeUp>

        <FadeUp className="mt-14 rounded-2xl bg-sage/70 p-6 ring-1 ring-line md:p-8">
          <h2 className="mb-5 text-2xl text-g">Calculate your {e.name} payment plan</h2>
          <PaymentCalculatorWidget initialEstate={e} />
        </FadeUp>

        <FadeUp className="mt-16 border-t border-line pt-10">
          <h2 className="text-2xl text-g">Other estates</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {ESTATES.filter((x) => x.slug !== e.slug).map((x) => (
              <Link
                key={x.slug}
                to={`/estates/${x.slug}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-g ring-1 ring-line transition hover:bg-sage hover:text-o2"
              >
                {x.name}
              </Link>
            ))}
          </div>
        </FadeUp>
      </section>
    </>
  );
}
