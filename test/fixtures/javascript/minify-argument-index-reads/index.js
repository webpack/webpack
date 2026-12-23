(function (first, second) {
	console.log([arguments[-0], arguments[1], arguments["01"], arguments[-1], arguments[1.5]].join(","));
})("a", "b");
(function (first, second) {
	console.log([arguments[0], arguments[1]].join(","));
})("a");
(function (first) {
	delete arguments[0];
	console.log([arguments[0]].join(","));
})("a");
(function (first) {
	{
		let first = "inner";
		console.log([arguments[0]].join(","), first);
	}
})("outer");
(function (first, first) {
	console.log([arguments[0], arguments[1]].join(","));
})("a", "b");
