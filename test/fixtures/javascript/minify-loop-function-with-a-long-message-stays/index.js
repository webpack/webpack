// A function a loop calls stays where it is when it holds a long string, whose
// like stands beside it; a short one moves to the call.
const escapeText = (text) =>
	text.replace(/[<]/g, (match) => {
		if (match === "<") return "\\u003c";
		throw new Error(
			"escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync."
		);
	});
function escapeList(text) {
	return text.replace(/[&]/g, (match) => {
		if (match === "&") return "\\u0026";
		throw new Error(
			"escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync."
		);
	});
}
const render = (items) => {
	const out = [escapeText(items[0]), escapeText(items[1])];
	for (const item of items) {
		const shown = escapeList(item);
		out.push(shown, shown.length);
	}
	return out.join();
};
const count = (items) => {
	let total = 0;
	const sizeOf = (item) => {
		const size = item.length;
		if (size > 2) total += size;
		return size;
	};
	for (const item of items) console.log(sizeOf(item));
	return total;
};
console.log(render(["a<b", "c&d"]), count(["ab", "abc"]));
