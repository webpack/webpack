"use strict";

exports.order = async () => {
	const log = [];
	const add = (async (a, b = a + 1) => {
		log.push(["in", a, b]);
		const c = await a;
		log.push(["after", c]);
		try {
			await Promise.reject(3);
		} catch (error) {
			log.push(["caught", error]);
		} finally {
			log.push("finally");
		}
		return c + b;
	});
	const sum = add(1).then((value) => {
		log.push(["done", value]);
	});
	const ticks = Promise.resolve()
		.then(() => {
			log.push("tick 1");
		})
		.then(() => {
			log.push("tick 2");
			return Promise.resolve();
		})
		.then(() => {
			log.push("tick 3");
		});
	queueMicrotask(() => {
		log.push("micro");
	});
	log.push("sync");
	await sum;
	await ticks;
	return log;
};

exports.parameterError = async () => {
	const fails = async (a = missing) => a; // eslint-disable-line no-undef
	try {
		await fails();
	} catch (error) {
		return `${error.name}: ${error.message}`;
	}
};

exports.expressions = async () => {
	const object = { a: 1, get(x, y) { return [this.a, x, y]; } };
	const key = async (value) => value;
	const both = (await key(true)) && (await key("b"));
	const { a, ...rest } = { a: await key(1), b: await key(2), c: 3 };
	let sum = 1;
	sum += await key(4);
	return [
		object.get(await key(2), await key(3)),
		both,
		a,
		rest,
		sum,
		`${await key("t")}${1 + (await key(2))}`,
		(await key(null)) ?? "none",
		[await key(1), ...(await key([2, 3]))],
		(await key(0)) ? 1 : await key("else")
	];
};

const inner = async function* () {
	const got = yield "i";
	return ["r", got];
};
const outer = async function* (x, log) {
	try {
		const a = yield x;
		log.push(["a", a]);
		yield* [1, Promise.resolve(2)];
		const b = yield* inner();
		log.push(["b", b]);
		return 9;
	} finally {
		log.push("closed");
	}
};

exports.queue = async () => {
	const log = [];
	const it = outer("x", log);
	const calls = [
		it.next(),
		it.next("A"),
		it.next(),
		it.next(),
		it.next("I"),
		it.next(),
		it.return(7),
		it.throw(8).catch((error) => ["thrown", error])
	];
	const results = await Promise.all(calls);
	return [log, results];
};

exports.returnEarly = async () => {
	const log = [];
	const it = outer(5, log);
	const first = await it.return(Promise.resolve("early"));
	const second = await it.next();
	const other = outer(6, log);
	await other.next();
	const third = await other.return("late");
	return [first, second, third, log];
};

exports.loops = async () => {
	const log = [];
	for await (const value of outer("loop", log)) {
		log.push(["v", value]);
		if (value === 2) break;
	}
	for await (const value of [1, Promise.resolve("p")]) log.push(value);
	try {
		for await (const value of [Promise.reject(4)]) log.push(value);
	} catch (error) {
		log.push(["rejected", error]);
	}
	return log;
};

exports.combinators = async () => {
	const later = (value) => Promise.resolve().then(() => value);
	const { promise, resolve } = Promise.withResolvers();
	const log = [];
	resolve({
		then(settle) {
			settle("thenable");
		}
	});
	const errors = await Promise.any([Promise.reject(1)]).catch((error) => [
		error.name,
		error.message,
		error.errors
	]);
	return [
		await Promise.all([1, later(2), promise]),
		await Promise.allSettled([1, Promise.reject(2)]),
		await Promise.any([Promise.reject(1), later(2)]),
		await Promise.race([later(1), 2]),
		await later(3).finally((...args) => {
			log.push(args);
			return 4;
		}),
		errors,
		log
	];
};

exports.cycle = async () => {
	let resolve;
	const promise = new Promise((settle) => {
		resolve = settle;
	});
	resolve(promise);
	try {
		await promise;
	} catch (error) {
		return `${error.name}: ${error.message}`;
	}
};

exports.generatorFunctions = () => {
	const list = [function* () {}, async function* () {}, async function () {}];
	const result = [];
	for (let i = 0; i < 3; i++) {
		const own = Object.getPrototypeOf(list[i]);
		result.push(own[Symbol.toStringTag], "prototype" in list[i]);
	}
	return result;
};

exports.innerReturnsNothing = () => {
	const source = {
		[Symbol.iterator]() {
			return this;
		},
		next() {
			return { value: 1, done: false };
		},
		return() {}
	};
	const it = (function* () {
		yield* source;
	})();
	it.next();
	try {
		it.return(5);
	} catch (error) {
		return error.name;
	}
	return "no error";
};
