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

      <section id="tiktok" aria-labelledby="tiktok-title" className="mt-12 scroll-mt-20 bg-section px-4 py-12 text-center md:py-16">
        <div className="mx-auto max-w-5xl text-pretty leading-relaxed text-slate-300">
          <h2 id="tiktok-title" className="text-balance text-lg font-bold text-slate-50 md:text-3xl">
            <span aria-hidden="true">🐾 </span><span className="inline-block">TikTokグループチャット</span> <span className="block text-cyan-100 md:inline">メンバー募集中！</span>
          </h2>
          <p className="mt-5 text-balance text-lg font-bold">動物たちの未来を一緒に変えていきませんか？</p>
          <p className="mt-3">
            動物虐待をなくしたい。<br />
            小さな命を守りたい。<br />
            そんな想いを持つ仲間を募集しています。
          </p>
          <p className="mt-4 font-bold text-cyan-100">一人ひとりの想いを大きな力に。</p>

          <div className="my-8 grid gap-5 text-left md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="text-lg font-bold text-slate-50">
                <span className="mb-2 block text-amber-100"><span aria-hidden="true">☀️ </span>1組</span>
                元気いっぱい！アクティブクラス
              </h3>
              <p className="mt-2">元気いっぱいで積極的に活動される方が多い！明るく活気あふれるクラスです。</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="text-lg font-bold text-slate-50">
                <span className="mb-2 block text-cyan-100"><span aria-hidden="true">🌸 </span>2組</span>
                優しさあふれる穏やかクラス
              </h3>
              <p className="mt-2">心優しくおしとやかな女性が多い！温かく穏やかな雰囲気のクラスです。</p>
            </div>
          </div>

          <p>どちらのクラスも動物たちを想う気持ちは同じ。</p>
          <p className="mt-2 text-balance font-bold text-slate-50">自分に合ったクラスで、無理なく楽しく一緒に活動しませんか？</p>
          <p className="mt-4 text-balance text-cyan-100"><span aria-hidden="true">🐾 </span>皆さまのご参加を心よりお待ちしています。</p>

          <div className="mt-8">
            <p className="text-balance">参加をご希望の方は、TikTokでゆたてぃ@動物警備隊に希望の組（1組・2組）をお伝えください。</p>
            <a
              href="https://www.tiktok.com/@yuta_ty"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-cyan-100 px-6 py-3 font-bold text-white transition-colors hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 sm:w-auto"
            >
              TikTokで参加について問い合わせる
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
