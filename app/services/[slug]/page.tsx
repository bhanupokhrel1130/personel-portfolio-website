import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { services } from "@/data/services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.short,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-glow/10 via-white/[0.04] to-purple-glow/10 p-8 shadow-glow sm:p-12">
          <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-glow/10 ring-1 ring-cyan-glow/30">
            <Icon className="h-7 w-7 text-cyan-glow" />
          </span>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-glow">
            Service Detail
          </p>
          <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white sm:text-6xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {service.short}
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Book Consultation</ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <DetailList title="Benefits" items={service.benefits} />
          <DetailList title="Process" items={service.process} ordered />
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl">
            <h2 className="text-2xl font-bold text-white">Who it is for</h2>
            <p className="mt-5 text-sm leading-7 text-slate-300">{service.audience}</p>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="secondary">Discuss This Service</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailList({
  title,
  items,
  ordered,
}: {
  title: string;
  items: readonly string[];
  ordered?: boolean;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <div className="mt-5 grid gap-4">
        {items.map((item, index) => (
          <div key={item} className="flex gap-3">
            {ordered ? (
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-glow/10 text-xs font-bold text-cyan-glow">
                {index + 1}
              </span>
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-glow" />
            )}
            <p className="text-sm leading-7 text-slate-300">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
