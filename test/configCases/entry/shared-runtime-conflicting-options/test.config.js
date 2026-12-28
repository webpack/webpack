"use strict";

module.exports = {
	// The `other` runtime only exists to disagree about `baseUri`; loading it too would
	// run the chunks of `shared` a second time through the global chunk array.
	findBundle() {
		return ["./shared.js", "./a.js", "./b.js", "./c.js", "./d.js"];
	}
};
