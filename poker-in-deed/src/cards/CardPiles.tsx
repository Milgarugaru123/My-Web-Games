import Card from "@/src/cards/Card";
import CardBack from "@/src/cards/CardBack";
import { TCard } from "@/src/cards/cardType";

type TCardPiles = {
  //   size: number;

  maxAmount: number;
  amount: number;
  card: TCard | null;
};

const CardPiles = ({ maxAmount, amount, card = null }: TCardPiles) => {
  return (
    <>
      {amount <= 0 ? (
        <></>
      ) : (
        <div className={`w-50 absolute left-25 top-30 rotate-270`}>
          {card !== null ? (
            <Card shape={card.shape} val={card.val} />
          ) : (
            <CardBack />
          )}
        </div>
      )}
      {amount <= maxAmount / 4 ? (
        <></>
      ) : (
        <div className={`w-50 absolute left-25 top-29 rotate-270`}>
          <CardBack />
        </div>
      )}
      {amount <= maxAmount / 2 ? (
        <></>
      ) : (
        <div className={`w-50 absolute left-25 top-28 rotate-270`}>
          <CardBack />
        </div>
      )}
      {amount <= (maxAmount * 3) / 4 ? (
        <></>
      ) : (
        <div className={`w-50 absolute left-25 top-27 rotate-270`}>
          <CardBack />
        </div>
      )}
    </>
  );
};

export default CardPiles;
