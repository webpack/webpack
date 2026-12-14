function getKeys(object) {
	return object.keys({ 1: "x" });
}
console.log(getKeys({ keys() { return ["custom"]; } }).join(","));
const iterable = {
	[Symbol.iterator]() {
		return {
			next() {
				return { done: true };
			}
		};
	}
};
console.log([...iterable].length);
console.log({ async task() { return await 1; } }.task.name);
