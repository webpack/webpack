"use strict";

// A strict file gives a dynamic one its instances, its functions and 64-bit integers.

const {
	Note,
	Watcher,
	disposals,
	half,
	next,
	round
} = require("./files/drops");
const { kept } = require("./files/notes");

exports.rounds = () => [round("a"), round("two words ✓"), kept()];
exports.wide = () => [
	next(4n),
	next(-4n),
	next(900719925474099300n),
	half(18446744073709551615n),
	half(0n),
	new Note("a").id,
	typeof next(1n)
];
exports.read = () => {
	const note = new Note("a note");
	const seen = [];
	const length = note.read((text) => {
		seen.push(text, note.text);
	});
	note.id = 9007199254740993n;
	return [length, seen, note.id];
};
exports.disposed = () => {
	const before = disposals();
	const watcher = new Watcher(3);
	watcher[Symbol.dispose]();
	watcher.count = 4;
	watcher[Symbol.dispose]();
	return [disposals() - before, watcher.count, disposals.length];
};
