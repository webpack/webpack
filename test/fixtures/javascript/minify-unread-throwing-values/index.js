const log = [];
const attempt = (name, run) => {
	try {
		run();
		log.push(name);
	} catch (error) {
		log.push(`${name}:${error.name}`);
	}
};
attempt("extends", () => {
	class Unread extends undefined {}
});
attempt("expression", () => {
	(class extends /a/ {});
});
attempt("arrow", () => {
	class Unread extends (() => {}) {}
});
attempt("dead zone", () => {
	value;
	let value = 1;
});
attempt("dead zone read", () => {
	log.push(value);
	let value = 1;
});
attempt("dead zone kept", () => {
	const kept = value;
	let value = 1;
	log.push(kept, value);
});
const convert = (value) => [value * 1, 1 * value, value / 1, value - 0].join();
attempt("number", () => {
	log.push(convert("2"), convert(-0), 1 / (log.length * 0 - 0));
});
attempt("bigint", () => {
	convert(BigInt(1));
});
attempt("choice", () => {
	log.length ? log == 1 : log != 1;
});
console.log(log.join());
