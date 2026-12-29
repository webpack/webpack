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
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!\.\/ctx-remote'/],
	// A context request whose context createRequire moved out of the fetched
	// content keeps its inline loaders, because its issuer is fetched content.
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!\.'/],
	// A cache subdirectory whose name starts with two dots is fetched content.
	[/Can't resolve '(?:\\x00)?!(?:\\x00)?!changer(?:\\x00)?!value'/]
];

module.exports = [...errors, ...errors, ...errors];
