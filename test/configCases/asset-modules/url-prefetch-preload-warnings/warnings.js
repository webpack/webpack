"use strict";

module.exports = [
	[/`webpackPrefetch` expected a boolean, but received: 3\./],
	[/`webpackPreload` expected a boolean, but received: yes\./],
	[
		/`webpackFetchPriority` expected "low", "high", "auto" or false, but received: urgent\./
	],
	[/`webpackAs` expected a string, but received: 123\./],
	[/`webpackType` expected a string, but received: 123\./],
	[/`webpackMedia` expected a string, but received: 456\./]
];
