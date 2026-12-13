function test() {
	return console.log("test");
}
function set(value = (() => test() ? target.mode = 1 : target.mode = 2)(), target) {
	return value;
}
console.log(set(3, {}));
try {
	set(undefined, {});
} catch (error) {
	console.log(error.name);
}
