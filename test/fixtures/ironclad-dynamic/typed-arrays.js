"use strict";

const attempt = (run) => {
	try {
		return run();
	} catch (err) {
		return `${err.name}: ${err.message}`;
	}
};

const CLASSES = [Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array];
const VALUES = [0, -0, 1, -1, 0.5, 1.5, 2.5, -0.5, 127.5, 128, 255, 256, 257.9, -129, 32768, 65535.7, 65536, 2147483647, 2147483648, 4294967296.5, -4294967297, 1e20, -1e20, 1e300, NaN, Infinity, -Infinity, 5e-324, 1.17e-38, 3.4028235677973366e38, "12", true, null, undefined, "x"];

exports.conversions = () => CLASSES.map((Class) => new Class(VALUES));
exports.bigConversions = () => [BigInt64Array, BigUint64Array].map((Class) => new Class([0n, 1n, -1n, 2n ** 63n, 2n ** 64n - 1n, 2n ** 64n, -(2n ** 63n) - 1n, 2n ** 100n + 5n, true, "0x10"]));
exports.between = () => {
	const source = new Float64Array(VALUES.slice(0, 30));
	const out = [];
	for (const Class of CLASSES) {
		const one = new Class(source);
		for (const Other of CLASSES) out.push(new Other(one));
	}
	return out;
};
exports.methods = () => {
	const out = [];
	for (const Class of [...CLASSES]) {
		const a = Class.from([5, 1, 4, 1, 3, 9, 2, 6]);
		out.push(
			a.slice(2, 5), a.subarray(1, -2), a.map((x) => x * 2), a.filter((x) => x > 2), a.indexOf(1), a.lastIndexOf(1), a.includes(9), a.join("-"),
			String(a), a.toString(), a.at(-1), a.find((x) => x > 4), a.findLast((x) => x > 4), a.findIndex((x) => x === 9), a.findLastIndex((x) => x === 1),
			a.reduce((x, y) => x + y), a.reduceRight((x, y) => `${x}${y}`, ""), a.some((x) => x > 8), a.every((x) => x > 8),
			a.toReversed(), a.toSorted(), a.toSorted((x, y) => y - x), a.with(2, 100), [...a.entries()], [...a.keys()], [...a.values()],
			a.copyWithin(0, 3), a.copyWithin(3, 0, 5), a.fill(7, 1, 3), a.reverse(), a.sort(), a.length, a.byteLength, a.byteOffset,
			Class.of(1, 2), Class.from({ length: 2, 0: 4 }), Class.from("123", (x, i) => x * i), Class.name, Class.BYTES_PER_ELEMENT, Object.prototype.toString.call(a)
		);
	}
	return out;
};
exports.sorting = () => {
	const values = [];
	let seed = 5;
	for (let i = 0; i < 1000; i++) {
		seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
		values.push((seed - 2 ** 30) / 1000);
	}
	values.push(NaN, -0, 0, Infinity, -Infinity, NaN, -0);
	return [...CLASSES.map((Class) => new Class(values).sort()), ...CLASSES.map((Class) => new Class(values.map((x) => x || 0)).sort((a, b) => b - a)), new BigInt64Array(values.map((x) => BigInt(Number.isFinite(x) ? Math.trunc(x) : 7) * 12345678901n)).sort(), new BigUint64Array(values.map((x) => BigInt(Number.isFinite(x) ? Math.trunc(x) : 7) * 12345678901n)).sort()].map((a) => a.join());
};
exports.sharing = () => {
	const buffer = new ArrayBuffer(16);
	const bytes = new Uint8Array(buffer);
	const words = new Uint32Array(buffer, 4, 2);
	const doubles = new Float64Array(buffer);
	words[0] = 0x01020304;
	words[1] = 4294967295;
	doubles[1] = Math.PI;
	bytes.set([9, 8], 2);
	bytes.set(words, 13);
	new Uint8Array(buffer, 1).set(new Uint8Array(buffer, 0, 8));
	new Uint16Array(buffer, 2, 4).set(new Uint8Array(buffer, 0, 4));
	return [bytes, words, doubles, buffer.slice(3, 9), words.buffer === buffer];
};
exports.properties = () => {
	const a = new Uint8Array(3);
	a["1"] = 5;
	a["-0"] = 6;
	a[1.5] = 7;
	a[10] = 8;
	a[-1] = 9;
	a["01"] = 10;
	a.Infinity = 11;
	const child = Object.create(a);
	child[0] = 3;
	child[7] = 3;
	child.NaN = 4;
	return [
		Object.keys(a), a[1.5], a["-0"], a[10], a["01"], "1.5" in a, 1 in a, 3 in a, "-1" in a, "01" in a, delete a["01"], attempt(() => delete a[0]), attempt(() => delete a[9]),
		Object.getOwnPropertyDescriptor(a, 1), Object.getOwnPropertyDescriptor(a, 4), Object.keys(child), child[1], child[7],
		attempt(() => Object.defineProperty(a, 0, { value: 4 })), attempt(() => Object.defineProperty(a, 0, { value: 4, writable: false })), attempt(() => Object.defineProperty(a, 5, { value: 4 })),
		attempt(() => Object.freeze(a)), Object.isFrozen(new Uint8Array(0)), Object.entries(a), JSON.stringify(a), { ...a }, a.concat, Array.prototype.concat.call([], a).length,
		Reflect.set(a, 2, 44), Reflect.set(a, 22, 44), Reflect.set({}, 2, 44, a), a, Reflect.ownKeys(a), Array.from(a), Math.max(...a), Array.prototype.map.call(a, (x) => x + 0.5)
	];
};
exports.lengths = () => {
	const lengthOf = (value) => value.length;
	const out = [];
	class Mine extends Uint8Array {
		get length() {
			return 77;
		}
	}
	for (let i = 0; i < 3; i++) {
		const shadowed = new Uint8Array(4);
		if (i === 1) Object.defineProperty(shadowed, "length", { value: 99 });
		for (const value of [new Uint8Array(i), new Float64Array(i + 2), shadowed, new Mine(3), [1, 2], "abc", { length: 5 }, new Uint8Array(new ArrayBuffer(8, { maxByteLength: 16 }))]) {
			out.push(attempt(() => lengthOf(value)));
		}
	}
	return out;
};
exports.resizing = () => {
	const buffer = new ArrayBuffer(4, { maxByteLength: 12 });
	const tracking = new Uint8Array(buffer);
	const fixed = new Uint8Array(buffer, 1, 2);
	const words = new Uint16Array(buffer, 2);
	const out = [];
	const look = () => out.push([tracking.length, fixed.length, words.length, fixed.byteOffset, words.byteOffset, tracking.length && [...tracking], fixed[0], attempt(() => [...fixed]), attempt(() => fixed.fill(1).length)]);
	tracking.set([1, 2, 3, 4]);
	look();
	buffer.resize(9);
	look();
	buffer.resize(2);
	look();
	buffer.resize(12);
	look();
	const moved = buffer.transfer(6);
	look();
	out.push([buffer.detached, buffer.byteLength, moved.byteLength, moved.resizable, moved.maxByteLength, new Uint8Array(moved.transferToFixedLength())]);
	out.push(attempt(() => buffer.slice(0)), attempt(() => new Uint8Array(buffer)), attempt(() => moved.resize(1)), attempt(() => new ArrayBuffer(4).resize(1)));
	return out;
};
exports.views = () => {
	const view = new DataView(new ArrayBuffer(24), 3, 17);
	view.setFloat64(1, Math.PI);
	view.setInt16(9, -2, true);
	view.setUint32(11, 0xdeadbeef);
	view.setFloat32(12, 0.1, true);
	view.setBigInt64(4, -5n);
	view.setUint8(0, 511);
	const out = [view.buffer, view.byteLength, view.byteOffset];
	for (const name of ["Int8", "Uint8", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"]) {
		for (let i = 0; i < 10; i++) out.push(view[`get${name}`](i), view[`get${name}`](i, true));
		out.push(attempt(() => view[`get${name}`](17)), attempt(() => view[`get${name}`](-1)));
	}
	return out;
};
exports.errors = () => [
	() => new Uint8Array(-1), () => Uint8Array(1), () => new Uint8Array(Symbol("a")), () => new Uint16Array(new ArrayBuffer(3)), () => new Uint16Array(new ArrayBuffer(4), 1), () => new Uint16Array(new ArrayBuffer(4), 6), () => new Uint16Array(new ArrayBuffer(4), 2, 5),
	() => new BigInt64Array([1]), () => new BigInt64Array(["x"]), () => new Uint8Array([1n]), () => new Uint8Array(new BigInt64Array(1)), () => new (Object.getPrototypeOf(Uint8Array))(),
	() => new Uint8Array(3).set([1, 2], 2), () => new Uint8Array(3).set([1], -1), () => new Uint8Array(3).with(3, 1), () => new Uint8Array(3).sort(1), () => new Uint8Array(3).map(1), () => Uint8Array.prototype.fill.call([], 1),
	() => new ArrayBuffer(-1), () => ArrayBuffer(1), () => new ArrayBuffer(5, { maxByteLength: 4 }), () => new DataView({}), () => new DataView(new ArrayBuffer(2), 3), () => new DataView(new ArrayBuffer(2), 1, 3), () => new DataView(new ArrayBuffer(2)).getInt32(0),
	() => new Uint8Array(0).reduce((a) => a), () => Atomics.add([], 0, 1), () => Atomics.add(new Float64Array(1), 0, 1), () => Atomics.load(new Int8Array(1), 1), () => Uint8Array.from(null), () => Uint8Array.from.call({}, [])
].map(attempt);
exports.subclass = () => {
	class Bytes extends Uint8Array {
		sum() {
			let sum = 0;
			for (let i = 0; i < this.length; i++) sum += this[i];
			return sum;
		}
	}
	const bytes = new Bytes([1, 2, 3]);
	return [bytes.sum(), bytes.map((x) => x + 1).sum(), bytes.subarray(1) instanceof Bytes, bytes.slice(1).constructor === Bytes, bytes.toSorted().constructor === Uint8Array, bytes.length];
};
exports.atomics = () => {
	const a = new Int8Array(4);
	const b = new BigUint64Array(1);
	return [Atomics.add(a, 0, 200), a[0], Atomics.sub(a, 0, 1), Atomics.and(a, 0, 15), Atomics.or(a, 0, 64), Atomics.xor(a, 0, 3), Atomics.exchange(a, 1, 300), Atomics.compareExchange(a, 1, 300, 7), Atomics.store(a, 2, -0.5), Atomics.load(a, 1), a, Atomics.sub(b, 0, 1n), b, Atomics.isLockFree(4), Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5), Atomics.notify(new Int32Array(new SharedArrayBuffer(4)), 0)];
};
exports.waiting = async () => {
	// Node.js ends while only a wait is left, so a timer goes on.
	const timer = setInterval(() => {}, 5);
	const a = new Int32Array(new SharedArrayBuffer(8));
	const one = Atomics.waitAsync(a, 0, 0, 1000);
	const two = Atomics.waitAsync(a, 0, 0, 5);
	const three = Atomics.waitAsync(a, 0, 0);
	const woken = Atomics.notify(a, 0, 1);
	const late = await two.value;
	const out = [one.async, await one.value, late, Atomics.notify(a, 0), await three.value, woken, Atomics.waitAsync(a, 0, 1), Atomics.waitAsync(a, 0, 0, 0)];
	clearInterval(timer);
	return out;
};
