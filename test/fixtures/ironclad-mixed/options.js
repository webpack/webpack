"use strict";

// An options object: strict code reads it where it is, its functions among it.

const { Remark, read, readPlain } = require("./files/options");

exports.plain = () => [
	read("a!", {}),
	readPlain("b!"),
	read("", {
		dialect: "marked",
		kinds: ["yaml", "✓"],
		strict: true,
		types: "strip",
		version: "latest",
		scale: 0.5
	}),
	read("", { kinds: [], strict: false, types: true, version: 6 }),
	read("", { types: false, scale: NaN, other: Symbol.iterator })
];
exports.functions = () => {
	const told = [];
	const options = {
		count: 3,
		report(text, code, at) {
			told.push([text, code, at, this === options, arguments.length]);
			this.dialect = "plain";
		},
		measure: (text) => text.length
	};
	return [read("!a!", options), read("", options), told];
};
exports.filled = () => {
	const ranges = [7];
	const remarks = [];
	const kinds = Object.freeze(["one"]);
	const out = [read("!a!", { ranges, remarks, kinds })];
	const [first] = remarks;
	read("!", { ranges, remarks });
	return [
		out,
		ranges,
		remarks.map(({ text, at }) => [text, at]),
		remarks[0] === first,
		first instanceof Remark
	];
};
exports.live = () => {
	const seen = [];
	class Options {
		get dialect() {
			seen.push("dialect");
			return "plain";
		}
	}
	return [read("", new Options()), seen];
};
exports.thrown = () => {
	const ranges = [];
	try {
		read("!!", {
			ranges,
			report(_text, _code, at) {
				if (at === 1) throw new RangeError("stop");
			}
		});
	} catch (err) {
		return [err.name, err.message, ranges];
	}
	return [];
};
exports.many = () => {
	let total = 0;
	for (let i = 0; i < 200; i++) {
		const ranges = [];
		const remarks = [];
		read("!x!", {
			ranges,
			remarks,
			kinds: ["k"],
			report: (_text, _code, at) => {
				total += at;
			}
		});
		total += ranges.length + remarks.length;
	}
	return total;
};
