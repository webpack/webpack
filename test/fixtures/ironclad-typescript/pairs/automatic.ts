"use strict";

const hash = (text: string, seed: number = 7): number => {
	let value = seed;
	for (let i = 0; i < text.length; i++) {
		value = (value * 31 + text.charCodeAt(i)) | 0;
	}
	return value;
};
function repeated(text: string, times: number): string {
	let all = "";
	for (let i = 0; i < times; i++) all += text;
	return all;
}
const kept: string[] = [];
const loose = (value: any, deep?: { a: unknown }): number =>
	deep ? 1 : value.length;
class Box<T> {
	item: T;
	constructor(item: T) {
		this.item = item;
	}
}
const main = (): number => {
	kept.push(repeated("ab", 3));
	return hash(kept[0]) + loose("abc") + new Box<number>(4).item;
};

module.exports = { main };
