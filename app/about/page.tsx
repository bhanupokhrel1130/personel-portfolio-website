import type { Metadata } from "next";
import { Award, BrainCircuit, Target } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Bhanu Bhakta Pokhrel, the AI Marketing Expert and Consultant behind Digital Bhanu.",
};

export default function AboutPage() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="About Me"
            title={`${site.owner}, founder of ${site.brand}.`}
            description="I help businesses adopt AI-powered marketing in a clear, practical, and results-focused way. My work connects strategy, content, paid campaigns, SEO, and automation into systems that support real business growth."
          />
          <p className="mt-6 text-base leading-8 text-slate-300">
            Digital Bhanu is built for brands that want modern marketing without noise. The approach is simple: understand the business, identify the strongest opportunities, use AI where it genuinely improves speed or quality, and keep every campaign tied to measurable outcomes.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Book Consultation</ButtonLink>
          </div>
        </div>
        <div className="grid gap-5">
          {[
            [BrainCircuit, "AI Marketing Expertise", "Strategy and execution powered by practical AI workflows."],
            [Target, "Growth-Focused Consulting", "Clear recommendations around leads, visibility, conversion, and trust."],
            [Award, "Professional Brand Thinking", "Premium positioning and content systems that make businesses easier to choose."],
          ].map(([Icon, title, text]) => (
            <div key={String(title)} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl">
              <Icon className="mb-4 h-7 w-7 text-cyan-glow" />
              <h2 className="text-xl font-semibold text-white">{String(title)}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{String(text)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
