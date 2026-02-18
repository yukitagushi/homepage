export type ProductItem = {
  number: string;
  title: string;
  description: string;
  specs: string[];
  image: string;
};

export const products: ProductItem[] = [
  {
    number: "01",
    title: "平ボデー",
    description: "床板二重張り加工：中間柱回転式",
    specs: [
      "床板二重張り加工",
      "中間柱回転式",
      "鳥居キャブ側 ロープフック取付",
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
  {
    number: "02",
    title: "クレーン架装",
    description: "折り曲げクレーン、小型移動式クレーンの取り付け",
    specs: [
      "クレーンアウトリガーステップ加工",
      "工具箱取付（FRP）",
      "床アピトン材",
      "輪止入取付",
    ],
    image:
      "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=800&q=80",
  },
  {
    number: "03",
    title: "原木車ボデー作成",
    description: "アームで原木を掴み積み込み搬送",
    specs: [
      "原木運搬用スタンション取付",
      "リヤオーバーハングクレーン",
      "リヤ側煽り・化粧板取付",
    ],
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
  },
  {
    number: "04",
    title: "ダンプ架装",
    description: "大型トラック、中型トラック、小型トラックの架装",
    specs: [
      "大型ダンプ架装",
      "中型ダンプ架装",
      "小型ダンプ架装",
      "各種カスタマイズ対応",
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
  {
    number: "05",
    title: "重機運搬車",
    description: "重機運搬、アウトリガーで傾斜可能",
    specs: [
      "重機運搬用ブリッジ掛け",
      "キャタ滑り止め",
      "鳥居埋込型収納BOX取付",
    ],
    image:
      "https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=800&q=80",
  },
  {
    number: "06",
    title: "アームロール架装",
    description: "アームロールの架装",
    specs: [
      "大型アームロール架装",
      "中型アームロール架装",
      "各種コンテナ対応",
    ],
    image:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
  },
];
