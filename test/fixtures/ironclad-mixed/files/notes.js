/** @ironclad dynamic */

"use strict";

// What a strict file gives instances and functions of its own to.

const kept = [];

exports.inspect = (note, again) => {
	kept.push(note);
	return `${note.text} ${again(note.text.length)} ${note.id}`;
};
exports.watch = (run, note) => {
	run("one ");
	run("two");
	note.set(`${note.text}!`);
	return kept.pop() === note;
};
exports.make = (text) => {
	const { Note } = require("./drops");
	return new Note(`made of ${text}`);
};
exports.keep = (note) => {
	kept.push(note);
};
exports.kept = () => kept.splice(0).map((note) => note.text);
exports.scale = (value) => value * 10n;
