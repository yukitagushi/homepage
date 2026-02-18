import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import CTASection from "@/components/CTASection";
import { products } from "@/content/products";

export const metadata: Metadata = { title: "架装実績" };

export default function ProductPage() {
  return (
    <>
      <PageHero english="Products" title="架装実績" />

      <section className="py-16">
        <Container>
          <div className="space-y-20">
            {products.map((product) => (
              <div key={product.number}>
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="mt-6">
                  <span className="text-sm font-bold text-blue-600">
                    {product.number}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-gray-900">
                    {product.title}
                  </h3>
                  <p className="mt-3 text-gray-600">{product.description}</p>
                  <div className="mt-4">
                    <p className="font-semibold text-gray-900">主な仕様</p>
                    <ul className="mt-2 space-y-1">
                      {product.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6">
                    <Button href="/contact" variant="outline">
                      この架装について問い合わせる
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        heading="カスタマイズのご相談も承ります"
        text={`お客様のニーズに合わせた架装をご提案いたします。\nまずはお気軽にご相談ください。`}
      />
    </>
  );
}
