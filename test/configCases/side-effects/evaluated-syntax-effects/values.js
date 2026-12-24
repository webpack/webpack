import { call } from "./state";

export const withGetter = {
	get value() {
		return call("getter");
	}
};
export const iterable = {
	[Symbol.iterator]() {
		call("iterator");
		return [][Symbol.iterator]();
	}
};
export const stringifies = {
	toString() {
		return call("converted");
	}
};
