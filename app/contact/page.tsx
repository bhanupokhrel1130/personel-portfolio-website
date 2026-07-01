import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation with Digital Bhanu for AI marketing strategy, SEO, paid ads, content marketing, and automation.",
};

export default function ContactPage() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Book Consultation"
            title="Let’s discuss your AI marketing growth plan."
            description="Share your business goals and the service you are interested in. The form is structured for future email integration and stores no data by default."
          />
          <div className="mt-8 grid gap-4">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-slate-300 hover:border-cyan-glow/40">
              <Mail className="h-5 w-5 text-cyan-glow" /> {site.email}
            </a>
            <a href={`tel:${site.phone}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-slate-300 hover:border-cyan-glow/40">
              <Phone className="h-5 w-5 text-cyan-glow" /> {site.phone}
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-slate-300">
              <MapPin className="h-5 w-5 text-cyan-glow" /> {site.location}
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
