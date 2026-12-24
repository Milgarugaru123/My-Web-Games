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
  const cardsAmount: number = pokerCards.deck.length;
  const [cardPileAmount, setCardPileAmount] = useState<number>(cardsAmount);
  const [usedCardPileAmount, setUsedCardPileAmount] = useState<number>(0);
  const [gamePhase, setGamePhase] = useState<TGamePhase>(`not playing`);
  console.log(gamePhase);

  const playerNum = 4; // index 0번이 본인, 이론상 최대 10명
  const maxHandsAmount = 5;
  const [playerHands, setPlayerHands] = useState<(TCard | null)[][]>(
    Array(playerNum)
      .fill(0)
      .map((player) => (player = [])),
  );
  const [cardSelects, setCardSelects] = useState<boolean[][]>(
    Array(playerNum)
      .fill(0)
      .map((player) => (player = [])),
  );
  // console.log(cardSelects);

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
    if (maxHandsAmount * playerNum > cardsAmount) return;
    if (drawCnt < maxHandsAmount) {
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
      }, 800);
    } else
      setTimeout(() => {
        setGamePhase((prev) => {
          return (prev = `first bet`);
        });
      }, 500);
  };
  const exchangeCard = (index: number = 0, cardCnt: number = 0) => {
    const isAllChanged = cardSelects
      .map((hands) => hands.filter((sel) => sel).length)
      .reduce((a, c) => a + c, 0);
    if (isAllChanged && index < maxHandsAmount)
      setTimeout(() => {
        console.log(cardSelects);
        setPlayerHands((prev) =>
          prev.map((hands, i) => {
            if (i === index) return hands;
            else hands;
          }),
        );
        setCardPileAmount((prev) => prev);
        setCardSelects((prev) =>
          prev.map((selects) =>
            selects.map((sel, i) => {
              if (i === index) return false;
              else return sel;
            }),
          ),
        );
        exchangeCard(index + 1);
      }, 800);
    else
      setTimeout(() => {
        setGamePhase((prev) => {
          return (prev = `second bet`);
        });
      }, 500);
  };

  const [chips, setChips] = useState<number>(1000); //추후에 전역 데이터로 변경 필요
  const [bets, setBets] = useState<number | undefined>(undefined);
  // console.log(chips, bets);

  // console.log(playerHands, cardPileAmount);

  return (
    <main className={`w-full flex-1 flex flex-col overflow-hidden relative`}>
      {gamePhase == `not playing` ? (
        // 게임 시작 전
        <>
          <div
            className={`w-3/4 absolute top-[10cqb] self-center flex flex-wrap justify-center items-end gap-x-15 gap-y-10`}
          >
            <div className={`text-5xl font-bold text-nowrap`}>Poker in...</div>
            <div
              className={`text-[7rem]/none text-[#fad42c] text-shadow-[0_0_10px_#ffe883] text-nowrap`}
            >
              “Five Cards Draw”
            </div>
          </div>
          <div className={`m-auto z-10`}>
            <Btn
              size={{ fontSize: `4xl`, x: 8, y: 3 }}
              isBold={true}
              func={() => {
                setGamePhase((prev) => {
                  return (prev = `first draw`);
                });
                gameStart();
              }}
              desc={`게임 시작`}
            />
          </div>
        </>
      ) : (
        // 게임 시작 후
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
          {
            // 카드 드로우 전
            gamePhase == "first draw" ? (
              <div className={`mt-10 mx-auto`}>
                <Btn
                  func={() => {
                    setGamePhase((prev) => {
                      return (prev = `intermission`);
                    });
                    drawCardInit(0);
                  }}
                  desc={`Five Cards in Draw! ( ${playerNum}명 )`}
                />
              </div>
            ) : (
              <></>
            )
          }
          {
            // 첫 번째 베팅
            gamePhase == `first bet` ? (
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
                    max={chips}
                    step={1}
                    func={(val: string) => {
                      setBets((prev) => {
                        return (prev = val == `` ? undefined : +val);
                      });
                    }}
                  />
                  개
                </label>
                <Btn
                  size={{ fontSize: "xl" }}
                  func={() => {
                    if (bets === undefined) {
                      window.alert(`숫자 입력 필수`);
                      return;
                    }
                    setGamePhase((prev) => {
                      return (prev = `intermission`);
                    });
                    setChips((prev) => {
                      return (prev -= bets);
                    });
                    setTimeout(() => {
                      setGamePhase((prev) => {
                        return (prev = `second draw`);
                      });
                    }, 500);
                  }}
                  desc={`Chips in Betting! ( ${chips} 개 보유 중 )`}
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
            )
          }
          {
            // 카드 교환 선택
            gamePhase == "second draw" || 1 ? (
              <div
                className={`w-full flex flex-col justify-end items-center absolute bottom-[40cqb]`}
              >
                <Btn
                  size={{ fontSize: "3xl", x: 7, y: 3 }}
                  func={() => {
                    setGamePhase((prev) => {
                      return (prev = "exchange hands");
                    });
                    setPlayerHands((prev) =>
                      prev.map((hands, player) =>
                        hands.map((card, i) =>
                          cardSelects[player][i] ? null : card,
                        ),
                      ),
                    );
                    setUsedCardPileAmount(
                      (prev) =>
                        (prev = cardSelects
                          .map((hands) => hands.filter((sel) => sel).length)
                          .reduce((a, c) => a + c, 0)),
                    );
                    exchangeCard();
                  }}
                  desc={`Hands in Exchange!`}
                />
              </div>
            ) : (
              <></>
            )
          }

          <div className={`w-full absolute bottom-[20cqb]`}>
            <MyHands
              cards={playerHands[0]}
              phase={gamePhase}
              func={(selects: boolean[]) => {
                setCardSelects((prev) => {
                  return Array(playerNum)
                    .fill(0)
                    .map((select, i) => {
                      return i === 0 ? selects : cardSelects[i];
                    });
                });
              }}
            />
          </div>
        </>
      )}
    </main>
  );
};

export default fiveCardDraw;
