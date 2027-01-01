"use strict";

// What strict code is given as an array, a map, a set, a record or an options
// object and cannot take, each as the message it throws.

const { fill, visit } = require("../files/pool");
const { scanAll } = require("../files/scanner");
const { bitsOf, pair, rangeAt } = require("../files/switches");
const {
	Box,
	ENTRIES,
	LIMIT,
	TABLE,
	WORDS,
	addTo,
	bump,
	countAll,
	countOf,
	grow,
	mapAll,
	show,
	sieve,
	sizeOf,
	totalOf,
	weigh,
	widen
} = require("../files/data");
const { logAll, spare } = require("../files/links");
const { Remark, read } = require("../files/options");
const { hold } = require("../files/stored");

exports.run = () =>
	[
		() => weigh([]),
		() => weigh(new Map([[1, 2]])),
		() => weigh(new Map([["a", "2"]])),
		() => sieve(new Set([1.5]), 1),
		() => countOf(undefined),
		() => countOf(null, null),
		() => show(null),
		() => show({ name: "a", count: 1.5, note: undefined }),
		() => show({ name: "a", count: 1, note: 2 }),
		() => show({ name: "a" }),
		() => totalOf([{ name: "a", count: 1 }, { name: "b" }]),
		() => widen([[1], 2]),
		() => widen([[1], ["2"]]),
		() => addTo(new Map([["a", [1, "x"]]]), "a", 1),
		() => sizeOf([new Box(1), {}]),
		() => {
			const box = new Box(2);
			grow([box, box]);
			return box.size;
		},
		() => countAll(new Map([["a", 1]]), ["a", 2]),
		() => bump(Object.freeze({ name: "a", count: 1, note: undefined }), 1),
		() => mapAll(Object.freeze([1]), (value) => value + 1),
		() => mapAll([-0], (value) => value),
		// Both sides at once.
		() => {
			const values = [1, 2];
			mapAll(values, (value) => {
				values.push(3);
				return value;
			});
		},
		() => {
			const values = [1, 2];
			mapAll(values, () => values[0]);
		},
		() => {
			const values = [1, 2];
			mapAll(values, (value) => {
				values[1] = 5;
				return value;
			});
		},
		() => {
			const values = [1, 2];
			try {
				mapAll(values, () => {
					throw new RangeError("stopped");
				});
			} catch (err) {
				values.push(3);
				return `${err.message} ${values.join()}`;
			}
		},
		// What strict code made once.
		() => ENTRIES.push(1),
		() => {
			ENTRIES[0].count = 2;
		},
		() => TABLE.set("z", []),
		() => TABLE.get("x").push(3),
		() => {
			WORDS.length = 0;
		},
		// An options object.
		() => read("a", 1),
		() => read("a", null),
		() => read("a", { strict: 1 }),
		() => read("a", { dialect: 5 }),
		() => read("a", { kinds: "yaml" }),
		() => read("a", { kinds: ["yaml", 1] }),
		() => read("a", { scale: "2" }),
		() => read("a!", { report: 1 }),
		() => read("a", { measure: () => "x" }),
		() => read("a!", { remarks: [1] }),
		() => {
			const remark = new Remark("a", 1);
			read("a!", { remarks: [remark, remark] });
			return remark.text;
		},
		() => {
			const ranges = [1];
			read("a!", { ranges, report: () => ranges.push(2) });
		},
		() => {
			const ranges = [1];
			try {
				read("a!", {
					ranges,
					report() {
						throw new RangeError("stopped");
					}
				});
			} catch (err) {
				ranges.push(2);
				return `${err.message} ${ranges.join()}`;
			}
		},
		() =>
			read("a", {
				get kinds() {
					throw new RangeError("unread");
				}
			}),
		// A function strict code keeps, and calls off no object.
		() =>
			logAll([
				{
					log() {
						return this;
					}
				}
			]),
		() => hold(() => this),
		() =>
			hold(function held() {
				return (() => this)();
			}),
		// A class with a method the strict compiler refuses.
		() => spare().size,
		() => spare().half(),
		// What may be one string beside a number or a boolean.
		() => bitsOf({ types: "strict" }),
		() => bitsOf({ edition: null }),
		() => pair(1, 2),
		() => scanAll("", { types: 5 }),
		() => scanAll("", { trace() {} }) && scanAll("a", {}),
		// Nothing tells whether an accessor lends what it gives.
		() => rangeAt(3).ends,
		// What ends a borrow waits for the function that holds it.
		() => {
			fill(1);
			return visit(() => fill(2));
		},
		() => {
			fill(3);
			return visit(() => {});
		},
		// And everything still works.
		() => `${totalOf(ENTRIES) - LIMIT} ${WORDS.join()} ${read("a!")}`
	].map((call) => {
		try {
			return String(call());
		} catch (err) {
			return `${err.name}: ${err.message}`;
		}
	});
