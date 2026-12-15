import type { Metadata } from "next";
import { NewsList } from "@/components/home/NewsList";
import { SectionHeading } from "@/components/home/SectionHeading";
import { SiteSectionCard } from "@/components/top/SiteSectionCard";
import { RichText } from "@/components/ui/RichText";
import { getPublishedNews, getSiteContent } from "@/lib/cms/content";
import { siteSections } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [{ home }, news] = await Promise.all([getSiteContent(), getPublishedNews(5)]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-section">
        <div className="hero-art pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-cyan-400/[0.07] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/5 px-3 py-1 text-[11px] font-medium tracking-[0.2em] text-cyan-200/80">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgb(103_232_249/0.8)]" aria-hidden="true" />
            ANIMAL HAPPINESS
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-wide text-slate-50 md:text-6xl">{home.siteName}</h1>
          <div className="glow-line mt-6 w-40 md:w-56" aria-hidden="true" />
          <p className="mt-6 text-lg font-medium tracking-[0.15em] text-cyan-100 md:text-2xl">{home.tagline}</p>
          <RichText source={home.description} className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-12">
        <SectionHeading title="コンテンツ" />
        <ul className="grid gap-5 md:grid-cols-3">
          {siteSections.map((section) => (
            <li key={section.href}>
              <SiteSectionCard section={section} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-14">
        <SectionHeading title={home.newsTitle} description={home.newsDescription} />
        <NewsList items={news} />
      </section>
    </>
  );
}
