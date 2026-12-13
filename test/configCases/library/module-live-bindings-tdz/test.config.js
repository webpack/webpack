"use strict";

module.exports = {
	// The case reads the class names the generated code keeps.
	unminified: true,
	findBundle(index) {
		return `main-${index}.mjs`;
	}
};
