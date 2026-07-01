import Link from "next/link";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-glow/10 ring-1 ring-cyan-glow/30">
              <Sparkles className="h-5 w-5 text-cyan-glow" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold text-white">{site.brand}</span>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            AI marketing strategy, content systems, paid campaigns, SEO, and automation for ambitious businesses.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Navigation
          </h3>
          <div className="grid gap-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-400 hover:text-cyan-glow">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Contact
          </h3>
          <div className="grid gap-3 text-sm text-slate-400">
            <a className="flex items-center gap-2 hover:text-cyan-glow" href={`mailto:${site.email}`}>
              <Mail className="h-4 w-4" /> {site.email}
            </a>
            <a className="flex items-center gap-2 hover:text-cyan-glow" href={`tel:${site.phone}`}>
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {site.location}
            </span>
            <div className="flex gap-3 pt-2">
              {site.socials.map((social) => (
                <a key={social.label} href={social.href} className="text-slate-400 hover:text-cyan-glow">
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {site.brand}. All rights reserved.
      </div>
    </footer>
  );
}
