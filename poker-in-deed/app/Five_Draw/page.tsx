"use client";

import Btn from "@/src/Btn";
import CardPiles from "@/src/cards/CardPiles";
import { cardShapes, cardVals, TCard, cards } from "@/src/cards/cardType";
import { useState } from "react";
import MyHands from "./MyHands";

const pokerCards: TCard[] = cards.map((x) => x).sort(() => Math.random() - 0.5);

const fiveCardDraw = () => {
  const cardsAmount = cardShapes.length * cardVals.length;
  const [cardPileAmount, setCardPileAmount] = useState<number>(cardsAmount);
  const [playerHands, setPlayerHands] = useState<TCard[]>([]);

  const drawCard = () => {
    setPlayerHands((prev) => {
      if (prev.length < 5) prev.push(pokerCards[cardsAmount - cardPileAmount]);
      return prev;
    });
  };

  return (
    <>
      <CardPiles
        stack={cardsAmount}
        size={50}
        pos={{ left: 25, top: 30 }}
        rotation={"west"}
        maxAmount={cardsAmount}
        amount={cardPileAmount}
      />
      <CardPiles
        stack={cardsAmount / 2}
        size={50}
        pos={{ left: 25, top: 100 }}
        rotation={"west"}
        maxAmount={cardsAmount}
        amount={cardsAmount - cardPileAmount}
        card={pokerCards[cardsAmount - cardPileAmount - 1]}
      />
      <div className={`mt-10 mx-auto`}>
        <Btn
          func={() => {
            setCardPileAmount((prev) => {
              if (prev > 0) {
                drawCard();
                return (prev -= 1);
              } else return 0;
            });
          }}
          desc={`카드 한 장 드로우 (공개)`}
        />
      </div>
      <div className={`w-full absolute top-[80%]`}>
        <MyHands cards={playerHands} />
      </div>
    </>
  );
};

export default fiveCardDraw;
