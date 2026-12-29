import * as ns from "SHAPE";

const has = (key) => key in ns && ns[key] !== undefined;

export const observe = () => ({
	missing: has("missing") || "missing" in ns,
	own: has("own"),
	parse: has("parse")
});
