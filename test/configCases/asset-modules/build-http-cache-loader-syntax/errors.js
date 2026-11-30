"use strict";

// Like a request in an http(s) module, the whole request names one file, in
// each of the three configurations.
const errors = [
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!\.\.\/\.\.\/\.\.\/changer\.js/],
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!value'/],
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!value'/]
];

module.exports = [...errors, ...errors, ...errors];
