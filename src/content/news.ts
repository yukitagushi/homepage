export type NewsCategory = "お知らせ" | "実績" | "採用" | "イベント";

export type NewsItem = {
  date: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  slug: string;
};

export const newsItems: NewsItem[] = [
  {
    date: "2025.06.30",
    category: "お知らせ",
    title: "ホームページをリニューアルしました",
    excerpt:
      "この度、弊社ホームページを全面リニューアルいたしました。より見やすく、わかりやすいサイトを目指して...",
    slug: "2025-06-30-renewal",
  },
  {
    date: "2025.06.15",
    category: "実績",
    title: "大型アームロール車架装を完成しました",
    excerpt:
      "岩手県内のお客様より御注文いただいた大型アームロール車の架装が完成し、納車いたしました...",
    slug: "2025-06-15-armroll",
  },
  {
    date: "2025.06.01",
    category: "お知らせ",
    title: "夏季休業のお知らせ",
    excerpt:
      "誠に勝手ながら、下記期間を夏季休業とさせていただきます。休業期間：2025年8月13日（水）～8月16日（土）...",
    slug: "2025-06-01-summer-holiday",
  },
  {
    date: "2025.05.20",
    category: "採用",
    title: "自動車整備士を募集しています",
    excerpt:
      "事業拡大に伴い、自動車整備士を募集しております。経験者優遇、未経験者も歓迎いたします...",
    slug: "2025-05-20-recruit",
  },
  {
    date: "2025.05.10",
    category: "イベント",
    title: "展示会出展のお知らせ",
    excerpt:
      "岩手トラックショー2025に出展いたします。皆様のご来場を心よりお待ちしております...",
    slug: "2025-05-10-exhibition",
  },
  {
    date: "2025.04.25",
    category: "お知らせ",
    title: "ゴールデンウィーク休業のお知らせ",
    excerpt:
      "誠に勝手ながら、下記期間をゴールデンウィーク休業とさせていただきます...",
    slug: "2025-04-25-gw-holiday",
  },
];

export const newsCategories = [
  "すべて",
  "お知らせ",
  "実績",
  "採用",
  "イベント",
] as const;
