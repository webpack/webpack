import twice, { arrow, notArrow, plain, renamed } from "./lib";

export const calls = () => [arrow(1), renamed(1), twice(2), plain(), notArrow()];
