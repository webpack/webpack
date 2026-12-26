// A function declaration called before a `const` it reads still throws there:
// `unsafe` takes one to run later only where no such call names it.
function attempt(run) {
	try {
		return run();
	} catch (error) {
		return error.name;
	}
}
(function () {
	say(attempt(read));
	const held = { value: "handed on" };
	function read() { return held.value; }
	say(read());
})();
(function () {
	try {
		say(read());
	} catch (error) {
		say(error.name);
	}
	const held = { value: "called" };
	function read() { return held.value; }
	say(read());
})();
(function () {
	const held = { value: "set before" };
	function read() { return held.value; }
	say(attempt(read), read());
})();
