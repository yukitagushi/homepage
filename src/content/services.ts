export type ServiceItem = {
  number: string;
  title: string;
  subtitle: string;
  bullets: string[];
  image: string;
};

export const services: ServiceItem[] = [
  {
    number: "01",
    title: "新車架装",
    subtitle: "原木車架装",
    bullets: [
      "原木運搬に特化した架装を行います",
      "耐久性の高い素材を使用",
      "お客様のニーズに合わせたカスタマイズ対応",
    ],
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
  },
  {
    number: "02",
    title: "追加架装",
    subtitle: "完成車の追加架装",
    bullets: [
      "ステンレスバンパー制作",
      "ロープ穴加工、床フック加工",
      "木製アオリ→アルミアオリ加工改造",
    ],
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
  },
  {
    number: "03",
    title: "トラック修理",
    subtitle: "事故見積り及び修理",
    bullets: ["鈑金塗装", "ボデー載せ替え", "床張り替え", "各種修理対応"],
    image:
      "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=800&q=80",
  },
  {
    number: "04",
    title: "小型移動式クレーン 点検、修理",
    subtitle: "クレーンの点検・修理",
    bullets: [
      "小型移動式クレーンの点検、修理",
      "折り曲げクレーンの点検、修理",
      "定期点検サービス",
    ],
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80",
  },
  {
    number: "05",
    title: "車検",
    subtitle: "乗用車、トラックの車検整備",
    bullets: [
      "乗用車の車検整備",
      "トラックの車検整備",
      "点検整備",
      "代車サービス",
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
  {
    number: "06",
    title: "運送業",
    subtitle: "木材の運搬",
    bullets: [
      "原木の運搬サービス",
      "効率的な配送ルート",
      "安全な運搬体制",
    ],
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  },
];

export const flowSteps = [
  "お問い合わせ（見積依頼）",
  "要望ヒアリング/打ち合わせ",
  "見積製作",
  "仕様確定/価格確定/発注書に捺印",
  "受注確定",
  "製作スタート",
  "完成引き渡し",
  "納車",
];
