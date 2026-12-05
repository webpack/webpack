"use strict";

// `self.options = options;` moves `options` into the field, so the parameter
// is unusable afterwards.
class Compiler {
	constructor(options) {
		this.options = options;
		void options.mode;
	}
}

module.exports.run = () => {
	void new Compiler({ mode: "production" });
};
