"use client";

import Btn from "@/src/Btn";
import CardPiles from "@/src/cards/CardPiles";
import { cards, cardShuffle, TCard } from "@/src/cards/cardType";
import { useState } from "react";
import MyHands from "./MyHands";
import { TGamePhase, gameStart } from "./gameSystem";
import NumInput from "@/src/NumInput";
// import { motion } from "motion/react";

const pokerCards: { deck: TCard[] } = {
  deck: cardShuffle(cards.map((x) => x)),
};

const fiveCardDraw = () => {
  const cardsAmount = pokerCards.deck.length;
  const [cardPileAmount, setCardPileAmount] = useState<number>(cardsAmount);
  const [usedCardPileAmount, setUsedCardPileAmount] = useState<number>(0);
  const [gamePhase, setGamePhase] = useState<TGamePhase>(`not playing`);
  console.log(gamePhase);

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
        prev[player].push(pokerCards.deck[index]);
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
    } else
      setGamePhase((prev) => {
        return (prev = `first bet`);
      });
  };

  const [chips, setChips] = useState<number>(0); //추후에 전역 데이터로 변경 필요
  console.log(chips);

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
                  setGamePhase((prev) => {
                    return (prev = `first draw`);
                  });
                  drawCardInit(0);
                }}
                desc={`Five Cards in Draw! ( ${playerNum}명 )`}
              />
            </div>
          ) : (
            <></>
          )}
          {gamePhase == `first bet` || 1 ? (
            <div
              className={`w-full flex flex-col justify-end items-center absolute bottom-[25cqb] gap-y-5`}
            >
              <label
                className={`flex text-xl font-bold justify-center items-center gap-x-3`}
              >
                <NumInput
                  desc={`베팅할 칩 수`}
                  len={140}
                  min={0}
                  max={100}
                  step={1}
                  func={(val: number) => {
                    setChips((prev) => {
                      return (prev = val);
                    });
                  }}
                />
                개
              </label>
              <Btn
                size={{ fontSize: "xl" }}
                func={() => {
                  setGamePhase((prev) => {
                    return (prev = `second draw`);
                  });
                }}
                desc={`Chips in Betting! ( ${0} 개 보유 중 )`}
              />

              <Btn
                size={{ fontSize: "lg", x: 6, y: 2 }}
                func={() => {
                  setGamePhase((prev) => {
                    return (prev = `not playing`);
                  });
                  setPlayerHands((prev) => {
                    prev[0] = [];
                    return prev;
                  });
                  pokerCards.deck = cardShuffle(pokerCards.deck);
                  setCardPileAmount((prev) => {
                    return (prev = pokerCards.deck.length);
                  });
                }}
                desc={`Fold in Betting...`}
              />
            </div>
          ) : (
            <></>
          )}

          <div className={`w-full absolute bottom-[20cqb]`}>
            <MyHands cards={playerHands[0]} phase={gamePhase} />
          </div>
        </>
      )}
    </main>
  );
};

export default fiveCardDraw;
