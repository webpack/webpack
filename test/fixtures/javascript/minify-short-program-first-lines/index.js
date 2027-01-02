#!/usr/bin/env node
// The `#!` line and the preamble print once, however often a short program is
// printed to settle it.
for (let name = globalThis; name !== null; name = Object.getPrototypeOf(name)) {
	if (name === undefined) break;
	console.log(name === globalThis);
}
