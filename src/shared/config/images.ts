const U = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const IMG = {
  heroTable: U("1567538096630-e0c55bd6374c", 1200),
  workshopProcess: U("1556909114-f6e7ad7d3136", 900),
  masterAtWork: U("1556909114-f6e7ad7d3136", 900),
  threePromo: U("1532372576444-dda954194ad0", 1200),

  categoryFurniture: U("1549497538-303791108f95", 800),
  categoryKitchen: U("1556910103-1c02745aae4d", 800),
  categoryDecor: U("1513519245088-0e12902e5a38", 800),
  categoryGifts: U("1481349518771-20055b2a7b24", 800),
  categoryCustom: U("1631396328075-9c65a7406f09", 800),

  productTable: U("1604578762246-41134e37f9cc", 900),
  productChair: U("1592078615290-033ee584e267", 900),
  productShelf: U("1532372576444-dda954194ad0", 900),
  productBoard: U("1581443384220-89f4e6dcde7e", 900),
  productLamp: U("1507473885765-e6ed057f782c", 900),
  productJewelry: U("1606293459339-aa5d34a7b0e1", 900),
  productTrivet: U("1604335079891-d2eaf2ad0c0a", 900),
  productCandle: U("1602874801006-e26c4b9d2426", 900),

  processStep1: U("1631396328075-9c65a7406f09", 700),
  processStep2: U("1530018607912-eff2daa1bac4", 700),
  processStep3: U("1531123897727-8f129e1688ce", 700),
  processStep4: U("1503602642458-232111445657", 700),

  masterOne: U("1599661046289-e31897846e41", 700),
  masterTwo: U("1568602471122-7832951cc4c5", 700),
  masterThree: U("1531123897727-8f129e1688ce", 700),
  masterFour: U("1521119989659-a83eee488004", 700),

  mapLviv: U("1759091027392-64b3148292ba", 800),
} as const;

export type ImageKey = keyof typeof IMG;
