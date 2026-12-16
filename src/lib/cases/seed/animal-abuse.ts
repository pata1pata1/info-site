import type { AnimalAbuseCase } from "../types";

/**
 * 動物虐待事案。
 * 記載内容は各 Source に書かれている事実のみ。情報源にない事項（控訴の有無など）は「記載なし」と明記する。
 */
export const animalAbuseCases: AnimalAbuseCase[] = [
  {
    "category": "animal-abuse",
    "slug": "news-2026-kimotsuki-cats",
    "title": "国道に猫6匹を置き去りにした疑いで男性を書類送検",
    "region": "鹿児島県肝付町",
    "animalType": "猫",
    "status": "書類送検",
    "summary": "鹿児島県肝付町で猫6匹を国道に置き去りにした疑いで男性が書類送検されたと報じられました。",
    "reportedAt": "2026-12-05",
    "statusNote": "書類送検は有罪の確定を意味しません。",
    "currentStatus": "2026年12月11日付の報道見出しで書類送検を確認しました。その後の処分は確認できていません。",
    "updatedAt": "2026-12-16",
    "timeline": [
      {
        "date": "2026-12-05",
        "title": "猫6匹の遺棄をめぐる刑事告発を報道",
        "sourceIds": [
          "s1"
        ]
      },
      {
        "date": "2026-12-08",
        "title": "国道に猫6匹を置き去りにしたとして男性が動物愛護法違反の疑いで書類送検されたと報道",
        "sourceIds": [
          "s2"
        ]
      },
      {
        "date": "2026-12-11",
        "title": "テレビ朝日も保護団体の告発と男性の書類送検を報道",
        "sourceIds": [
          "s3"
        ]
      }
    ],
    "facts": [
      {
        "text": "FNNは猫6匹の遺棄をめぐる刑事告発を報じました。",
        "sourceIds": [
          "s1"
        ]
      },
      {
        "text": "TBS NEWS DIGは男性が動物愛護法違反の疑いで書類送検されたと報じました。",
        "sourceIds": [
          "s2"
        ]
      },
      {
        "text": "テレビ朝日は保護団体の告発と男性の書類送検を報じました。",
        "sourceIds": [
          "s3"
        ]
      }
    ],
    "sources": [
      {
        "id": "s1",
        "publisher": "FNNプライムオンライン",
        "title": "【映像】猫6匹遺棄の瞬間か カメラが一部始終を撮影 映像の人物を動物愛護法違反の疑いで刑事告発 鹿児島・肝付町",
        "url": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE15am9abmJyWFM2b2pVTmNnZ3hCZUZpRVhYcExQNHFzd1dPbEp6V2FOSEpyb2hQd1VvdVJqTDZmdmZlWXZqdWwxblN0ajBMZw?oc=5",
        "publishedAt": "2026-12-05",
        "kind": "報道"
      },
      {
        "id": "s2",
        "publisher": "TBS NEWS DIG",
        "title": "国道にネコ6匹を置き去り…男性1人を動物愛護法違反の疑いで書類送検 保護団体が設置した防犯カメラが一部始終を撮影",
        "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE5SM0xQam1VSEJzTUs1ZlBnSWZ0TVM0SFRuWFE4czAtM01NemppYjBKT0pFMEpMMllXbXloU3N3OWJjZk54WlRxTmM1N1hwTVlfWFR5N3JHUFRmUU02WmYzVg?oc=5",
        "publishedAt": "2026-12-08",
        "kind": "報道"
      },
      {
        "id": "s3",
        "publisher": "テレ朝NEWS",
        "title": "道路にネコ6匹置き去り 男性を書類送検 動物愛護法違反で保護団体が告発 鹿児島",
        "url": "https://news.google.com/rss/articles/CBMickFVX3lxTFBhMk80UVpRM1lneTNETmluNzhWMndKbWc2QU9Uak9MNFFFTGhvTlFfak5kZzM4U1V0b09ybUFsRWlqdllZNXVOLTFoV2hYNjVjbVI5TldGX1hLTm0zeVJrVHBEMDYtMl83TVlNTHVfcjZIZw?oc=5",
        "publishedAt": "2026-12-11",
        "kind": "報道"
      }
    ],
    "legalProgress": [
      "書類送検（報道）"
    ]
  },
  {
    "category": "animal-abuse",
    "slug": "news-2026-fuji-toy-poodle",
    "title": "砂浜に飼い犬を埋めた疑いで飼い主を逮捕",
    "region": "静岡県富士市",
    "animalType": "犬（トイプードル）",
    "status": "逮捕",
    "summary": "静岡県富士市で飼い犬のトイプードルを砂浜に埋めた疑いで飼い主が逮捕されたと報じられました。飼い主は犬が死んでいると思ったと説明し、容疑を否認しています。",
    "reportedAt": "2026-12-02",
    "statusNote": "逮捕は有罪の確定を意味しません。",
    "currentStatus": "2026年12月03日付の報道見出しで逮捕を確認しました。その後の処分は確認できていません。",
    "updatedAt": "2026-12-16",
    "timeline": [
      {
        "date": "2026-12-02",
        "title": "砂浜にトイプードルを埋めた疑いで飼い主が逮捕されたと報道。飼い主は犬が死んでいると思ったと説明し、容疑を否認",
        "sourceIds": [
          "s1"
        ]
      },
      {
        "date": "2026-12-03",
        "title": "通行人が犬の鳴き声に気付いたと報道",
        "sourceIds": [
          "s2"
        ]
      }
    ],
    "facts": [
      {
        "text": "静岡朝日テレビによると、飼い主は犬が死んでいると思ったと説明し、容疑を否認しています。",
        "sourceIds": [
          "s1"
        ]
      },
      {
        "text": "FNNによると、通行人が犬の鳴き声に気付きました。",
        "sourceIds": [
          "s2"
        ]
      }
    ],
    "sources": [
      {
        "id": "s1",
        "publisher": "静岡朝日テレビ（Yahoo!ニュース）",
        "title": "砂浜から鳴き声…首まで埋まったトイプードルが 飼い主の61歳の男を逮捕 「死んでいると思って埋葬した」容疑を否認 静岡・富士市（静岡朝日テレビ）",
        "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE9JOXI2anJ0M0NMTXlwb1Q0NEl2Y2ZWZXByUEJBaVNScGZDODQyYWhWSDFzU2dhXzhjc1pQTWRDWHZndU16R3VXSll6TmJxWEdVWVF0UUVDcklOZ2tudnJob0l5dThPdUtuTm5sNm1JX2dkdENmVXVrMlNzQjFsTlk?oc=5",
        "publishedAt": "2026-12-02",
        "kind": "報道"
      },
      {
        "id": "s2",
        "publisher": "FNNプライムオンライン",
        "title": "トイプードルを砂浜に生き埋めか 鳴き声で通行人が気付く「首から上だけ出ている状態」 飼い主の男「死んでいると思って埋葬した」 動物愛護法違反の疑いで逮捕 静岡・富士市",
        "url": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1US3M4OXBJamt0dFR6TjFOVWUtYTJYZlR6OGM5azZ0M3U3cmZGdFExYXZYdUZQcGxVWFA5YmxsZjF5My1jR1FPRnVZWmlsQQ?oc=5",
        "publishedAt": "2026-12-03",
        "kind": "報道"
      }
    ],
    "legalProgress": [
      "逮捕（報道）"
    ]
  },
  {
    slug: "saitama-cat-abuse-video-2017",
    category: "animal-abuse",
    title: "猫13匹の虐待・殺傷を動画撮影し投稿した事件",
    summary:
      "2016年3月〜2017年4月、埼玉県内で猫13匹に熱湯をかける、ガスバーナーであぶるなどして9匹を殺し4匹に重傷を負わせ、その様子を動画で投稿したとして、元税理士の男性が動物愛護法違反の罪に問われた事件。2017年12月、東京地裁で懲役1年10月・執行猶予4年の判決が言い渡されたと報じられています。",
    personName: "大矢誠（報道時52歳・元税理士）",
    region: "埼玉県",
    animalType: "猫",
    occurredAt: "2016年3月〜2017年4月",
    reportedAt: "2017-10-03",
    status: "有罪判決",
    statusNote:
      "2017年12月12日の東京地裁判決。控訴の有無・判決確定については、本ページで確認した情報源には記載がありません。",
    timeline: [
      {
        date: "2016-03",
        dateNote: "〜2017年4月",
        title: "猫13匹への虐待",
        description:
          "猫13匹に熱湯をかけたり、ガスバーナーであぶるなどして虐待し、9匹を殺し、4匹に重傷を負わせたとされる。虐待の様子は動画撮影され、インターネット上に投稿されていたと報じられている。",
        sourceIds: ["jprime-10739", "jprime-11219", "tospo-13634"],
      },
      {
        date: "2017-08-27",
        title: "警視庁保安課が逮捕",
        description: "動物愛護法違反の疑いで逮捕。その後、東京地検が起訴したと報じられている（起訴日は情報源に記載なし）。",
        sourceIds: ["jprime-10739"],
      },
      {
        date: "2017-11-28",
        title: "東京地裁で初公判",
        description: "被告は起訴内容を認めたと報じられている。",
        sourceIds: ["jprime-11219"],
      },
      {
        date: "2017-12-12",
        title: "東京地裁が判決",
        description: "懲役1年10月、執行猶予4年の判決が言い渡されたと報じられている。",
        sourceIds: ["tospo-13634"],
      },
    ],
    facts: [
      {
        text: "被告は元税理士の大矢誠氏（報道時52歳）。罪名は動物愛護法違反。",
        sourceIds: ["jprime-11219", "tospo-13634"],
      },
      {
        text: "対象は猫13匹で、うち9匹が死亡、4匹が重傷を負ったとされる。",
        sourceIds: ["jprime-11219", "tospo-13634"],
      },
      {
        text: "犯行期間は2016年3月から2017年4月とされる。",
        sourceIds: ["jprime-11219", "tospo-13634"],
      },
      {
        text: "虐待の様子を撮影した動画がインターネット上に投稿されていたと報じられている。",
        sourceIds: ["jprime-10739", "jprime-11219"],
      },
    ],
    legalProgress: [
      "2017年8月27日：警視庁保安課が動物愛護法違反の疑いで逮捕",
      "東京地検が起訴（起訴日は情報源に記載なし）",
      "2017年11月28日：東京地裁で初公判。被告は起訴内容を認めた",
      "2017年12月12日：東京地裁が懲役1年10月・執行猶予4年の判決",
    ],
    currentStatus:
      "2017年12月12日、東京地裁で懲役1年10月・執行猶予4年の有罪判決が言い渡されたと報じられています。控訴の有無や判決の確定、その後の状況については、本ページで確認した情報源には記載がありません。",
    sources: [
      {
        id: "jprime-10739",
        publisher: "週刊女性PRIME",
        title: "＜埼玉・深谷市＞猫虐待殺傷の一部始終を動画撮影した、鬼畜男の正体",
        publishedAt: "2017-10-03",
        url: "https://www.jprime.jp/articles/-/10739",
        kind: "報道",
      },
      {
        id: "toyokeizai-192795",
        publisher: "東洋経済オンライン（週刊女性PRIME編集部）",
        title: "猫を殺傷し動画公開した､ある税理士の実像 ガスバーナーで焼かれ黒焦げに…",
        publishedAt: "2017-10-14",
        url: "https://toyokeizai.net/articles/-/192795",
        kind: "報道",
      },
      {
        id: "jprime-11219",
        publisher: "週刊女性PRIME",
        title: "＜猫虐待殺傷事件初公判＞駆除が一転、猫への復讐と残虐殺害動画が目的に",
        publishedAt: "2017-12-05",
        url: "https://www.jprime.jp/articles/-/11219",
        kind: "報道",
      },
      {
        id: "tospo-13634",
        publisher: "東スポWEB",
        title: "【猫惨殺裁判】杉本彩　執行猶予判決に怒る「法律で裁かれなくても見合った罰は下るはず」",
        publishedAt: "2017-12-13",
        url: "https://www.tokyo-sports.co.jp/articles/-/13634",
        kind: "報道",
      },
    ],
    updatedAt: "2026-10-07",
  },
];
