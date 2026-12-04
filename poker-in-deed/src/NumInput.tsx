import "./inputs.css";

type TNumInput = {
  desc: string;
  len?: number;
  min: number;
  max: number;
  step?: number;
  func: Function;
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
        className={`num_input w-fit text-center border-2 border-[#8f6345] bg-[#351500] rounded-xl px-3 py-2 focus:bg-[#aa9081]`}
        style={{ minWidth: `${len === 0 ? `fit-object` : `${len}px`}` }}
        onInput={(e) => {
          if (e.nativeEvent.data !== null && /^\D$/.test(e.nativeEvent.data))
            e.currentTarget.value = e.currentTarget.value;
          else if (e.currentTarget.value == ``) return;
          else if (+e.currentTarget.value < min)
            e.currentTarget.value = `` + min;
          else if (+e.currentTarget.value > max)
            e.currentTarget.value = `` + max;
          else e.currentTarget.value = String(+e.currentTarget.value);
        }}
        onChange={(e) => {
          func(e.currentTarget.value);
        }}
      />
    </>
  );
};

export default NumInput;
