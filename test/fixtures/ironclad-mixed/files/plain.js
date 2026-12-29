/** @ironclad dynamic */

"use strict";

// Plain JavaScript a strict file calls, with the types that one gives it.

const seen = [];

exports.format = (count, unit) => `${count} ${unit}${count === 1 ? "" : "s"}`;
exports.halved = (value) => value / 2;
exports.isLong = (text) => text.length > 5;
exports.remember = (text) => {
	seen.push(text);
};
exports.recall = () => seen.splice(0).join("|");
exports.lookup = (text) => ({ one: "uno", two: "dos ✓" })[text];
exports.fail = (kind) => {
	if (kind === "value") throw { custom: true };
	if (kind === "null") return null.x;
	if (kind === "own") {
		const error = new RangeError("a range");
		error.extra = "kept";
		throw error;
	}
	if (kind === "reference") throw new ReferenceError("a reference");
	return 1;
};
exports.wrong = (kind) =>
	kind === "text" ? "text" : kind === "half" ? 1.5 : undefined;
exports.garbage = (count) => {
	const kept = [];
	for (let i = 0; i < count; i++) kept.push({ text: `garbage ${i}` });
	return kept.length;
};
