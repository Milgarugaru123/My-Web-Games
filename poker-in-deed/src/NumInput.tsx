import "./inputs.css";

type TNumInput = {
  desc: string;
  len?: number;
  min: number;
  max: number;
  step?: number;
  func?: Function;
};

const NumInput = ({ desc, len = 0, min, max, step = 1, func }: TNumInput) => {
  return (
    <>
      <input
        type="number"
        placeholder={desc}
        min={min}
        max={max}
        step={step}
        className={`num_input text-end block border-2 border-[#8f6345] bg-[#351500] rounded-xl px-3 py-2 focus:bg-[#aa9081]`}
        style={{ width: `${len === 0 ? `fit-object` : `${len}px`}` }}
        onChange={(e) => {
          if (e.target.value == ``) return;
          else if (typeof e.target.value !== typeof Number) e.target.value = ``;
          else if (+e.target.value < min) e.target.value = `` + min;
          else if (+e.target.value > max) e.target.value = `` + max;
          else func ? func(+e.target.value) : false;
        }}
      />
    </>
  );
};

export default NumInput;
