"use Client";

import Card from "@/src/cards/Card";
import { TCard } from "@/src/cards/cardType";
import { useState } from "react";

type TMyHands = {
  cards: TCard[];
};

const MyHands = ({ cards }: TMyHands) => {
  //   console.log(cards);
  const [cardSelect, setCardSelect] = useState<boolean[]>(
    cards.map((x) => {
      return false;
    }),
  );
  console.log(cardSelect);

  return (
    <>
      {cards.map((card, i) => {
        return (
          <div key={i} className={`w-[25cqb] mx-auto relative`}>
            <div
              className={`w-full absolute top-0 cursor-pointer hover:translate-y-[-3cqb]`}
              style={{
                left: `${i * 10 - (cards.length - 1) * 5}cqb`,
              }}
            >
              <Card shape={card.shape} val={card.val} />
            </div>
          </div>
        );
      })}
    </>
  );
};

export default MyHands;
