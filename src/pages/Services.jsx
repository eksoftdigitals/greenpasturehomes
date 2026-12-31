import { Building2, Calendar, Compass, FileCheck, HardHat, Home as HomeIcon, KeyRound, Map } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { FadeUp, StaggerGrid, StaggerItem } from "../components/Motion.jsx";
import { useModals } from "../components/ModalContext.jsx";
import { SERVICES } from "../data/site.js";

const ICONS = [Building2, Compass, HardHat, FileCheck, KeyRound, Map, HomeIcon];

export default function Services() {
  const { openInspection } = useModals();

  return (
    <>
      <SeoHead
        title="Our Services"
        description="Real estate development, architectural design, construction, consultancy, property management, and site & services."
      />
      <PageHead badge="End-to-End Real Estate" title="Our services" hero="services">
        For individuals, groups and corporate organisations.
      </PageHead>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <StaggerGrid className="grid gap-6 md:grid-cols-2">
          {SERVICES.map(([t, d], idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <StaggerItem key={t}>
                <div className="flex h-full gap-4 rounded-2xl bg-white p-7 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-g2">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="text-2xl text-g">{t}</h2>
                    <p className="mt-2 text-mut">{d}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <FadeUp className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-linear-to-r from-g to-g2 p-8 text-white md:flex-row">
          <div>
            <h2 className="text-2xl md:text-3xl">Ready to discuss a project or estate?</h2>
            <p className="mt-1 text-white/80">Schedule a consultation or site visit with our team.</p>
          </div>
          <button
            onClick={() => openInspection()}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-o px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-o2"
          >
            <Calendar size={17} /> Book an inspection
          </button>
        </FadeUp>
      </section>
    </>
  );
}
