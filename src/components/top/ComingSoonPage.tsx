import Link from "next/link";
import type { SiteSection } from "@/lib/site";

/** 中身ができるまでの仮ページ */
export function ComingSoonPage({ section }: { section: SiteSection }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-section">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-14">
        <nav aria-label="パンくずリスト" className="text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition-colors hover:text-cyan-200">TOP</Link>
            </li>
            <li aria-hidden="true" className="text-slate-600">/</li>
            <li aria-current="page" className="text-slate-300">{section.name}</li>
          </ol>
        </nav>
        <h1 className="mt-5 text-2xl font-bold tracking-wide text-slate-50 md:text-3xl">{section.name}</h1>
        <div className="mt-5 h-0.5 w-32 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-400/40 to-transparent" aria-hidden="true" />
        <p className="mt-6 text-sm leading-relaxed text-slate-300 md:text-base">このページは現在準備中です。公開までしばらくお待ちください。</p>
      </div>
    </section>
  );
}
