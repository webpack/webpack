var events = [];
function defaulted(value = events.push("default")) {}
function destructured({ value }) {}
function rest(...values) {}
async function asynchronous(value) {}
function* generator(value) {}
defaulted();
destructured({
	get value() {
		events.push("get");
		return 1;
	}
});
rest(1, 2);
console.log(
	defaulted.length,
	destructured.length,
	rest.length,
	asynchronous.length,
	generator.length,
	events.join("|")
);
