import { unused } from "./unused";
import { wrap } from "./wrap";

export const label = "label 1";
export const wrapped = wrap(unused);
export const readUnused = () => unused;
