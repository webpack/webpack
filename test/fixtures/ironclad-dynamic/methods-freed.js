"use strict";

// A call remembers the method it found, whose place in memory another may take.

class Holder {
	constructor() {
		this.kept = 1;
	}
}

// Each makes as many values of a function's size, so that the second method is
// put where the first was.
const makeFirst = () => ({
	answer() {
		return "first";
	}
});
const makeSecond = () => ({
	reply() {
		return "second";
	}
});

const ask = (holder) => holder.answer();

// Of another size than a function, once the last property looked up is no
// method still.
const churn = () => {
	let last = null;
	Object.getOwnPropertyDescriptor({ name: "other" }, "name");
	for (let i = 0; i < 150000; i++) {
		last = { a: i, b: last && last.a, c: 1, d: 2, e: 3 };
	}
	return last;
};

exports.takesItsPlace = () => {
	const holder = new Holder();
	const answers = [];
	for (let round = 0; round < 4; round++) {
		churn();
		Holder.prototype.answer = makeFirst().answer;
		for (let i = 0; i < 3; i++) answers.push(ask(holder));
		Holder.prototype.answer = null;
		churn();
		Holder.prototype.answer = makeSecond().reply;
		answers.push(ask(holder));
	}
	return answers;
};

// The object's own method, then one of its prototype at the same call.
const askEither = (holder) => holder.answer();

exports.takesPlaceOfOwn = () => {
	const holder = new Holder();
	const answers = [];
	Holder.prototype.answer = null;
	for (let round = 0; round < 4; round++) {
		Holder.prototype.answer = makeSecond().reply;
		answers.push(askEither(holder));
		Holder.prototype.answer = null;
		churn();
		const own = makeFirst();
		answers.push(askEither(own), askEither(own));
		own.answer = null;
		churn();
		Holder.prototype.answer = makeSecond().reply;
		answers.push(askEither(holder));
	}
	return answers;
};
