"use client";

import Btn from "@/src/Btn";
import Card from "@/src/cards/Card";
import CardBack from "@/src/cards/CardBack";
import CardPiles from "@/src/cards/CardPiles";
import { cardShapes, cardVals, TCard } from "@/src/cards/cardType";
import { useState } from "react";

const fiveCardDraw = () => {
  const cardsAmount = cardShapes.length * cardVals.length;
  const [cardPileAmount, setCardPileAmount] = useState(cardsAmount);
  const card: TCard = { shape: cardShapes[1], val: cardVals[0] };
  console.log(cardPileAmount);

  return (
    <>
      <CardPiles maxAmount={cardsAmount} amount={cardPileAmount} card={null} />

      <div className={`w-50 absolute left-25 top-100 rotate-270`}>
        <Card shape={card.shape} val={card.val} />
      </div>
      <div className={`mt-10 mx-auto`}>
        <Btn
          func={() => {
            setCardPileAmount((prev) => {
              if (prev > 0) return (prev -= 1);
              else return 0;
            });
          }}
          desc={`카드 한 장 드로우`}
        />
      </div>
    </>
  );
};

export default fiveCardDraw;
