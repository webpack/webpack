// What the collector must keep when an old value is written to only once: each
// is made first, outlives some collections, then is given a new one. Not in
// strict mode, where `arguments` holds no parameter.

const churn = () => {
	let last = null;
	for (let i = 0; i < 40; i++) last = { left: last && last.right, right: [i] };
	return last;
};

const COUNT = 5;

/**
 * @param {(i: number) => EXPECTED_ANY} make makes what becomes old
 * @param {(old: EXPECTED_ANY, value: EXPECTED_ANY, i: number) => EXPECTED_ANY} write gives it a value; what this returns is kept too
 * @param {(old: EXPECTED_ANY, written: EXPECTED_ANY, i: number) => EXPECTED_ANY} read finds that value
 * @returns {string[]} what was there
 */
const keepsOnce = (make, write, read) => {
	const old = [];
	const written = [];
	for (let i = 0; i < COUNT; i++) {
		old.push(make(i));
		written.push(null);
	}
	churn();
	// In a call of its own, as the frame it is made in keeps the value too.
	const writeOne = (i) => {
		written[i] = write(old[i], { name: `value ${i}`, list: [i, `${i}!`] }, i);
	};
	for (let i = 0; i < COUNT; i++) {
		writeOne(i);
		churn();
	}
	churn();
	return old.map((each, i) => JSON.stringify(read(each, written[i], i)));
};

const nothing = () => null;

exports.properties = () => [
	// More than an object has room for in itself.
	keepsOnce(
		() => ({ a: 1, b: 2, c: 3, d: 4 }),
		(old, value) => {
			old.e = value;
		},
		(old) => old
	),
	keepsOnce(
		() => ({ a: 1, b: 2 }),
		(old) => {
			delete old.a;
		},
		(old) => old
	),
	keepsOnce(
		() => {
			const old = {};
			for (let i = 0; i < 60; i++) old[`key${i}`] = i;
			delete old.key0;
			return old;
		},
		(old) => {
			for (let i = 1; i < 50; i++) delete old[`key${i}`];
		},
		(old) => [old, old.key55]
	),
	keepsOnce(
		() => {
			const old = { a: 1, b: 2 };
			delete old.a;
			return old;
		},
		(old, value) => {
			Object.setPrototypeOf(old, { inherited: value });
		},
		(old) => old.inherited
	),
	keepsOnce(
		() => function made() {},
		(old, value) => {
			old.prototype.value = value;
		},
		(old) => [new old().value, old.prototype.constructor === old]
	),
	keepsOnce(nothing, (_old, value) => ({ ...(churn(), { value }) }), (_old, written) => written),
	// The name an old string is, once something reads a property by it.
	keepsOnce(
		(i) => ["na", "me", i].join(""),
		(old, value, i) => {
			const other = { [["na", "me", i].join("")]: value };
			return other[old].name;
		},
		(old, written, i) => {
			const object = { [["na", "me", i].join("")]: i };
			return [object[old], old in object, written];
		}
	)
];

exports.arrays = () => [
	keepsOnce(
		() => [1, 2],
		(old, value) => old.push(value, value.list),
		(old) => old
	),
	keepsOnce(
		() => new Array(5),
		(old, value) => {
			old[3] = value;
		},
		(old) => old
	),
	keepsOnce(
		() => [1, 2],
		(old, value) => Object.defineProperty(old, 2, { value, enumerable: true }),
		(old) => old
	),
	keepsOnce(
		nothing,
		(_old, value) =>
			[1, 2, 3].map((item) => {
				churn();
				return { item, value };
			}),
		(_old, written) => written
	)
];

exports.views = () => {
	const views = [];
	for (let i = 0; i < 40; i++) views.push(new Uint8Array([i, i + 1]));
	churn();
	const big = new BigInt64Array(40).map((_value, i) => BigInt(i) * 3n);
	const described = [];
	for (let i = 0; i < 40; i++) {
		// The value is made as it is read, and in nothing but its descriptor.
		described.push(String(Object.getOwnPropertyDescriptor(big, i).value));
	}
	return [
		described,
		views.map((view) => [...view, view.buffer.byteLength])
	];
};

exports.scopes = () => {
	function mapped(first) {
		const write = (value) => {
			arguments[0] = value;
		};
		return { write, read: () => first };
	}
	return keepsOnce(
		(i) => mapped(i),
		(old, value) => old.write(value),
		(old) => old.read()
	);
};

exports.coroutines = () => {
	function* each() {
		let held = [yield 0];
		for (;;) {
			churn();
			// Held by the coroutine alone while it is stopped.
			const next = [held[0], "next"];
			held = [yield next.length];
			held.push(next);
			yield held;
		}
	}
	function* ends() {
		yield 1;
	}
	return [
		keepsOnce(
			() => {
				const old = each();
				old.next();
				return old;
			},
			(old, value) => {
				old.next(value);
			},
			(old) => {
				churn();
				return old.next("last");
			}
		),
		keepsOnce(
			() => {
				const old = ends();
				old.next();
				return old;
			},
			(old, value) => {
				old.next(value);
			},
			(old) => old.next()
		)
	];
};

exports.collections = () => {
	const make = () => {
		const map = new Map([["a", 1]]);
		return { map, entries: map.entries() };
	};
	const readNext = (old) => old.entries.next();
	return [
		keepsOnce(
			make,
			(old, value) => {
				old.map.set("a", value);
				old.entries.next();
				old.map.delete("a");
				churn();
				old.map.set("b", value.list);
			},
			readNext
		),
		// The one string all of these characters are is a key of a map long gone.
		keepsOnce(
			(i) => ["ke", "ys", i].join(""),
			(old, value, i) => {
				new Map([[["ke", "ys", i].join(""), value]]).has(old);
			},
			(old, _written, i) =>
				new Map([[["ke", "ys", i].join(""), `found ${i}`]]).get(old)
		),
		// What the iterator is at is in no collection any more.
		keepsOnce(
			make,
			(old, value) => {
				old.map.set("a", value);
				old.entries.next();
				old.map.delete("a");
			},
			readNext
		)
	];
};

exports.classes = () => {
	class Item {
		#value = 0;

		get value() {
			return this.#value;
		}

		set value(value) {
			this.#value = value;
		}

		get #both() {
			return this.#value;
		}

		set #both(value) {
			this.#value = [value];
		}

		change(value) {
			this.#both = value;
			return this.#both;
		}
	}
	return [
		keepsOnce(
			() => new Item(),
			(old, value) => {
				old.value = value;
			},
			(old) => old.value
		),
		keepsOnce(
			() => new Item(),
			(old, value) => {
				old.change(value);
			},
			(old) => old.value
		)
	];
};

exports.promises = async () => {
	const pending = [];
	for (let i = 0; i < COUNT; i++) {
		let settle;
		const promise = new Promise((resolve) => {
			settle = resolve;
		});
		pending.push({ promise, settle });
	}
	churn();
	for (let i = 0; i < COUNT; i++) {
		pending[i].settle({ i, list: [i, `${i}`] });
		churn();
	}
	const found = [];
	for (const { promise } of pending) found.push(JSON.stringify(await promise));
	return found;
};

exports.interpreted = () => {
	const make = new Function(
		"churn",
		`let held = null;
	function* each() { let own = [yield 0]; for (;;) { churn(); const next = [own[0], "next"]; own = [yield next.length]; own.push(next); yield own; } }
	return {
		set(value) { held = value; },
		get() { return held; },
		tag(value) { return ((strings) => { strings.length; return [strings, value]; })\`a\${value}b\`; },
		each
	};`
	);
	return [
		keepsOnce(
			() => make(churn),
			(old, value) => old.set(value),
			(old) => old.get()
		),
		keepsOnce(
			() => make(churn),
			(old, value) => old.tag(value),
			(old, written) => [written, old.tag(1)[0] === old.tag(2)[0]]
		),
		keepsOnce(
			() => {
				const old = make(churn).each();
				old.next();
				return old;
			},
			(old, value) => {
				old.next(value);
			},
			(old) => {
				churn();
				return old.next("last");
			}
		)
	];
};
