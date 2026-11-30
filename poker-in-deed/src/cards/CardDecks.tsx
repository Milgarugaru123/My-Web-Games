import Card from "./Card";
import { cardShapes, cardVals, TCard } from "./cardType";

const CardDecks = () => {
  const cardList: TCard[][] = Array(cardShapes.length)
    .fill(0)
    .map((_, shape) => {
      return Array(cardVals.length)
        .fill(0)
        .map((_, value) => {
          return { shape: cardShapes[shape], val: cardVals[value] };
        });
    });

  return (
    <div
      className={`w-full max-w-[90lvw] items-center grid grid-cols-6 gap-3 mx-auto mt-3`}
    >
      {cardList.map((shape) => {
        return shape.map((card) => {
          return (
            <Card
              key={`${card.shape}-${card.val}`}
              shape={card.shape}
              val={card.val}
            />
          );
        });
      })}
    </div>
  );
};

export default CardDecks;
