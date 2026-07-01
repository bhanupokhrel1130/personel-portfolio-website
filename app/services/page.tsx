import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI marketing strategy, social media marketing, SEO, paid ads consulting, content marketing, and AI automation services by Digital Bhanu.",
};

export default function ServicesPage() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="Consulting services designed for modern digital growth."
            description="Each service is built to give your business a smarter marketing system with AI-assisted planning, execution, and optimization."
          />
          <ButtonLink href="/contact">Book Consultation</ButtonLink>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
