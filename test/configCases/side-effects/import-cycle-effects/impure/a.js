// `b.js` loops back here and is done before `effect.js` is reached
import { b } from "./b";
import "./effect";

export const a = () => b;
