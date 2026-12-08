"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function loader() {
	this.callback(
		Object.assign(Object.create(null), {
			message: "null proto callback",
			stack: "at fake.js:1:1"
		})
	);
};
