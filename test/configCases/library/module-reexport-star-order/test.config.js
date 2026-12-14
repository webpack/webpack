"use strict";

module.exports = {
	findBundle() {
		return "main.mjs";
	},
	modules: {
		external: { externalValue: 42 }
	}
};
