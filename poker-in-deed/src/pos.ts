export type TPos = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
};

export type T4Direction = `east` | `west` | `south` | `north`;

export type T8Direction =
  | T4Direction
  | `n-east`
  | `n-west`
  | `s-east`
  | `s-west`;

export const rotationToNum = (curRot: number, rot?: T8Direction): number => {
  if (!rot) return curRot;
  switch (rot) {
    case `east`:
      return 90 - curRot;

    case `west`:
      return 270 - curRot;

    case `south`:
      return 180 - curRot;

    case `north`:
      return 0 - curRot;

    case `n-east`:
      return 45 - curRot;

    case `n-west`:
      return 315 - curRot;

    case `s-east`:
      return 135 - curRot;

    case `s-west`:
      return 225 - curRot;
  }
};
