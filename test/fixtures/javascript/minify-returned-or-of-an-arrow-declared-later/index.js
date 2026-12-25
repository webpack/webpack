// An arrow declared after the `if` that returns first moves into the `return`:
// it needs parentheses as the right operand of `||`, or a conditional.
const log = [];
function plain(given) {
	if (given) return given;
	const fallback = () => "arrow";
	return fallback;
}
function reading(given, other) {
	if (given) return given;
	const fallback = () => other;
	return fallback;
}
const nested = (given) => {
	if (given) {
		return given;
	}
	let fallback = async (value) => value;
	return fallback;
};
function whole(given) {
	if (given) return given;
	const fallback = function () {
		return "function";
	};
	return fallback;
}
log.push(plain("given"), plain()(), reading("given", 1), reading(0, "other")());
log.push(nested("given"), typeof nested(), whole("given"), whole()());
console.log(log.join());
