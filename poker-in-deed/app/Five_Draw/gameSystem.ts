export type TGamePhase =
  | `not playing`
  | `started`
  | `first draw`
  | `first bet`
  | `second draw`
  | `second bet`
  | `open hands`;

export const gameStart = () => {};
