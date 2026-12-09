"use strict";

// Like a request in an http(s) module, the whole request names one file, in
// each of the three configurations.
const errors = [
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!\.\.\/\.\.\/\.\.\/changer\.js/],
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!value'/],
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!value'/],
	// A context request from a remote module keeps its inline loaders as a path.
	[
		/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!\.\.\/\.\.\/\.\.\/ctx-local'/
	],
	// The same from a module fetched over http, whose context carries a scheme.
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!\.\/ctx-remote'/]
];

module.exports = [...errors, ...errors, ...errors];
