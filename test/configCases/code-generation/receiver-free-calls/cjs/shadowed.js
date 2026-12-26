"use strict";

const cjsShadowed = () => "first";

{
	// The export is this block's binding, not the top-level arrow.
	const cjsShadowed = function () {
		return this === undefined ? "bare" : "receiver";
	};
	exports.cjsShadowed = cjsShadowed;
}
