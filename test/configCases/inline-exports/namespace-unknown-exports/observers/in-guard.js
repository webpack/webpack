import * as ns from "SHAPE";

export const observe = () => ({
	missing: "missing" in ns ? ns.missing() : false,
	own: ns.own !== undefined,
	parse: "parse" in ns ? typeof ns.parse === "function" : false
});
