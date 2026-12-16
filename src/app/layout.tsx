import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSiteContent } from "@/lib/cms/content";
import { toPlainText } from "@/lib/richtext";
import { navItems, siteUrl } from "@/lib/site";
import "./globals.css";

// 管理画面での保存時は revalidatePath で即時更新する。DB を直接編集した場合もこの間隔で反映される
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const { home } = await getSiteContent();
  const images = [{ url: "/social.jpg", width: 1200, height: 630, alt: "アニマルハピネス｜動物に幸せの権利を" }];
  return {
    // canonical は各公開ページで相対パスを指定する（ここで指定すると全ページに継承されてしまうため）
    metadataBase: new URL(siteUrl),
    title: {
      default: `${home.siteName} | ${home.tagline}`,
      template: `%s | ${home.siteName}`,
    },
    description: toPlainText(home.description),
    applicationName: home.siteName,
    openGraph: { type: "website", siteName: home.siteName, locale: "ja_JP", images },
    twitter: { card: "summary_large_image", images },
    // Google Search Console の所有権確認
    verification: { google: "ixrcXoZGT9zQxP10S1IFnLz4n6gjKPbdcAgSBpjXeDw" },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getSiteContent();

  return (
    <html lang="ja" className="h-full scroll-smooth bg-night antialiased">
      <body className="flex min-h-full flex-col text-slate-300">
        <Header siteName={content.home.siteName} tagline={content.home.tagline} navItems={navItems} />
        <main className="flex-1">{children}</main>
        <Footer home={content.home} navItems={navItems} />
      </body>
    </html>
  );
}
