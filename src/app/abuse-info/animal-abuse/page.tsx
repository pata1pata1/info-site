import type { Metadata } from "next";
import { CategoryPage } from "@/components/info/CategoryPage";
import { getSiteContent } from "@/lib/cms/content";
import { toPlainText } from "@/lib/richtext";

export async function generateMetadata(): Promise<Metadata> {
  const text = (await getSiteContent()).categories["animal-abuse"];
  return { title: text.title, description: toPlainText(text.description), alternates: { canonical: "/abuse-info/animal-abuse" } };
}

export default function Page() {
  return <CategoryPage slug="animal-abuse" />;
}
