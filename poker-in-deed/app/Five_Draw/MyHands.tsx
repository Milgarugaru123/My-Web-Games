import Card from "@/src/cards/Card";
import { TCard } from "@/src/cards/cardType";

type TMyHands = {
  cards: TCard[];
};

const MyHands = ({ cards }: TMyHands) => {
  //   console.log(cards);

  return (
    <>
      {cards.map((card, i) => {
        return (
          <div key={i} className={`w-[25cqb] mx-auto relative`}>
            <div
              className={`w-full absolute top-0 cursor-pointer hover:-translate-y-5`}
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
