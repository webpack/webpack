var value = [], skip = false, left = false, right = false;
function run() {
	console.log("called");
	return true;
}
if (!(value instanceof Array) || skip) {
	value = null;
} else if (left || !(value && right)) {
	if (run()) value = null;
}
console.log(value);
