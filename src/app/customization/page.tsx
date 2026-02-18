import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { customizations, repairs, strengths } from "@/content/customization";

export const metadata: Metadata = { title: "追加架装・修理" };

export default function CustomizationPage() {
  return (
    <>
      <PageHero
        english="Customization & Repair"
        title="追加架装・修理"
        sub="確かな技術力で、お客様のニーズにお応えします"
      />

      {/* Customization */}
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900">追加架装</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {customizations.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <span className="text-sm font-bold text-blue-600">
                  {item.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Repair */}
      <section className="bg-gray-50 py-16">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900">修理</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {repairs.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <span className="text-sm font-bold text-blue-600">
                  {item.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Strengths */}
      <section className="py-16">
        <Container>
          <SectionHeading english="Strength" japanese="私たちの強み" />
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {strengths.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center"
              >
                <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
                <p className="mt-3 text-sm text-gray-600">{s.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="まずはご相談ください"
        text={`どのようなカスタマイズ・修理でも、まずはお気軽にご相談ください。\nお客様に最適なプランをご提案いたします。`}
      />
    </>
  );
}
