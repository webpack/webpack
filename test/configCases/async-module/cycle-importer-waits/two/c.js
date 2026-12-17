import { log } from "../log.js";
import { readA } from "./b.js";

log.push("c");
export const fromC = readA();