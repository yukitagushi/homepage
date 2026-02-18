import Container from "./Container";
import Button from "./Button";

type CTASectionProps = {
  heading: string;
  text: string;
  buttonText?: string;
  buttonHref?: string;
  secondButton?: {
    text: string;
    href: string;
    variant?: "primary" | "secondary" | "outline";
    disabled?: boolean;
  };
};

export default function CTASection({
  heading,
  text,
  buttonText = "お問い合わせフォームへ",
  buttonHref = "/contact",
  secondButton,
}: CTASectionProps) {
  return (
    <section className="bg-gray-50 py-16">
      <Container className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">{heading}</h2>
        <p className="mt-4 text-gray-600 whitespace-pre-line">{text}</p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button href={buttonHref}>{buttonText}</Button>
          {secondButton && (
            <Button
              href={secondButton.href}
              variant={secondButton.variant || "secondary"}
            >
              {secondButton.text}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
