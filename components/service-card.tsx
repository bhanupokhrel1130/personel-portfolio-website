import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-glow/50 hover:bg-cyan-glow/[0.07]"
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-glow/20 to-purple-glow/20 ring-1 ring-white/10">
          <Icon className="h-6 w-6 text-cyan-glow" aria-hidden="true" />
        </span>
        <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-cyan-glow" />
      </div>
      <h3 className="text-xl font-semibold text-white">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{service.short}</p>
    </Link>
  );
}
