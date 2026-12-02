type TBtn = {
  func: Function;
  desc: string;
  isBold?: boolean;
  size?: {
    fontSize?:
      | `xs`
      | `sm`
      | `base`
      | `lg`
      | `xl`
      | `2xl`
      | `3xl`
      | `4xl`
      | `5xl`
      | `6xl`
      | `7xl`
      | `8xl`
      | `9xl`;
    x?: number;
    y?: number;
  };
};

const Btn = ({ func, desc, isBold = false, size = {} }: TBtn) => {
  if (size.fontSize === undefined) size.fontSize = `base`;
  if (size.x === undefined) size.x = 5;
  if (size.y === undefined) size.y = 2;
  return (
    <>
      <button
        className={`text-black text text-${size.fontSize} ${isBold ? `font-bold` : `font-normal`} w-fit border-3 border-[#855f49] rounded-xl bg-[#dfc9bd] px-5 py-2 mx-auto cursor-pointer`}
        style={{
          paddingInline: `calc(var(--spacing) * ${size.x})`,
          paddingBlock: `calc(var(--spacing) * ${size.y})`,
        }}
        onClick={() => {
          func();
        }}
      >
        {desc}
      </button>
    </>
  );
};

export default Btn;
