export type Position = {
  type: string;
  title: string;
  description: string;
  qualifications: string[];
};

export const positions: Position[] = [
  {
    type: "正社員",
    title: "自動車整備士",
    description: "トラック・乗用車の整備業務全般",
    qualifications: [
      "自動車整備士資格（2級以上歓迎）",
      "実務経験者優遇",
      "未経験者も相談可",
    ],
  },
  {
    type: "正社員",
    title: "架装作業員",
    description: "トラック架装・ボデー製作業務",
    qualifications: [
      "溶接経験者歓迎",
      "機械工作経験者優遇",
      "やる気のある方",
    ],
  },
  {
    type: "正社員",
    title: "クレーン整備士",
    description: "小型移動式クレーンの点検・修理",
    qualifications: [
      "クレーン関連資格保有者優遇",
      "機械整備経験者",
      "資格取得支援あり",
    ],
  },
];

export const benefits = [
  {
    title: "充実の福利厚生",
    description:
      "各種社会保険完備、退職金制度、資格取得支援制度",
  },
  {
    title: "働きやすい環境",
    description:
      "年間休日110日、完全週休2日制（土日）、有給休暇取得推奨",
  },
  {
    title: "スキルアップ",
    description:
      "各種研修制度、資格取得支援、OJTによる技術習得",
  },
  {
    title: "安定した経営",
    description:
      "地域密着型で安定した受注、長期的なキャリア形成が可能",
  },
];

export const requirements = {
  location:
    "本社工場（滝沢市）または岩泉工場 ※希望を考慮します",
  hours:
    "8:00〜17:00（休憩60分） ※残業あり（月平均20時間程度）",
  holidays:
    "完全週休2日制（土日）、祝日、夏季休暇、年末年始休暇、有給休暇\n年間休日110日",
  salary:
    "経験・能力を考慮の上、当社規定により優遇\n※詳細は面接時にご相談ください",
  welfare:
    "各種社会保険完備、退職金制度、資格取得支援制度、作業服貸与、工具貸与",
};
