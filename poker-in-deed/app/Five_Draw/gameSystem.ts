export type TGamePhase =
  | `not playing`
  | `started`
  | `first draw`
  | `first bet`
  | `second draw`
  | `exchange hands`
  | `second bet`
  | `open hands`
  | `intermission`;

export const gameStart = () => {};
