import Link from "next/link";
import type { SiteSection } from "@/lib/site";

/** サイトTOPに並べる各コンテンツへの入口カード */
export function SiteSectionCard({ section }: { section: SiteSection }) {
  return (
    <Link href={section.href} className="panel panel-glow group flex h-full flex-col overflow-hidden rounded-xl">
      <div className="h-0.5 w-full bg-gradient-to-r from-cyan-400 via-cyan-400/40 to-transparent" aria-hidden="true" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-bold text-slate-50">{section.name}</h3>
          {section.comingSoon && (
            <span className="rounded-full bg-slate-400/10 px-2 py-0.5 text-[11px] text-slate-300 ring-1 ring-inset ring-slate-400/25">
              準備中
            </span>
          )}
        </div>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">{section.description}</p>
        <div className="mt-5 flex justify-end border-t border-line pt-4 text-sm">
          <span className="font-semibold text-cyan-300 transition-colors group-hover:text-cyan-200">
            見る
            <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
