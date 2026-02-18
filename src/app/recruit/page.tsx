import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { positions, benefits, requirements } from "@/content/recruit";

export const metadata: Metadata = { title: "採用情報" };

export default function RecruitPage() {
  return (
    <>
      <PageHero
        english="Recruit"
        title="採用情報"
        sub="一緒に働く仲間を募集しています"
      />

      {/* Positions */}
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900">募集職種</h2>
          <div className="mt-8 space-y-8">
            {positions.map((pos, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200 bg-white p-8"
              >
                <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  {pos.type}
                </span>
                <h3 className="mt-3 text-xl font-bold text-gray-900">
                  {pos.title}
                </h3>
                <p className="mt-2 text-gray-600">{pos.description}</p>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-900">
                    応募資格・歓迎スキル
                  </p>
                  <ul className="mt-2 space-y-1">
                    {pos.qualifications.map((q) => (
                      <li
                        key={q}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 py-16">
        <Container>
          <SectionHeading english="Benefits" japanese="働く環境・待遇" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <h3 className="text-lg font-bold text-gray-900">{b.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{b.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Requirements */}
      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-gray-900">募集要項</h2>
          <dl className="mt-8 divide-y divide-gray-200">
            {[
              { label: "勤務地", value: requirements.location },
              { label: "勤務時間", value: requirements.hours },
              { label: "休日・休暇", value: requirements.holidays },
              { label: "給与", value: requirements.salary },
              { label: "福利厚生", value: requirements.welfare },
            ].map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3"
              >
                <dt className="font-semibold text-gray-900">{item.label}</dt>
                <dd className="whitespace-pre-line text-gray-600 sm:col-span-2">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-16">
        <Container className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            ご応募・お問い合わせはこちら
          </h2>
          <p className="mt-4 text-gray-600">
            まずはお気軽にお問い合わせください。 職場見学も歓迎いたします。
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href="tel:" variant="secondary">
              電話で問い合わせる
            </Button>
            <Button href="/contact">メールで問い合わせる</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
