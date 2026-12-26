"use strict";

// The getter defined last supplies the export, a function reading `this`.
module.exports = {
	cjsDuplicate: () => "first",
	get cjsDuplicate() {
		return function () {
			return this === undefined ? "bare" : "receiver";
		};
	}
};
