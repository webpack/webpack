var log = [];
function test(value) {
	log.push("test");
	return value;
}
function set(target, flag) {
	if (test(flag)) target.mode = "on";
	else target.mode = "off";
	return target.mode;
}
function mapped(target, flag) {
	test(arguments) && flag ? (target.mode = 1) : (target.mode = 2);
	return target.mode;
}
var object = {
	set mode(value) {
		log.push("set " + value);
	}
};
console.log(set({}, 1), set({}, 0), set(object, 1), mapped({}, 1), log.join());
