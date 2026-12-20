var log = [];
var object = {
	valueOf() {
		log.push("valueOf");
		return 2;
	},
	toString() {
		log.push("toString");
		return "text";
	}
};
function size(value) {
	return "" + value + "px";
}
function call(read) {
	return "" + read() + "!";
}
function kept(value, other) {
	return [
		"" + value + other,
		"" + value + 1,
		"" + value + "",
		"" + (value + other) + "c",
		"" + (value ? 1 : 2) + "c"
	];
}
console.log(
	size(3),
	size(object),
	call(() => 4),
	kept(1, 2),
	kept(object, 1),
	log
);
