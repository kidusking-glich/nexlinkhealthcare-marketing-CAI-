import { InquiryForm } from "@/components/InquiryForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ImageGallery } from "@/components/ImageGallery";
import { siteContent } from "@/content/siteContent";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <SiteHeader />

      <main>
        <section id="home" className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white">
          <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl" />
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-4 inline-block rounded-full border border-blue-300/30 bg-blue-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-100">{siteContent.hero.eyebrow}</p>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">{siteContent.hero.title}</h1>
              <p className="mt-4 max-w-xl text-blue-100/95">{siteContent.hero.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={siteContent.hero.primaryCta.href} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-blue-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-50">
                  {siteContent.hero.primaryCta.label}
                </a>
                <a href={siteContent.hero.secondaryCta.href} className="rounded-full border border-blue-200/80 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800/70">
                  {siteContent.hero.secondaryCta.label}
                </a>
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-blue-500/40 bg-blue-800/50">
                <Image
                  src={siteContent.heroImageUrl}
                  alt="Medicare.ET patient success story"
                  width={700}
                  height={500}
                  className="h-64 w-full object-cover"
                  priority
                />
              </div>
              <ul className="space-y-3 rounded-2xl border border-blue-500/40 bg-blue-800/50 p-6 shadow-xl shadow-blue-950/20">
                {siteContent.trustPoints.map((point) => (
                  <li key={point} className="text-sm text-blue-100">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Our Process</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Your Treatment Journey</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {siteContent.process.map((step) => (
              <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="bg-white/70">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Comprehensive Health Service</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">What We Do</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {siteContent.services.map((service) => (
                <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-100 hover:shadow-md">
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="team" className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">The Medicare Team</p>
          <h2 className="mt-2 text-3xl font-bold">Our Super Heroes</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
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

        <section className="bg-slate-100">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Great Success Stories</p>
            <h2 className="mt-2 text-3xl font-bold">Our Testimonials</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {siteContent.testimonials.map((item) => (
                <blockquote key={item.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                  <footer className="mt-3 text-sm font-semibold text-slate-900">
                    {item.name} - <span className="font-normal text-slate-600">{item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">September 2024 Gallery</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Patient Success Gallery</h2>
            <ImageGallery images={siteContent.gallery.map((item) => item.src)} />
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Request Callback</p>
              <h2 className="mt-2 text-3xl font-bold">Apply for Treatment</h2>
              <p className="mt-3 text-slate-600">
                Share your case details and our team will contact you with guidance on hospital options, travel planning, and next steps.
              </p>
              <h3 className="mt-8 text-lg font-semibold">Hospital Network</h3>
              <ul className="mt-3 grid gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm sm:grid-cols-2">
                {siteContent.hospitals.map((hospital) => (
                  <li key={hospital}>{hospital}</li>
                ))}
              </ul>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
