import * as ns from "SHAPE";

const holder = { ns };

export const observe = () => ({
	missing: "missing" in holder.ns,
	own: "own" in holder.ns,
	parse: "parse" in holder.ns
});
