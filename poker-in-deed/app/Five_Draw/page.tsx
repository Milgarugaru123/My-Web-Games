"use client";

import Btn from "@/src/Btn";
import CardPiles from "@/src/cards/CardPiles";
import { cardShapes, cardVals, TCard, cards } from "@/src/cards/cardType";
import { useState } from "react";
import MyHands from "./MyHands";
import { gameStart } from "./gameSystem";
// import { motion } from "motion/react";

const pokerCards: TCard[] = cards.map((x) => x).sort(() => Math.random() - 0.5);
// console.log(pokerCards);

type TGamePhase =
  | `not playing`
  | `started`
  | `first draw`
  | `drawing card`
  | `first bet`
  | `second draw`
  | `second bet`
  | `open hands`;

const fiveCardDraw = () => {
  const cardsAmount = cardShapes.length * cardVals.length;
  const [cardPileAmount, setCardPileAmount] = useState<number>(cardsAmount);
  const [usedCardPileAmount, setUsedCardPileAmount] = useState<number>(0);
  const [gamePhase, setGamePhase] = useState<TGamePhase>(`not playing`);

  const playerNum = 4; // index 0번이 본인, 이론상 최대 10명
  const [playerHands, setPlayerHands] = useState<TCard[][]>(
    Array(playerNum)
      .fill(0)
      .map((player) => (player = [])),
  );
  const maxHandsAmount = 5;

  const drawCard = (player: number, index: number): number => {
    if (playerHands[player].length < maxHandsAmount) {
      setPlayerHands((prev) => {
        prev[player].push(pokerCards[index]);
        return prev;
      });
      return 1;
    } else return 0;
  };
  const drawCardInit = (drawCnt: number) => {
    if (drawCnt < maxHandsAmount) {
      if ((drawCnt + 1) * playerNum < cardsAmount) {
        setTimeout(() => {
          setCardPileAmount((prev) => {
            return (prev -= playerNum);
          });
          Array(playerNum)
            .fill(0)
            .map((x, i) => {
              return (x = drawCard(i, drawCnt * playerNum + i));
            });
          drawCardInit(drawCnt + 1);
        }, 500);
      }
    }
  };

  // console.log(playerHands, cardPileAmount);

  return (
    <main className={`w-full flex-1 flex flex-col overflow-hidden relative`}>
      {gamePhase == `not playing` ? (
        <div className={`m-auto`}>
          <Btn
            size={{ fontSize: `4xl`, x: 8, y: 3 }}
            isBold={true}
            func={() => {
              setGamePhase((prev) => {
                return (prev = `started`);
              });
              gameStart();
            }}
            desc={`게임 시작`}
          />
        </div>
      ) : (
        <>
          <CardPiles
            stack={cardsAmount}
            size={50}
            pos={{ left: 25, top: 20 }}
            rotation={{ rot: "west" }}
            maxAmount={cardsAmount}
            amount={cardPileAmount}
          />
          <CardPiles
            stack={cardsAmount}
            size={50}
            pos={{ left: 25, top: 90 }}
            rotation={{ rot: "west", curRot: 0 }}
            maxAmount={cardsAmount}
            amount={usedCardPileAmount}
          />
          {gamePhase == `started` ? (
            <div className={`mt-10 mx-auto`}>
              <Btn
                func={() => {
                  setUsedCardPileAmount((prev) => {
                    return (prev = playerNum);
                  });
                  setGamePhase((prev) => {
                    return (prev = `first draw`);
                  });
                  drawCardInit(0);
                }}
                desc={`Five Cards 드로우! ( ${playerNum}명 )`}
              />
            </div>
          ) : (
            <></>
          )}

          <div className={`w-full absolute bottom-[20cqb]`}>
            <MyHands cards={playerHands[0]} />
          </div>
        </>
      )}
    </main>
  );
};

export default fiveCardDraw;
