import { a } from "./barrel";
import { unused } from "./unused";
import { wrap } from "./wrap";

export const label = `label ${a}`;
export const wrapped = wrap(unused);
export const readUnused = () => unused;
