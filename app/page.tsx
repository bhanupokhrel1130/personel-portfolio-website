import Image from "next/image";
import Link from "next/link";
import { BrainCircuit, CheckCircle2, LineChart, MessageSquareQuote, ShieldCheck, Zap } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { blogPosts } from "@/data/blog";
import { services } from "@/data/services";
import { site } from "@/data/site";

const process = [
  "Discover the business goals, audience, offer, and current marketing gaps.",
  "Design a practical AI-assisted strategy for growth, content, ads, SEO, and automation.",
  "Build campaigns, workflows, and optimization habits that your business can maintain.",
  "Track performance, learn from data, and improve the system every month.",
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="orb left-10 top-16 h-72 w-72 bg-cyan-glow" />
        <div className="orb right-0 top-28 h-96 w-96 bg-purple-glow" />
        <div className="absolute inset-0 bg-ai-grid bg-[length:44px_44px] opacity-25" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-cyan-glow/30 bg-cyan-glow/10 px-4 py-2 text-sm font-semibold text-cyan-glow">
              {site.role}
            </p>
            <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Grow smarter with AI-powered marketing systems.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Digital Bhanu helps brands use AI strategy, automation, SEO, paid ads, and content marketing to attract better leads and scale with clarity.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Book Consultation</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Explore Services</ButtonLink>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {["AI Strategy", "Automation", "Growth Marketing"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
                  <p className="text-sm font-semibold text-white">{item}</p>
                  <p className="mt-1 text-xs text-slate-400">Built for measurable business impact</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-line float-slow relative rounded-[2rem] bg-white/[0.04] p-3 shadow-glow backdrop-blur-xl">
            <Image
              src="/images/digital-bhanu-hero.jpg"
              alt="Futuristic AI marketing consultant hero visual for Digital Bhanu"
              width={1024}
              height={1024}
              priority
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="About Digital Bhanu"
            title={`Marketing expertise led by ${site.owner}.`}
            description="Digital Bhanu blends human strategy with AI-powered workflows to help businesses plan smarter, create faster, and convert more consistently."
          />
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              ["Strategic", "Clear roadmaps before random tactics."],
              ["AI-enabled", "Practical tools that save time and improve output."],
              ["Growth-focused", "Every idea connects back to leads, sales, and trust."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                <CheckCircle2 className="mb-5 h-7 w-7 text-cyan-glow" />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Services"
            title="AI marketing services for every stage of growth."
            description="Choose a focused consulting service or combine multiple areas into a complete growth system."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-glow/10 via-white/[0.04] to-purple-glow/10 p-8">
            <SectionHeading
              eyebrow="Why Choose"
              title="Premium consulting with practical execution."
              description="The work is designed for business owners who want modern marketing without confusion, clutter, or disconnected tools."
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              [BrainCircuit, "AI-first thinking", "Use AI to improve speed, insight, and personalization."],
              [LineChart, "Data-led decisions", "Prioritize the channels and content that move results."],
              [ShieldCheck, "Professional systems", "Create repeatable workflows instead of one-off campaigns."],
              [Zap, "Fast execution", "Move from strategy to action with clear next steps."],
            ].map(([Icon, title, text]) => (
              <div key={String(title)} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                <Icon className="mb-4 h-6 w-6 text-cyan-glow" />
                <h3 className="font-semibold text-white">{String(title)}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">{String(text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Process"
            title="A clear AI marketing process from audit to optimization."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {process.map((step, index) => (
              <div key={step} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                <span className="text-sm font-bold text-cyan-glow">0{index + 1}</span>
                <p className="mt-4 text-sm leading-7 text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Testimonials" title="Client feedback will be featured here." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
                <MessageSquareQuote className="mb-5 h-7 w-7 text-purple-glow" />
                <p className="text-sm leading-7 text-slate-300">
                  Placeholder testimonial for future client success stories, campaign improvements, and consulting outcomes.
                </p>
                <p className="mt-5 text-sm font-semibold text-white">Client Name</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Blog" title="Latest AI marketing insights." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {blogPosts.map((post) => (
              <Link key={post.slug} href="/blog" className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-glow/40">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-glow">{post.category}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-cyan-glow/20 bg-gradient-to-r from-cyan-glow/15 via-white/[0.05] to-purple-glow/15 p-8 text-center shadow-glow sm:p-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to build your AI-powered marketing advantage?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Book a consultation with Digital Bhanu and turn your marketing into a smarter, faster, more reliable growth system.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Book Consultation</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
