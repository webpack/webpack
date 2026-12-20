import { log } from "./log.js";
import * as self from "./a.js";
import { t } from "./tla.js";
import { readA } from "./b.js";

log.push("a");
export const a = "a" + t;
export const viaSelf = () => self.a;
export const viaB = () => readA();
