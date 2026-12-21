(function (record) {
	return record.b;
})({ a: 1 })
	? console.log("wrong")
	: console.log("conditional");
((record) => record.b)({ a: 1 }) || console.log("logical");
(function () {
	console.log("prefix");
	return { a: 1 }.b;
})()
	? console.log("wrong")
	: console.log("prefixed");
(function (record) {
	return record.b;
})((console.log("argument"), { a: 1 })) || console.log("argument fallback");
