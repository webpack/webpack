import { add, isBig, label, reset, total } from "./written-kept.mjs";
import * as kept from "./written-kept.mjs";

const read = () => [total, kept.total, kept.sum, isBig, label];

export const run = () =>
	[read(), add(), read(), add(), read(), reset(), read(), add(), read()].map(
		(value) => value
	);
