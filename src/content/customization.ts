export type CustomizationItem = {
  number: string;
  title: string;
  description: string;
};

export const customizations: CustomizationItem[] = [
  {
    number: "01",
    title: "完成ウイング車の追加架装",
    description: "ウイング車への各種追加架装に対応",
  },
  {
    number: "02",
    title: "床フックスタンション受け取付",
    description: "荷物の固定に必要な床フックを追加",
  },
  {
    number: "03",
    title: "サイドガード取付加工",
    description: "安全基準に適合したサイドガード取付",
  },
  {
    number: "04",
    title: "燃料タンク交換",
    description: "燃料タンクの交換・増設作業",
  },
  {
    number: "05",
    title: "鳥居工具箱製作取付",
    description: "オーダーメイド工具箱の製作・取付",
  },
  {
    number: "06",
    title: "泥除けキルティング製作取付",
    description: "カスタムデザインの泥除け製作",
  },
];

export const repairs: CustomizationItem[] = [
  {
    number: "01",
    title: "ボデー載せ替え",
    description: "経年劣化したボデーの全交換作業",
  },
  {
    number: "02",
    title: "鳥居交換",
    description: "損傷した鳥居の交換修理",
  },
  {
    number: "03",
    title: "サイドパネル交換",
    description: "サイドパネルの交換・補修",
  },
  {
    number: "04",
    title: "リアフェンダー交換",
    description: "リアフェンダーの交換作業",
  },
  {
    number: "05",
    title: "サイドガード交換",
    description: "サイドガードの交換・修理",
  },
  {
    number: "06",
    title: "リアの門枠交換",
    description: "リア門枠の交換修理",
  },
];

export const strengths = [
  {
    title: "確かな技術力",
    description:
      "長年の経験に基づく高い技術力で、確実な作業を提供します",
  },
  {
    title: "迅速な対応",
    description:
      "お客様の業務を止めないよう、スピーディーに対応します",
  },
  {
    title: "柔軟な対応",
    description:
      "お客様のご要望に合わせた柔軟なカスタマイズが可能です",
  },
];
