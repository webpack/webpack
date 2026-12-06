function identity(value) {
	return value;
}
let count = 0;
function invoke() {
	count += 1;
}
identity(invoke)();
console.log(count);
