import Link from "next/link";
import Image from "next/image";
import { navLinks, site } from "@/data/site";
import { ButtonLink } from "@/components/button-link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" aria-label="Digital Bhanu home">
          <Image
            src="/images/digital-bhanu-logo-current.png"
            alt={`${site.brand} logo`}
            width={334}
            height={162}
            priority
            className="h-16 w-auto object-contain sm:h-20"
          />
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-cyan-glow"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden lg:block">
          <ButtonLink href="/contact">Book Consultation</ButtonLink>
        </div>
        <Link
          href="/contact"
          className="rounded-full border border-cyan-glow/40 px-4 py-2 text-sm font-semibold text-white lg:hidden"
        >
          Book
        </Link>
      </nav>
      <div className="flex gap-5 overflow-x-auto border-t border-white/5 px-4 py-3 lg:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap text-sm font-medium text-slate-300"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
