"use strict";
// Every code point, a block at a time.
const blocks = (map) => () => {
	const results = [];
	for (let block = 0; block < 0x11000; block += 16) {
		if (block >= 0x3400 && block < 0xa000) continue;
		if (block >= 0xad00 && block < 0xe000) continue;
		if (block >= 0x2000 && block < 0x2f000) block += 0xf0;
		if (block > 0x3000 && block < 0x3200) continue;
		let changed = "";
		for (let i = 0; i < 16; i++) {
			const one = String.fromCodePoint(Math.min(block * 1 + i, 0x10ffff));
			const mapped = map(one);
			if (mapped !== one) changed += `${mapped}|`;
		}
		if (changed !== "") results[results.length] = [block, changed];
	}
	return results;
};
exports.lower = blocks((one) => one.toLowerCase());
exports.upper = blocks((one) => one.toUpperCase());
exports.nfd = blocks((one) => one.normalize("NFD"));
exports.nfkd = blocks((one) => one.normalize("NFKD"));
exports.nfc = blocks((one) => one.normalize());
exports.nfkc = blocks((one) => one.normalize("NFKC"));
let seed = 1;
const next = (limit) => {
	seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
	return (seed >>> 8) % limit;
};
const pools = [[0x41, 58], [0xc0, 0x180], [0x300, 0x70], [0x300, 0x70], [0x1100, 0x13], [0x1161, 0x15], [0x11a8, 0x1b], [0x1e00, 0x200], [0x5b0, 0x20], [0x640, 0x20], [0x930, 0x50], [0xac00, 11172], [0x1d158, 0x20], [0xfb00, 0x100], [0x3040, 0x60], [0x3099, 2]];
const random = () => {
	let text = "";
	for (let i = next(9); i >= 0; i--) {
		const pool = pools[next(pools.length)];
		text += String.fromCodePoint(pool[0] + next(pool[1]));
	}
	return text;
};
exports.normalize = () => {
	const results = [];
	for (let i = 0; i < 4000; i++) {
		const text = random();
		results[i] = [text, text.normalize("NFC"), text.normalize("NFD"), text.normalize("NFKC"), text.normalize("NFKD")];
	}
	return results;
};
exports.sigma = () => ["\u03a3", "A\u03a3", "A\u03a3 B", "A\u03a3B", "A.\u03a3", "A\u03a3.b", "\u03a3a", "\ud835\udca2\u03a3", "A\u03a3\ud835\udca2", "A\u0345\u03a3", "\u039f\u0394\u03a5\u03a3\u03a3\u0395\u03a5\u03a3"].map((text) => text.toLowerCase());
exports.cases = () => ["Stra\u00dfe", "\u0130I\u0131i", "\ufb01", "\u0149", "\u00ff\u0178", "\u00b5", "\u1fb3", "\ud801\udc28", "abc", "ABC\u1234", "\ud800a"].map((text) => [text.toUpperCase(), text.toLowerCase(), text.toLocaleUpperCase(), text.toLocaleLowerCase()]);
exports.compare = () => {
	const words = ["a", "A", "b", "B", "\u00e4", "z", "Z", "", "aa", "ab", "a b", "a-b", "a_b", "1", "10", "2", "resume", "r\u00e9sum\u00e9", "Resume", "\u00c4", "a\u0308", "zebra", "\u00e9", "e", "f", "_", "$", "(", "a1"];
	return words.map((one) => words.map((other) => one.localeCompare(other)));
};
exports.sorted = () => ["b", "a", "C", "A", "c", "B", "\u00e9", "e", "f", "1", "_", " "].sort((one, other) => one.localeCompare(other));
