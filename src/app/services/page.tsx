import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteContent } from "@/content/siteContent";

export default function ServicesPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <section>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Comprehensive Health Service</p>
          <h1 className="mt-2 text-4xl font-bold">Our Services</h1>
          <p className="mt-4 max-w-3xl text-slate-600">
            From your first consultation to post-treatment follow-up, we provide practical support to reduce delays and improve treatment outcomes.
          </p>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          {siteContent.services.map((service) => (
            <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <h2 className="text-xl font-semibold">{service.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{service.description}</p>
            </article>
          ))}
        </section>

        <section className="mt-14 rounded-2xl bg-blue-900 p-8 text-white shadow-sm transition hover:shadow-lg">
          <h2 className="text-2xl font-bold">Ready to Start?</h2>
          <p className="mt-2 text-blue-100">Tell us your medical requirement and we will guide your next steps quickly.</p>
          <Link href="/contact" className="mt-5 inline-block rounded-lg bg-white px-5 py-3 text-sm font-semibold text-blue-800 hover:bg-blue-50">
            Apply for Treatment
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
