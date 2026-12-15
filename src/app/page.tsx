import type { Metadata } from "next";
import Image from "next/image";
import { NewsList } from "@/components/home/NewsList";
import { SectionHeading } from "@/components/home/SectionHeading";
import { RichText } from "@/components/ui/RichText";
import { getPublishedNews, getSiteContent } from "@/lib/cms/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** サイトTOP。縦長のLP（ランディングページ）として作る。各ページへの導線はヘッダーのメニューに任せる */
export default async function Home() {
  const [{ home }, news] = await Promise.all([getSiteContent(), getPublishedNews(5)]);

  return (
    <>
      {/*
        メインビジュアル。写真（public/images/hero-top.webp：ChatGPT で生成したイメージ写真）は人物と動物が右寄りで、
        PCでは写真を右64%に置き、左側に文字を並べる。スマホでは写真を上、文字を下に縦に並べる。
      */}
      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="relative aspect-[3/2] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[64%]">
          <Image
            src="/images/hero-top.webp"
            alt="犬と猫に寄り添って笑う女性（イメージ写真）"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[75%_center]"
          />
          {/* PC：写真の左端を白へなじませ、文字の領域と自然につなげる */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-white to-transparent md:block"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-12 md:py-36 lg:py-44">
          <div className="max-w-xl text-center md:max-w-[38%] md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/80 px-3 py-1 text-[11px] font-medium tracking-[0.2em] text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden="true" />
              ANIMAL HAPPINESS
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-wide text-slate-50 md:text-5xl md:whitespace-nowrap xl:text-6xl">{home.siteName}</h1>
            <p className="mt-5 text-lg font-medium tracking-[0.15em] text-cyan-100 md:text-2xl">{home.tagline}</p>
            <RichText source={home.description} className="mt-6 text-sm leading-relaxed text-slate-300 md:text-base" />
          </div>
        </div>
      </section>

      {/* お知らせはメインビジュアルのすぐ下に置く */}
      <section className="mx-auto max-w-6xl px-4 pt-12">
        <SectionHeading title={home.newsTitle} description={home.newsDescription} />
        <NewsList items={news} />
      </section>
    </>
  );
}
