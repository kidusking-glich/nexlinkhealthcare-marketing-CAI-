import Link from "next/link";
import Image from "next/image";
import { siteContent } from "@/content/siteContent";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={siteContent.logoUrl}
            alt={`${siteContent.companyName} logo`}
            width={140}
            height={44}
            className="h-10 w-auto object-contain"
            priority
          />
          <span className="sr-only">{siteContent.companyName}</span>
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          {siteContent.nav.map((item) => (
            <li key={item.label}>
              <Link href={item.href} className="rounded-md px-2 py-1 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="rounded-full bg-blue-700 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-800">
          Apply Now
        </Link>
      </nav>
    </header>
  );
}
