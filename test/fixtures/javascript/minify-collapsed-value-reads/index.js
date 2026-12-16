var log = [];
function pick(options, make) {
	let made = make();
	let value = options.value;
	let flag = value ? 2 : value;
	const result = flag ? "flag" : made;
	return result;
}
function make() {
	log.push("made");
	return "made value";
}
log.push(pick({ value: 1 }, make), pick({ value: 0 }, make), pick({}, make));
console.log(log.join());
