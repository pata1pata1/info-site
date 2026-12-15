import type { NewsItem } from "./types";

/**
 * お知らせの初期データ。
 * Supabase 未接続時の表示と、DB 初期データの元データとして使う（接続後は /admin/news で管理）。
 */
export const seedNews: NewsItem[] = [
  { id: "n-001", date: "2026-12-16", label: "お知らせ", title: "サイトをリニューアルしました", body: "" },
];
