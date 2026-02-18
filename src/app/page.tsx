import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&q=80"
          alt="林業クレーン"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        <Container className="relative z-10 py-20">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Rig-Tec-Works
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              林業クレーンに強い、
              <br />
              総合整備
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200">
              有限会社竹花自工は、トラック架装から車検・修理、クレーン点検まで
              幅広く対応する総合整備工場です。
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact">お問い合わせ</Button>
              <Button href="/product" variant="secondary">
                架装実績を見る
              </Button>
            </div>
          </FadeIn>
        </Container>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
          <p className="text-xs tracking-[0.2em] text-white/80">SCROLL</p>
          <div className="mx-auto mt-2 h-8 w-px animate-pulse bg-white/60" />
        </div>
      </section>

      {/* News */}
      <section className="py-16">
        <Container>
          <FadeIn>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">NEWS</h2>
              <Link
                href="/news"
                className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
              >
                VIEW MORE →
              </Link>
            </div>
            <div className="mt-6 border-t border-gray-200 pt-6">
              <Link
                href="/news"
                className="flex items-start gap-4 rounded-xl p-3 -mx-3 transition-colors hover:bg-gray-50"
              >
                <time className="shrink-0 text-sm text-gray-500">
                  2025.06.30
                </time>
                <p className="text-sm text-gray-900">
                  ホームページをリニューアルしました
                </p>
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* About us */}
      <section className="bg-gray-50 py-24">
        <Container>
          <FadeIn>
            <SectionHeading english="About us" japanese="私たちについて" />
            <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-gray-600">
              有限会社竹花自工
              は、トラック架装から車検・修理、クレーン点検まで幅広く対応する総合整備工場です。
              特に林業クレーンの架装・整備に強みを持ち、お客様のニーズに合わせた柔軟な対応を心がけております。
            </p>
            <div className="mt-10 text-center">
              <Button href="/company" variant="outline">
                会社概要を見る
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Products */}
      <section className="py-24">
        <Container>
          <FadeIn>
            <SectionHeading
              english="Products"
              japanese="架装実績"
              sub="豊富な実績と確かな技術で、お客様のニーズに応えます"
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { num: "01", title: "平ボデー" },
              { num: "02", title: "クレーン架装" },
              { num: "03", title: "原木車ボデー作成" },
              { num: "04", title: "ダンプ架装" },
              { num: "05", title: "重機運搬車" },
              { num: "06", title: "アームロール架装" },
            ].map((item, i) => (
              <FadeIn key={item.num} delay={i * 0.08}>
                <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-sm font-bold text-blue-600">
                    {item.num}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <Link
                    href="/product"
                    className="mt-4 inline-block text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
                  >
                    詳細を見る
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn>
            <div className="mt-10 text-center">
              <Button href="/product" variant="outline">
                架装実績一覧を見る
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Contact */}
      <section className="bg-gray-900 py-24 text-white">
        <Container className="text-center">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold">お問い合わせ</h2>
            <p className="mt-4 text-gray-300">Phone: 準備中</p>
            <p className="text-gray-300">営業時間: 平日8:00〜17:00</p>
            <div className="mt-8">
              <Button href="/contact">お問い合わせフォームへ</Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
