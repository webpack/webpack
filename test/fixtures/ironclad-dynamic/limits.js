// Code nested some hundred levels deep, and arrays with room for billions.
const evaluate = eval;
exports.nested = () => {
	const repeat = (open, middle, close, count) =>
		open.repeat(count) + middle + close.repeat(count);
	return [
		evaluate(repeat("(", "7", ")", 200)),
		evaluate(repeat("[", "", "]", 200)).length,
		evaluate(`0 ${"|| 0 ".repeat(5000)}`),
		evaluate(`${"0 ? 1 : ".repeat(500)}3`),
		evaluate(`(run) => { ${repeat("run(() => {", "", "});", 60)} }`).length
	];
};
exports.patterns = () => [
	new RegExp(`${"(".repeat(1500)}a${")b?".repeat(1500)}`).exec("ab").length,
	new RegExp(`${"(?:".repeat(1500)}a${")*".repeat(1500)}`).test("b"),
	new RegExp(`${"(?=".repeat(1500)}a${")".repeat(1500)}`).test("ba")
];
exports.callOfCall = () => {
	const { call } = Function.prototype;
	const many = Array.from({ length: 20000 }, () => call);
	function own(...args) {
		return [typeof this, args];
	}
	return [
		call.call(...many, own, 1, 2, 3),
		call.call(call, own, 1),
		(() => {
			try {
				return call.call(...many, 1);
			} catch (err) {
				return err.name;
			}
		})(),
		call.name,
		call.length
	];
};
exports.sparse = () => {
	const array = new Array(4000000000);
	const above = [];
	Object.setPrototypeOf(array, above);
	above[123] = "above";
	array.push("last");
	array[5] = "own";
	const joined = array.concat(["more"]);
	return [
		joined.length,
		joined[5],
		joined[123],
		joined[4000000000],
		joined[4000000001],
		5 in joined,
		6 in joined
	];
};
exports.detached = () => {
	let target;
	class Seen extends Uint8Array {
		constructor(...args) {
			super(...args);
			target = this;
		}
	}
	class Mapped extends Uint8Array {
		static get [Symbol.species]() {
			return Seen;
		}
	}
	let calls = 0;
	try {
		new Mapped(5).map(() => {
			if (calls++ === 1) target.buffer.transfer();
			return 1;
		});
	} catch (err) {
		return [calls, err.message];
	}
	return calls;
};
