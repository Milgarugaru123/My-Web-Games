import Card from "@/src/cards/Card";
import CardBack from "@/src/cards/CardBack";
import { TPos, TRotation, rotationToNum } from "@/src/pos";
import { TCard } from "@/src/cards/cardType";

type TCardPiles = {
  stack: number;
  size: number;
  pos?: TPos;
  rotation?: TRotation;
  maxAmount: number;
  amount: number;
  card?: TCard;
};

const CardPiles = ({
  stack,
  size,
  pos = {},
  rotation = {},
  maxAmount,
  amount,
  card,
}: TCardPiles) => {
  if (rotation.curRot === undefined) rotation.curRot = -15;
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
                  left: `calc(var(--spacing) * ${pos.left ? pos.left : 0})`,
                  top: `calc(var(--spacing) * ${pos.top ? pos.top + stack / 8 - i * 0.25 : stack / 8 - i * 0.25})`,
                  rotate: `${rotationToNum({ rot: rotation.rot, curRot: rotation.curRot })}deg`,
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
