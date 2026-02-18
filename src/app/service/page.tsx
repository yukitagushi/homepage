import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import { locations } from "@/content/service-network";

export const metadata: Metadata = { title: "サービスネットワーク" };

export default function ServicePage() {
  return (
    <>
      <PageHero
        english="Service Network"
        title="サービスネットワーク"
        sub="岩手県内3拠点で、お客様をサポート"
      />

      <section className="py-16">
        <Container>
          <div className="space-y-12">
            {locations.map((loc) => (
              <div
                key={loc.number}
                className="rounded-2xl border border-gray-200 bg-white p-8"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-sm font-bold text-blue-600">
                      Location {loc.number}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-gray-900">
                      {loc.name}
                    </h3>
                  </div>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Googleマップで開く
                  </a>
                </div>
                <p className="mt-4 text-gray-600">{loc.address}</p>
                <p className="mt-2 text-sm text-gray-600">{loc.services}</p>
                <a
                  href={loc.routeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                  ルートを調べる →
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="お気軽にお問い合わせください"
        text="最寄りの拠点、またはお問い合わせフォームからご連絡ください。"
      />
    </>
  );
}
