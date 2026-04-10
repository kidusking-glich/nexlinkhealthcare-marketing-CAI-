import { InquiryForm } from "@/components/InquiryForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteContent } from "@/content/siteContent";

export default function ContactPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <section>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Request Callback</p>
          <h1 className="mt-2 text-4xl font-bold">Contact Us</h1>
          <p className="mt-4 max-w-3xl text-slate-600">
            Share your case details and our coordination team will get back to you with suitable hospital options and treatment pathways.
          </p>
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold">Hospital Network</h2>
            <ul className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              {siteContent.hospitals.map((hospital) => (
                <li key={hospital}>{hospital}</li>
              ))}
            </ul>
          </div>
          <InquiryForm />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
