"use strict";

// Like a request in an http(s) module, the whole request names one file, in
// each of the three configurations.
const error = [
	/Can't resolve '(?:\\x00)?!(?:\\x00)?!\.\.\/\.\.\/\.\.\/changer\.js/
];

module.exports = [error, error, error];
