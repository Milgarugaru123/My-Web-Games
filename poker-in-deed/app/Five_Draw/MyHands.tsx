"use Client";

import Card from "@/src/cards/Card";
import { TCard } from "@/src/cards/cardType";
import { TGamePhase } from "./gameSystem";
import { useEffect, useState } from "react";

type TMyHands = {
  cards: TCard[];
  phase: TGamePhase;
  func: Function;
};

const MyHands = ({ cards, phase, func }: TMyHands) => {
  const [cardSelect, setCardSelect] = useState<boolean[]>([]);
  useEffect(() => {
    setCardSelect((prev) => {
      return Array(cards.length).fill(false);
    });
  }, [cards.length]);

  useEffect(() => {
    func(cardSelect);
  }, [cardSelect.reduce((a, c) => a + c, ``)]);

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
                if (phase == "second draw") {
                  e.currentTarget.classList.toggle(`translate-y-[-10cqb]`);
                  e.currentTarget.classList.toggle(`hover:translate-y-[-3cqb]`);
                  setCardSelect((prev) => {
                    return Array(cards.length)
                      .fill(0)
                      .map((select, index) => {
                        return i === index
                          ? !cardSelect[index]
                          : cardSelect[index];
                      });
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
