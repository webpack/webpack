import * as ns from "SHAPE";

export const observe = () => {
	const keys = Object.keys(ns);
	return {
		missing: keys.includes("missing") || ns.missing !== undefined,
		own: keys.includes("own"),
		parse: keys.includes("parse")
	};
};
