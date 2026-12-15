import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/top/ComingSoonPage";
import { siteSections } from "@/lib/site";

const section = siteSections.find((s) => s.href === "/page-01")!;

// 準備中のあいだは検索エンジンに登録しない
export const metadata: Metadata = { title: section.name, robots: { index: false, follow: true } };

export default function Page() {
  return <ComingSoonPage section={section} />;
}
