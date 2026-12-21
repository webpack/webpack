const seen = [];
function note(value) {
	seen.push(value);
	return { seen };
}
// The function folded into the value returned hides the name `passed` prints.
globalThis.folded = function (item) {
	return ((passed) => {
		const found = ((item) => passed)(note(item));
		return found.name;
	})(item);
};
// So does one moved there.
globalThis.moved = function (item) {
	return ((passed) => {
		const find = (item) => passed;
		return find(note(item)).name;
	})(item);
};
console.log(
	globalThis.folded({ name: "folded" }),
	globalThis.moved({ name: "moved" }),
	seen.length
);
