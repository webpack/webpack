"use strict";

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function (source) {
	return source.replace(
		/<span className="badge">\{([^}]+)\}<\/span>/g,
		'({ tag: "span", children: $1 })'
	);
};
