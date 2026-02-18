"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "./Container";

const navItems = [
  { label: "会社概要", href: "/company" },
  { label: "事業内容", href: "/contents" },
  { label: "架装実績", href: "/product" },
  { label: "追加架装・修理", href: "/customization" },
  { label: "サービスネットワーク", href: "/service" },
  { label: "採用情報", href: "/recruit" },
  { label: "お知らせ一覧", href: "/news" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold text-gray-900">
          Rig-Tec-Works
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-gray-700 transition-colors hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700"
          >
            お問い合わせ
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="flex items-center lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="メニューを開く"
        >
          <svg
            className="h-6 w-6 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </Container>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-gray-200 bg-white lg:hidden">
          <Container className="flex flex-col gap-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-gray-700 transition-colors hover:text-blue-600"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-center text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700"
              onClick={() => setMobileOpen(false)}
            >
              お問い合わせ
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
