"use strict";

// Nothing says this may outlive the run, so surviving it is a leak.
const seen = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		seen.push({ id: i }); // violation
	}
};
