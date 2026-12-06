const name = "b";
let counter = 10;
export function next() {
	return `${name}${++counter}`;
}
export const shorthand = { name, counter };
