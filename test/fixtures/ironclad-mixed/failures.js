"use strict";

// Errors with fields of their own, thrown by either side and caught by the other.

const {
	DeepFailure,
	Failure,
	caughtBy,
	fail,
	passedBy
} = require("./files/failures");

const shown = (err) => [
	err.name,
	err.message,
	err.at,
	err.file,
	err.isLate,
	err.half,
	err.line,
	Object.keys(err).join(),
	err instanceof Failure,
	err instanceof DeepFailure,
	err instanceof SyntaxError,
	err.constructor.name,
	String(err)
];
const thrownBy = (run) => {
	try {
		return run();
	} catch (err) {
		return shown(err);
	}
};

exports.thrown = [0, 1, 2, 3, 4].map((kind) => thrownBy(() => fail(kind)));
exports.made = [
	shown(new Failure("here", 12, "b.js")),
	shown(new DeepFailure(3))
];

class Own extends Failure {
	constructor() {
		super("own", 1, null);
		this.name = "Own";
		this.extra = 1;
	}
}
const named = new Error("only named so");
named.name = "Failure";
const renamed = new DeepFailure(9);
renamed.name = "Renamed";
renamed.message = "changed";
renamed.at = 11;
const wrong = new Failure("wrong", 1, null);
const throwing = (err) => () => {
	throw err;
};
exports.caught = [
	new Failure("dynamic", 20, null),
	new Failure("dynamic", 2, "c.js"),
	new DeepFailure(8),
	new Own(),
	named,
	renamed,
	new TypeError("a type")
].map((err) => caughtBy(throwing(err)));

// What strict code threw first comes back as what it was.
exports.again = [0, 1, 2, 3, 4].map((kind) => caughtBy(() => fail(kind)));
exports.line = passedBy(() => fail(3));
exports.same = [new Own(), wrong, renamed].map((err) => {
	try {
		return passedBy(throwing(err));
	} catch (caught) {
		return caught === err;
	}
});
let count = 0;
for (let i = 0; i < 300; i++) {
	try {
		fail(i % 5);
	} catch (err) {
		if (err.at === undefined) count++;
	}
	count += caughtBy(throwing(new Failure("many", i, null))).length;
}
exports.count = count;
