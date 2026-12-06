const name = "a";
let counter = 0;
export function next() {
	return `${name}${++counter}`;
}
