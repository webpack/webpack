export { early };
let early = 1;
export let counter = 0;
export let length = 0;
export let callable = () => 1;
export let __proto__ = { proto: 1 };
let hidden = 1,
	visible = 2;
export { visible };

export function bump() {
	counter++;
	length += 1;
	early++;
	visible = hidden + visible;
	__proto__ = { proto: 2 };
}

export function replace() {
	callable = function () {};
}

export function snapshot() {
	return { counter, length };
}

export function protoSnapshot() {
	return { __proto__ };
}
