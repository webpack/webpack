var log = [];
function print(level, format, values) {
	log.push([level, format].concat(values).join());
}
function warn(format) {
	for (
		var length = arguments.length, values = Array(length > 1 ? length - 1 : 0), i = 1;
		i < length;
		i++
	)
		values[i - 1] = arguments[i];
	print("warn", format, values);
}
function copied(format) {
	var values = [...arguments].slice(1);
	print("copied", format, values);
}
function all() {
	var values = [...arguments];
	print("all", values.length, values);
}
function set(format) {
	var values = [...arguments];
	print("set", (format = "changed"), values);
}
function own(arguments) {
	var values = [...arguments].slice(1);
	print("own", 0, values);
}
warn("a", 1, 2);
copied("b", 3, 4);
all(5, 6);
set("c", 7);
own([8, 9]);
warn("d");
copied("e");
all();
set();
own([]);
console.log(log.join("|"));
