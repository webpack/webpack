import { log } from "./log.js";
import { viaSelf, viaB } from "./a.js";

export { log };
export const fromSelf = viaSelf();
export const fromB = viaB();
