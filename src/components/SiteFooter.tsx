import Link from "next/link";
import { siteContent } from "@/content/siteContent";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-gradient-to-b from-white to-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-bold text-blue-800">{siteContent.companyName}</p>
          <p className="mt-2 text-sm text-slate-600">No room for chance in your health.</p>
        </div>
        <ul className="grid gap-2 text-sm text-slate-700">
          {siteContent.footerLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="transition hover:text-blue-700">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
