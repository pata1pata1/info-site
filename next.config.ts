import type { NextConfig } from "next";

// 情報提供コメントの画像添付（最大5枚 × 5MB）を Server Action で受け取るための上限。
// multipart の境界などのオーバーヘッド分を見込んで少し大きめにしている。
const UPLOAD_BODY_LIMIT = "26mb";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: UPLOAD_BODY_LIMIT,
    },
    // proxy（セッション更新）を通るリクエストの本文バッファ上限。既定の10MBでは画像が途中で切れる
    proxyClientMaxBodySize: UPLOAD_BODY_LIMIT,
  },
  // 動物虐待者情報の各ページは /abuse-info 配下へ移動した。旧URL（検索エンジン・外部リンク・本文中のリンク）は恒久リダイレクトで引き継ぐ
  async redirects() {
    return ["animal-abuse", "bad-business", "good-business", "prefectures", "search"].map((section) => ({
      source: `/${section}/:path*`,
      destination: `/abuse-info/${section}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
