"use strict";

module.exports = {
	findBundle(i) {
		return [i === 0 ? "bundle.mjs" : "app.mjs"];
	}
};
