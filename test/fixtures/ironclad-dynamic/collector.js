"use strict";

// What the collector must keep: new values that only old ones hold, by every
// way there is to write one into another.

const churn = () => {
	let last = null;
	for (let i = 0; i < 40; i++) last = { left: last && last.right, right: [i] };
	return last;
};

/**
 * @param {(value: EXPECTED_ANY) => void} write puts a value somewhere old
 * @param {() => EXPECTED_ANY} read finds it there
 * @returns {string[]} what was there, after some collections each time
 */
const keeps = (write, read) => {
	const found = [];
	// In a call of its own, as the frame it is made in keeps the value too.
	const writeOne = (/** @type {number} */ i) => {
		write({ name: `value ${i}`, list: [i, `${i}!`] });
	};
	churn();
	for (let i = 0; i < 6; i++) {
		writeOne(i);
		churn();
		found.push(JSON.stringify(read()));
	}
	return found;
};

exports.properties = () => {
	const object = { a: null, b: 1 };
	const added = {};
	let i = 0;
	const gone = { x: 1, y: 2 };
	delete gone.x;
	return [
		keeps(
			(value) => {
				object.a = value;
			},
			() => object.a
		),
		keeps(
			(value) => {
				added[`key${i++}`] = value;
			},
			() => added
		),
		keeps(
			(value) => {
				gone[`key${i++}`] = value;
				delete gone[`key${i - 2}`];
			},
			() => gone
		),
		keeps(
			(value) =>
				Object.defineProperty(object, "c", { value, configurable: true }),
			() => object.c
		),
		keeps(
			(value) =>
				Object.defineProperty(object, "d", {
					get: () => value,
					configurable: true
				}),
			() => object.d
		),
		keeps(
			(value) => Object.setPrototypeOf(added, { inherited: value }),
			() => added.inherited
		),
		keeps(
			(value) => Object.assign(object, { e: value, f: [value] }),
			() => [object.e, object.f]
		)
	];
};

exports.arrays = () => {
	const list = [0, 1, 2];
	const sparse = [];
	const wrap = (/** @type {EXPECTED_ANY} */ change) =>
		keeps(change, () => list);
	return [
		wrap((value) => {
			list[1] = value;
		}),
		wrap((value) => list.push(value)),
		wrap((value) => list.unshift(value)),
		wrap((value) => list.splice(1, 1, value, [value])),
		wrap((value) => list.fill(value, 2, 4)),
		wrap((value) => {
			list[list.length] = value;
		}),
		wrap((value) => {
			list.sort((first, second) => {
				churn();
				return JSON.stringify(first) < JSON.stringify(second) ? 1 : -1;
			});
			list.reverse();
			list[0] = value;
		}),
		keeps(
			(value) => {
				sparse[sparse.length * 3 + 5000] = value;
				sparse.length = 10;
				sparse[3] = value;
			},
			() => sparse[3]
		)
	];
};

exports.variables = () => {
	let captured = null;
	const deep = () => () => {
		captured = [captured && captured[1], "deep"];
	};
	const set = deep();
	function mapped(first) {
		return keeps(
			(value) => {
				arguments[0] = value;
			},
			() => first
		);
	}
	return [
		keeps(
			(value) => {
				captured = value;
				set();
			},
			() => captured
		),
		keeps(
			(value) => {
				captured = value;
			},
			() => captured
		),
		mapped(1)
	];
};

exports.collections = () => {
	const map = new Map([["a", 1]]);
	const set = new Set();
	const key = {};
	const weak = new WeakMap([[key, null]]);
	const entries = map.entries();
	return [
		keeps(
			(value) => map.set("a", value),
			() => map.get("a")
		),
		keeps(
			(value) => map.set(value, value.list),
			() => [...map]
		),
		keeps(
			(value) => set.add(value),
			() => [...set]
		),
		keeps(
			(value) => weak.set(key, value),
			() => weak.get(key)
		),
		keeps(
			(value) => map.set(`${value.name}?`, value),
			() => entries.next()
		)
	];
};

exports.classes = () => {
	class Base {
		#hidden = null;

		static last = null;

		get hidden() {
			return this.#hidden;
		}

		set hidden(value) {
			this.#hidden = value;
		}
	}
	const object = new Base();
	const makers = [];
	return [
		keeps(
			(value) => {
				object.hidden = value;
			},
			() => object.hidden
		),
		keeps(
			(value) => {
				Base.last = value;
			},
			() => Base.last
		),
		keeps(
			(value) => {
				Base.prototype[value.name] = () => value;
			},
			() => Object.keys(Base.prototype).map((name) => object[name]())
		),
		// Classes come and go, so one may be where another was.
		keeps(
			(value) => {
				class Item {
					constructor() {
						this.value = value;
					}
				}
				Item.prototype.constructor = null;
				makers[0] = Item;
			},
			() => new makers[0]()
		),
		keeps(
			(value) => {
				function Old() {}
				Old.prototype.value = value;
				makers[1] = Old;
			},
			() => new makers[1]().value
		)
	];
};

exports.coroutines = () => {
	function* each() {
		let held = null;
		for (;;) {
			const given = yield held;
			churn();
			held = [held && held[1], given];
		}
	}
	const running = each();
	running.next();
	let result = null;
	return keeps(
		(value) => {
			result = running.next(value);
		},
		() => result
	);
};

exports.others = () => {
	const target = { a: 1 };
	const proxy = new Proxy(target, {
		set(object, name, value) {
			churn();
			return Reflect.set(object, name, value);
		}
	});
	const names = {};
	let i = 0;
	const matcher = /(?<word>\w+)-/g;
	return [
		keeps(
			(value) => {
				proxy.a = value;
			},
			() => target
		),
		keeps(
			() => {
				// A name made anew each time, read as a key from an old object.
				names[["n", "a", "m", "e", i++].join("")] = i;
			},
			() => [names, names[["n", "a", "m", "e", i].join("")]]
		),
		keeps(
			(value) => {
				matcher.lastIndex = 0;
				matcher.result = matcher.exec(`${value.name.slice(6)}one-two-`);
			},
			() => [matcher.result, matcher.result.groups, matcher.lastIndex]
		),
		keeps(
			(value) => {
				target.a = `${value.name}${"long ".repeat(9)}`;
				target.b = `${target.a}${target.a}`;
			},
			() => [target.b, target.b in names]
		)
	];
};

// A function only the call that runs it keeps, made with arguments that take
// places on the stack of their own.
exports.callees = () => {
	const found = [];
	const twice = (/** @type {(least: number, most: number) => void} */ then) => {
		/**
		 * @param {number[]} numbers some numbers
		 * @returns {void}
		 */
		function test(numbers) {
			const least = Math.min.apply(null, numbers);
			const most = Math.max.apply(null, numbers);
			churn();
			then(least, most);
		}
		test([1, 2]);
	};
	for (let i = 0; i < 5; i++) {
		twice((least, most) => {
			const each = () => {
				churn();
				found.push([i, least, most]);
			};
			each();
		});
	}
	return found;
};
