import Link from "next/link";
import Container from "./Container";

const menuItems = [
  { label: "会社概要", href: "/company" },
  { label: "事業内容", href: "/contents" },
  { label: "架装実績", href: "/product" },
  { label: "追加架装・修理", href: "/customization" },
  { label: "部品販売", href: "/contents" },
];

const serviceItems = [
  { label: "サービスネットワーク", href: "/service" },
  { label: "採用情報", href: "/recruit" },
  { label: "お問い合わせ", href: "/contact" },
  { label: "お知らせ一覧", href: "/news" },
  { label: "プライバシーポリシー", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-16 text-gray-300">
      <Container>
        <div className="grid gap-12 md:grid-cols-3">
          {/* Company info */}
          <div>
            <p className="text-xl font-bold text-white">Rig-Tec-Works</p>
            <p className="mt-2 text-sm">有限会社竹花自工</p>
            <p className="mt-4 text-sm leading-relaxed">
              〒020-0601
              <br />
              岩手県滝沢市後268番753
            </p>
            <p className="mt-2 text-sm">TEL: 準備中</p>
            <p className="text-sm">FAX: 準備中</p>
          </div>

          {/* Menu */}
          <div>
            <p className="font-semibold text-white">メニュー</p>
            <ul className="mt-4 space-y-2">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    ▸ {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service */}
          <div>
            <p className="font-semibold text-white">サービス</p>
            <ul className="mt-4 space-y-2">
              {serviceItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    ▸ {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm">
          <p>営業時間: 平日8:00〜17:00</p>
          <p className="mt-2">
            &copy; 2026 有限会社竹花自工. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
