export type CardShapes = `diamond` | `heart` | `clover` | `spade`;
export type CardVals =
  | `A`
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | `J`
  | `Q`
  | `K`;
export type TCard = { shape: CardShapes; val: CardVals };

export const cardShapes: Readonly<CardShapes>[] = [
  "diamond",
  "heart",
  "clover",
  "spade",
];
export const cardVals: Readonly<CardVals>[] = [
  `A`,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  `J`,
  `Q`,
  `K`,
];

export const cards: TCard[] = Array(cardShapes.length * cardVals.length)
  .fill(0)
  .map((x, i) => {
    return {
      shape: cardShapes[Math.floor(i / cardVals.length)],
      val: cardVals[i % cardVals.length],
    };
  });

export const cardShuffle = (cards: TCard[]) =>
  cards.sort(() => Math.random() - 0.5);
