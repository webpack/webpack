export const config = {};
export const list = [];
export const nothing = null;
export const calls = [];
export function call(name) {
	calls.push(name);
	return name;
}
