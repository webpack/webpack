var api = {};
var log = [];
function show(text) {
	log.push(text);
}
api.number = function (a) {
	const text = a + " " + 0;
	show(text);
};
api.prefix = function (a) {
	const text = "1n" + ("$" + a);
	show(text);
};
api.template = function (a) {
	const text = a + "a" + `x${a}2`;
	show(text);
};
api.returned = function (a, b) {
	b = a + "length" + 0;
	return b;
};
api.tested = function (a) {
	if (a + "a" + `x${a}2`);
	else log.push("never");
};
api.emptied = function (a, b) {
	return a + "" + `${b}y`;
};
api.converted = function (a, b) {
	return "" + a + `${b}y`;
};
api.counted = function (a) {
	0 + !(a && api.given(a));
	-!(a && api.given(a));
	0 + (0, !api.given(a));
};
api.given = function (a) {
	log.push("given");
	return a;
};
api.negated = function (a) {
	` ${!(api.number && a)}-${0}z`;
};
api.number(1);
api.prefix(2);
api.template(3);
api.tested(4);
log.push(api.returned(5));
var converted = {
	valueOf: function () {
		log.push("valueOf");
		return 6;
	},
	toString: function () {
		log.push("toString");
		return "seven";
	}
};
api.template(converted);
log.push(api.emptied(converted, converted));
log.push(api.converted(converted, converted));
api.negated(converted);
api.counted(converted);
console.log(log.join("|"));
