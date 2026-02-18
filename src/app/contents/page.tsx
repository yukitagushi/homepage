import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import FadeIn from "@/components/FadeIn";
import { services, flowSteps } from "@/content/services";

export const metadata: Metadata = { title: "事業内容" };

export default function ContentsPage() {
  return (
    <>
      <PageHero english="Services" title="事業内容" />

      <section className="py-20">
        <Container>
          <div className="space-y-20">
            {services.map((svc, i) => (
              <FadeIn key={svc.number}>
                <div
                  className={`flex flex-col gap-8 ${
                    i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl md:w-1/2">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center md:w-1/2">
                    <span className="text-sm font-bold text-blue-600">
                      {svc.number}
                    </span>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-gray-600">{svc.subtitle}</p>
                    <ul className="mt-4 space-y-2">
                      {svc.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Flow */}
      <section className="bg-gray-50 py-20">
        <Container>
          <FadeIn>
            <SectionHeading
              english="Flow"
              japanese="発注から完成までの流れ"
            />
          </FadeIn>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {flowSteps.map((step, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="mt-4 text-sm font-semibold text-gray-900">
                    {step}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="お見積りのご依頼"
        text="ご要望をお聞かせいただければ、最適なプランをご提案いたします。"
      />
    </>
  );
}
