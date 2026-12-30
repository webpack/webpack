"use strict";

exports.run = async () => {
	const shapes = await import("./shapes.mjs");
	return [
		shapes.default("a-b-c"),
		shapes.area(2, 3),
		shapes.area("2", 3),
		shapes.doubled("ab"),
		Object.keys(shapes)
	];
};
