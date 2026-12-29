import * as ns from "SHAPE";

export const observe = () => ({
	missing: "missing" in ns || ns.missing !== undefined,
	own: Boolean(ns.own),
	parse: "parse" in ns && ns.parse !== undefined
});
