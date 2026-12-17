import { log } from "./log.js";
import { readA } from "./b.js";
import { readX } from "./y.js";

log.push("c");
export const fromC = readA() + readX();
