"use client";

import Btn from "@/src/Btn";
import CardDecks from "@/src/cards/CardDecks";
import { useState } from "react";

const Home = () => {
  const [cardListToggle, setCardListToggle] = useState<boolean>(false);
  const toggleBtn = () => {
    setCardListToggle((prev) => {
      return (prev = !prev);
    });
  };

  return (
    <>
      <div className={`w-full h-full flex flex-col justify-center`}>
        {cardListToggle ? (
          <>
            <div className={`mx-auto my-10`}>
              <Btn func={toggleBtn} desc={`카드 목록 숨기기`} />
            </div>
            <CardDecks />
            <div className={`mx-auto my-10`}>
              <Btn func={toggleBtn} desc={`카드 목록 숨기기`} />
            </div>
          </>
        ) : (
          <div className={`w-2/3 mt-20 m-auto flex flex-col`}>
            <div
              className={`flex flex-wrap justify-center items-end gap-x-15 gap-y-10 pointer-events-none`}
            >
              <div className={`flex flex-col items-center gap-y-5`}>
                <div className={`text-4xl font-bold text-nowrap`}>
                  Welcome to..
                </div>
                <div className={`text-5xl font-bold text-nowrap`}>
                  the World of...
                </div>
              </div>
              <div
                className={`text-[7rem]/none text-[#fad42c] text-shadow-[0_0_10px_#ffe883]  text-nowrap`}
              >
                “Poker in Deed!”
              </div>
            </div>
            {cardListToggle ? (
              <></>
            ) : (
              <div className={`mx-auto mt-25`}>
                <Btn
                  size={{ fontSize: "xl", x: 8, y: 3 }}
                  isBold={true}
                  func={toggleBtn}
                  desc={`카드 목록 보기`}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
