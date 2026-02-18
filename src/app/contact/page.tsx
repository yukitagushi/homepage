"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";

const inquiryTypes = [
  "選択してください",
  "架装見積り",
  "修理・点検",
  "車検",
  "採用について",
  "その他",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <>
      <PageHero english="Contact" title="お問い合わせ" />

      {/* Phone */}
      <section className="py-12">
        <Container>
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Phone
            </p>
            <p className="mt-2 text-2xl font-bold text-gray-900">準備中</p>
            <p className="mt-1 text-sm text-gray-600">平日8:00〜17:00</p>
          </div>
        </Container>
      </section>

      {/* Email Form */}
      <section className="pb-16">
        <Container>
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-900">Email Form</h2>
            <p className="mt-2 text-sm text-gray-600">
              下記フォームよりお問い合わせください
              ※2営業日以内にご返信いたします
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-900">
                  お名前 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-sm font-semibold text-gray-900">
                  会社名・団体名
                </label>
                <input
                  type="text"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-900">
                  メールアドレス <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-900">
                  電話番号
                </label>
                <input
                  type="tel"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Inquiry type */}
              <div>
                <label className="block text-sm font-semibold text-gray-900">
                  お問い合わせ種別 <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  defaultValue=""
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="" disabled>
                    選択してください
                  </option>
                  {inquiryTypes.slice(1).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-900">
                  お問い合わせ内容 <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={6}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <p className="text-sm text-gray-600">
                <Link
                  href="/privacy"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  プライバシーポリシー
                </Link>
                をご確認の上、送信してください。
              </p>

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                送信する
              </button>
            </form>

            {submitted && (
              <div className="mt-4 rounded-lg bg-green-50 p-4 text-center text-sm text-green-700">
                送信完了（ダミー）
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
