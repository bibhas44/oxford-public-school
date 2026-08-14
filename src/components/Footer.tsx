import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/data";

export default function Footer() {
  const exploreLinks = navLinks.slice(0, 5);
  const updateLinks = navLinks.slice(5);

  return (
    <footer className="border-t border-line bg-navy-deep text-white/80">
      <div className="container-max grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="inline-flex rounded-xl bg-white px-4 py-3">
            <Image
              src="/images/OPS_HF_Logo.png"
              alt={site.name}
              width={11344}
              height={3280}
              sizes="220px"
              className="h-10 w-auto"
            />
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {site.strapline}
          </p>
          <a
            href={site.facebook}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm font-medium text-marigold hover:underline"
          >
            Facebook
          </a>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/60 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
            Updates
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {updateLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/60 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/60">
            <li>
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phoneLink}`} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <span>{site.place}, West Bengal</span>
        </div>
      </div>
    </footer>
  );
}
