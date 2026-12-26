import { seen as effects } from "./effects.js";

effects.push("c");

const seen = [];

export const c = () => {
	BLOCK;
	return seen.length;
};
