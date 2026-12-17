import { readM } from "./n.js";

let value;
try {
	value = readM();
} catch (_err) {
	value = "uninitialized";
}

export const fromY = value;
