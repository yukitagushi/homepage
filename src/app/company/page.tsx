import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { companyInfo, philosophy, affiliates } from "@/content/company";

export const metadata: Metadata = { title: "会社概要" };

export default function CompanyPage() {
  const info = [
    { label: "社名", value: companyInfo.name },
    { label: "ブランド名", value: companyInfo.brand },
    { label: "代表取締役社長", value: companyInfo.president },
    { label: "設立", value: companyInfo.established },
    { label: "社員数", value: companyInfo.employees },
    { label: "所在地", value: companyInfo.address },
    { label: "事業内容", value: companyInfo.business },
  ];

  return (
    <>
      <PageHero english="Company" title="会社概要" />

      {/* Company info table */}
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900">会社概要</h2>
          <dl className="mt-8 divide-y divide-gray-200">
            {info.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3"
              >
                <dt className="font-semibold text-gray-900">{item.label}</dt>
                <dd className="text-gray-600 sm:col-span-2">{item.value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
              <dt className="font-semibold text-gray-900">主要取引先</dt>
              <dd className="text-gray-600 sm:col-span-2">
                <ul className="space-y-1">
                  {companyInfo.clients.map((client) => (
                    <li key={client}>{client}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Philosophy */}
      <section className="bg-gray-50 py-16">
        <Container>
          <SectionHeading english="Philosophy" japanese="経営理念" />
          <p className="mx-auto mt-6 text-center text-xl font-bold text-gray-900">
            {philosophy.catch}
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-center leading-relaxed text-gray-600">
            {philosophy.body}
          </p>
        </Container>
      </section>

      {/* Affiliates */}
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900">関連会社</h2>
          <ul className="mt-6 space-y-2">
            {affiliates.map((name) => (
              <li key={name} className="text-gray-600">
                {name}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection
        heading="お問い合わせ"
        text="ご質問やご相談がございましたら、お気軽にお問い合わせください。"
      />
    </>
  );
}
