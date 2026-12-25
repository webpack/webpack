"use strict";

/** @type {import("../../../../").LoaderDefinition<{ value: string }>} */
module.exports = function loader(source) {
	return source.replace("__LAYER__", JSON.stringify(this.getOptions().value));
};
