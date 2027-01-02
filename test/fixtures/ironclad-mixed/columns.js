"use strict";

// Arrays of a strict instance, read and written where it has them.

const columns = require("./files/columns");

const { Columns, Leaf } = columns;

/**
 * @returns {Columns} one with three names
 */
const made = () => {
	const own = new Columns();
	own.add("one", 1);
	own.add("two", 2);
	own.add("✓", 3);
	return own;
};

exports.reads = () => {
	const own = made();
	const { names, starts } = own;
	const before = [names.length, names[0], names[3], names[-1], names["01"]];
	own.add("four", 4);
	return [
		before,
		names.length,
		names === own.names,
		Array.isArray(names),
		[...names],
		starts.map((start) => start * 1.5),
		starts.filter((start) => start > 1),
		names.join("+"),
		names.indexOf("two"),
		names.slice(1),
		starts.concat([9], starts),
		starts.reduce((sum, start) => sum + start, 0),
		Object.keys(names),
		JSON.stringify(own.weights),
		1 in starts,
		4 in starts,
		own.maybe,
		own.flags,
		names,
		Object.prototype.hasOwnProperty.call(names, "0"),
		Object.getOwnPropertyDescriptor(names, 1),
		Object.getOwnPropertyDescriptor(names, "length"),
		String(starts),
		own.extra,
		names.at(-1),
		starts.entries().next().value
	];
};
exports.holders = () => {
	const own = made();
	const old = own.names;
	const { starts } = own;
	own.clear();
	own.add("new", 9);
	old.push("kept");
	starts[0] = 5;
	return [[...old], [...starts], [...own.names], own.show(), old === own.names];
};
exports.writes = () => {
	const own = made();
	const { names, starts, leaves } = own;
	starts[0] = 10;
	starts[1]++;
	names[0] += "!";
	names.push("more", "most");
	const popped = [names.pop(), starts.shift(), leaves.pop().name];
	starts.push(7, 8);
	starts.sort((a, b) => b - a);
	starts.reverse();
	starts.fill(3, 2);
	starts[starts.length] = 11;
	leaves.push(new Leaf("leaf"));
	names.extra = { some: "value" };
	const cut = names.splice(1, 1);
	own.flags.length = 1;
	return [
		popped,
		cut,
		own.show(),
		[...starts],
		names.extra,
		own.flags,
		own.names.extra === names.extra
	];
};
exports.items = () => {
	const own = made();
	const [first] = own.leaves;
	first.name = "changed";
	const row = own.rows[1];
	row[0] = 50;
	row.push(51);
	return [
		first === own.leaves[0],
		own.leaves.includes(first),
		own.show(),
		own.rows,
		row === own.rows[1],
		own.rows.flat()
	];
};
exports.given = () => {
	const own = made();
	const { names } = own;
	const taken = own.takeNames();
	taken.push("after");
	const list = ["x", "y"];
	own.extra = ["e"];
	const { extra } = own;
	extra.push("f");
	own.extra = undefined;
	own.names = list;
	return [
		taken === names,
		[...names],
		own.show(),
		[...extra],
		own.extra,
		[...new Columns().names]
	];
};
exports.lent = () => {
	const own = made();
	const seen = [];
	const count = own.lend((names, starts) => {
		starts[0] = names.length * 10;
		seen.push(names === own.names, starts === own.starts, [...own.starts]);
	});
	return [seen, count, own.show()];
};
exports.passed = () => {
	const own = made();
	columns.double(own.starts);
	const seen = [];
	columns.eachOf(own.names, (name) => {
		seen.push(name, own.names.length);
	});
	const count = columns.mapAll(own.starts, (start) => start + 1);
	return [columns.lengthOf(own.names), own.show(), seen, count];
};
exports.garbage = () => {
	const kept = [];
	for (let i = 0; i < 12; i++) {
		const own = new Columns();
		own.add(`name ${i}`, i);
		kept.push(i % 2 === 0 ? own.names : own.rows[0]);
	}
	return kept;
};
