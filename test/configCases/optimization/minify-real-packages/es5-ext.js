const copy = require("es5-ext/object/copy");
const uniq = require("es5-ext/array/#/uniq");
const camelToHyphen = require("es5-ext/string/#/camel-to-hyphen");

it("es5-ext copies settings and keeps own prototype-like keys", () => {
	const original = Object.create({ inherited: 1 });
	original.name = "app";
	original.toString = "label";
	const result = copy(original);
	expect(result).toEqual({ name: "app", toString: "label" });
	expect(Object.prototype.hasOwnProperty.call(result, "inherited")).toBe(false);
});

it("es5-ext deduplicates values and converts style names", () => {
	const item = {};
	expect(uniq.call([item, 1, item, 1, 2])).toEqual([item, 1, 2]);
	expect(camelToHyphen.call("borderTopWidth")).toBe("border-top-width");
});
