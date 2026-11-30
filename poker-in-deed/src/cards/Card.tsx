import "./cards.css";
import CardInner from "./CardInner";
import { TCard } from "./cardType";
import { div } from "motion/react-client";

const makeSideShape = ({ shape, val }: TCard) => {
  return (
    <>
      <div
        className={`w-[22%] aspect-square p-[6%] absolute left-[-1%] top-[-2%] flex flex-col items-center`}
      >
        <div
          className={`text-[14cqw] font-bold tracking-tight ${shape == `diamond` || shape == `heart` ? `text-red-500` : `text-black`}`}
        >
          {val}
        </div>
        <div className={`shape_${shape}`}></div>
      </div>
      <div
        className={`w-[22%] aspect-square p-[6%] absolute right-[-1%] bottom-[-2%] flex flex-col items-center shape_flip`}
      >
        <div
          className={`text-[14cqw] font-bold tracking-tight ${shape == `diamond` || shape == `heart` ? `text-red-500` : `text-black`}`}
        >
          {val}
        </div>
        <div className={`shape_${shape}`}></div>
      </div>
    </>
  );
};

const Card = ({ shape, val }: TCard) => {
  return (
    <div className={`@container`}>
      <div
        key={`${shape}-${val}`}
        className={`w-full h-full card_frame mx-auto val_${val} relative`}
      >
        <CardInner shape={shape} val={val} />
        {makeSideShape({ shape, val })}
      </div>
    </div>
  );
};

export default Card;
