export type Location = {
  number: string;
  name: string;
  address: string;
  services: string;
  mapUrl: string;
  routeUrl: string;
};

export const locations: Location[] = [
  {
    number: "01",
    name: "本社工場（滝沢市）",
    address: "〒020-0601 岩手県滝沢市後268番753",
    services: "架装工場 / 修理工場 / クレーン点検 / 車検整備",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=岩手県滝沢市後268番753",
    routeUrl:
      "https://www.google.com/maps/dir/?api=1&destination=岩手県滝沢市後268番753",
  },
  {
    number: "02",
    name: "盛岡営業所",
    address: "〒020-0011 岩手県盛岡市三ツ割４丁目２−３９",
    services: "営業窓口 / ご相談受付 / 見積もり対応",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=岩手県盛岡市三ツ割4丁目2-39",
    routeUrl:
      "https://www.google.com/maps/dir/?api=1&destination=岩手県盛岡市三ツ割4丁目2-39",
  },
  {
    number: "03",
    name: "岩泉工場",
    address: "〒028-5642 岩手県下閉伊郡岩泉町穴沢大宮内４３−５",
    services: "架装工場 / 修理工場 / クレーン点検",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=岩手県下閉伊郡岩泉町穴沢大宮内43-5",
    routeUrl:
      "https://www.google.com/maps/dir/?api=1&destination=岩手県下閉伊郡岩泉町穴沢大宮内43-5",
  },
];
