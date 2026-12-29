import * as ns from "SHAPE";

const has = (object, key) =>
	Reflect.has(object, key) &&
	Object.prototype.hasOwnProperty.call(object, key);

export const observe = () => ({
	missing: has(ns, "missing") || "missing" in ns,
	own: has(ns, "own"),
	parse: has(ns, "parse")
});
