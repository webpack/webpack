const log = console.log;
function make() {
	console.log = (value) => log("replaced", value);
	return { value: 1 };
}
const made = make();
console.log(made.value);
console.log = log;
