import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteContent } from "@/content/siteContent";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <section>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">About Us</p>
          <h1 className="mt-2 text-4xl font-bold">No Room for Chance in Your Health</h1>
          <p className="mt-4 max-w-3xl text-slate-600">
            Medicare.ET supports patients across East Africa who need specialized treatment in India. We coordinate medical review, hospital matching,
            travel planning, and treatment follow-through to make healthcare access simpler and more reliable.
          </p>
        </section>

        <section id="team" className="mt-14">
          <h2 className="text-2xl font-bold">Our Team</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {siteContent.team.map((member) => (
              <article key={member.name} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{member.specialty}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
          <h2 className="text-2xl font-bold">Why Patients Trust Us</h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            {siteContent.trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
