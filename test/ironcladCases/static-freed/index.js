"use strict";

// Declared `'static`, yet nothing holds it: the claim was wrong.
module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const config = /** 'static */ /** @mut */ { id: i };
		config.id++;
	}
};
