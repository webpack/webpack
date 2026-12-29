import * as ns from "SHAPE";

export const observe = () => {
	const keys = Object.keys(ns);
	return {
		missing: "missing" in ns || keys.includes("missing"),
		own: "own" in ns && keys.includes("own"),
		parse: "parse" in ns && keys.includes("parse")
	};
};
