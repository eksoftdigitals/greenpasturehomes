import { Link } from "react-router-dom";
import { ArrowRight, Building2, Calendar, Home } from "lucide-react";
import SeoHead from "../components/SeoHead.jsx";
import { useModals } from "../components/ModalContext.jsx";

export default function NotFound() {
  const { openInspection } = useModals();

  return (
    <>
      <SeoHead title="Page Not Found" />
      <section className="mx-auto max-w-2xl px-5 py-28 text-center">
        <span className="inline-block rounded-full bg-mint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-g">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 text-4xl text-g md:text-5xl">We couldn&apos;t find that page.</h1>
        <p className="mt-4 text-mut">
          The link may have moved or been mistyped. Explore our verified estates in Abuja and Ogun State, or book a site inspection with our team.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-g px-6 py-3 text-sm font-bold text-white transition hover:bg-g2"
          >
            <Home size={16} /> Go home
          </Link>
          <Link
            to="/estates"
            className="inline-flex items-center gap-2 rounded-xl bg-sage px-6 py-3 text-sm font-bold text-g transition hover:bg-mint"
          >
            <Building2 size={16} /> Explore estates <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            onClick={() => openInspection()}
            className="inline-flex items-center gap-2 rounded-xl bg-o px-6 py-3 text-sm font-bold text-white transition hover:bg-o2"
          >
            <Calendar size={16} /> Book inspection
          </button>
        </div>
      </section>
    </>
  );
}
