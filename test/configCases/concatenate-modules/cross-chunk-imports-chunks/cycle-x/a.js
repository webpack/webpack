import { b } from "../cycle-y/b.js";

export const a = () => `a${b()}`;
export const c = () => "c";
