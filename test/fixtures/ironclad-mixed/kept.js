"use strict";

const {
	PlaceError,
	advance,
	fail,
	failAt,
	isKept,
	keep,
	keptAt,
	messageOf,
	prefixed,
	renew,
	reword
} = require("./files/keeps");

/**
 * @param {() => void} run what throws
 * @returns {Error} what it threw
 */
const caught = (run) => {
	try {
		run();
	} catch (error) {
		return error;
	}
};

exports.twice = () => caught(fail) === caught(fail);

exports.back = () => {
	const error = caught(fail);
	return [
		isKept(() => {
			throw error;
		}),
		isKept(fail),
		caught(fail) === error
	];
};

exports.other = () =>
	isKept(() => {
		throw new RangeError("kept");
	});

exports.ofClass = () => {
	const error = caught(failAt);
	const again = caught(failAt);
	return [
		error === again,
		error instanceof PlaceError,
		error.at,
		error.name,
		keptAt(() => {
			throw error;
		}),
		keptAt(() => {
			throw new PlaceError("placed", 7);
		})
	];
};

exports.dynamic = () => {
	const error = new TypeError("mine");
	keep(() => {
		throw error;
	});
	const result = [messageOf(), caught(fail) === error, caught(fail) === error];
	renew();
	return [...result, messageOf(), caught(fail) === error];
};

exports.extra = () => {
	const error = caught(fail);
	error.where = "here";
	error.where += "!";
	const again = caught(fail);
	const keys = Object.keys(again);
	delete again.where;
	return [keys, "where" in error, again.message, String(error)];
};

exports.same = () => {
	const error = caught(fail);
	error.message = "kept";
	return [
		error.message,
		Object.getOwnPropertyDescriptor(error, "message"),
		Object.isExtensible(error),
		error instanceof RangeError,
		JSON.stringify(error),
		typeof error.stack
	];
};

exports.letGo = () => {
	const error = caught(fail);
	const placed = caught(failAt);
	renew();
	error.message = "new";
	placed.at = 9;
	placed.at++;
	return [
		error.message,
		placed.at,
		messageOf(),
		caught(fail).message,
		caught(fail) === error,
		caught(failAt).at
	];
};

exports.reworded = () => {
	renew();
	const error = caught(fail);
	const placed = caught(failAt);
	error.extra = 1;
	reword("new");
	const before = advance();
	const result = [
		error.message,
		placed.message,
		placed.name,
		before,
		placed.at,
		Object.keys(error),
		Object.keys(placed),
		caught(fail) === error,
		caught(failAt) === placed,
		messageOf()
	];
	renew();
	return [...result, error.message, placed.at, caught(failAt).at];
};

exports.prefixed = () => {
	const mine = new TypeError("mine");
	const placed = new PlaceError("placed", 3);
	const results = [mine, placed].map((error) => {
		const thrown = caught(() =>
			prefixed(() => {
				throw error;
			})
		);
		return [thrown === error, error.message, error.name];
	});
	const twice = caught(() => prefixed(() => prefixed(fail)));
	const same = twice === caught(fail);
	const { message } = twice;
	renew();
	return [results, message, same, placed.at];
};

exports.many = () => {
	let count = 0;
	for (let i = 0; i < 100; i++) {
		const error = caught(fail);
		if (error === caught(fail)) count++;
		renew();
		if (error !== caught(fail)) count++;
	}
	return count;
};
