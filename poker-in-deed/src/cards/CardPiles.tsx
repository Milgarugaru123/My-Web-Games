import Card from "@/src/cards/Card";
import CardBack from "@/src/cards/CardBack";
import { TPos, T8Direction, rotationToNum } from "@/src/pos";
import { TCard } from "@/src/cards/cardType";

type TCardPiles = {
  stack: number;
  size: number;
  pos: TPos;
  rotation: T8Direction;
  maxAmount: number;
  amount: number;
  card?: TCard;
};

const CardPiles = ({
  stack,
  size,
  pos,
  rotation,
  maxAmount,
  amount,
  card,
}: TCardPiles) => {
  return (
    <div>
      {Array(stack)
        .fill(0)
        .map((layer, i) => {
          if (amount <= (maxAmount * i) / stack)
            return <div key={`cardPile_${stack}_${i}`}></div>;
          else
            return (
              <div
                key={`cardPile_${stack}_${i}`}
                className={`absolute`}
                style={{
                  width: `calc(var(--spacing) * ${size})`,
                  left: `calc(var(--spacing) * ${pos.left})`,
                  top: `calc(var(--spacing) * ${pos.top ? pos.top - i * 0.25 + stack / 8 : stack / 8})`,
                  rotate: `${rotationToNum(-15, rotation)}deg`,
                }}
              >
                {card ? (
                  <Card shape={card.shape} val={card.val} />
                ) : (
                  <CardBack />
                )}
              </div>
            );
        })}
    </div>
  );
};

export default CardPiles;
