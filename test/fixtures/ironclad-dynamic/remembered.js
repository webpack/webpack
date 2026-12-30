"use strict";

// Old cells given young ones, more than are remembered at first.
exports.remembered = () => {
	const lists = Array.from({ length: 20000 }, (_, i) => ({
		at: i,
		next: null
	}));
	let filler = [];
	for (let i = 0; i < 100000; i++) {
		filler.push({ i });
		if (i % 10000 === 0) filler = [];
	}
	for (let round = 0; round < 3; round++) {
		for (const list of lists)
			list.next = { at: list.at + round, more: [round] };
		for (let i = 0; i < 100000; i++) {
			filler.push({ i });
			if (i % 10000 === 0) filler = [];
		}
	}
	let sum = 0;
	for (const { next } of lists) sum += next.at + next.more[0];
	return sum;
};
