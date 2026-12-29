import * as ns from "SHAPE";

export const observe = () => ({
	missing: "missing" in ns,
	own: "own" in ns,
	parse: "parse" in ns
});
