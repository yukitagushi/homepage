"use client";

import { useState } from "react";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Badge from "@/components/Badge";
import { newsItems, newsCategories } from "@/content/news";

const ITEMS_PER_PAGE = 6;

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("すべて");
  const [page, setPage] = useState(1);

  const filtered =
    activeCategory === "すべて"
      ? newsItems
      : newsItems.filter((n) => n.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  function handleCategory(cat: string) {
    setActiveCategory(cat);
    setPage(1);
  }

  return (
    <>
      <PageHero english="News" title="お知らせ一覧" />

      <section className="py-16">
        <Container>
          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {newsCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* News list */}
          <div className="mt-8 divide-y divide-gray-200">
            {paginated.map((news) => (
              <article key={news.slug} className="py-6">
                <div className="flex items-start gap-4">
                  <time className="shrink-0 text-sm text-gray-500">
                    {news.date}
                  </time>
                  <Badge>{news.category}</Badge>
                </div>
                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {news.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{news.excerpt}</p>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`h-10 w-10 rounded-2xl text-sm font-semibold transition-colors ${
                    page === p
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {p}
                </button>
              ))}
              {page < totalPages && (
                <button
                  onClick={() => setPage(page + 1)}
                  className="rounded-2xl bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                >
                  次へ →
                </button>
              )}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
