"use Client";

import Card from "@/src/cards/Card";
import { TCard } from "@/src/cards/cardType";
import { TGamePhase } from "./gameSystem";
import { useState } from "react";

type TMyHands = {
  cards: TCard[];
  phase: TGamePhase;
};

const MyHands = ({ cards, phase }: TMyHands) => {
  const [cardSelect, setCardSelect] = useState<boolean[]>(
    Array(cards.length).fill(false),
  );
  console.log(cardSelect);

  return (
    <>
      {cards.map((card, i) => {
        return (
          <div key={i} className={`w-[25cqb] mx-auto relative`}>
            <div
              className={`w-full absolute top-0 cursor-pointer ${phase == "second draw" ? `hover:translate-y-[-3cqb]` : ``}`}
              style={{
                left: `${i * 10 - (cards.length - 1) * 5}cqb`,
              }}
              onClick={(e) => {
                console.log(e.currentTarget);
                if (phase == "second draw") {
                  e.currentTarget.classList.toggle(`translate-y-[-10cqb]`);
                  e.currentTarget.classList.toggle(`hover:translate-y-[-3cqb]`);
                  setCardSelect((prev) => {
                    prev[i] != prev[i];
                    return prev;
                  });
                }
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
