function list(fn, arg) {
	return [
		{ init: function (x) { return fn(x); } },
		{ init: function (_) { return null; } },
		{ init: function (_) { return fn(arg); } }
	];
}
for (const item of list(Number, "3").concat(list(String, 7))) {
	console.log(item.init.length, JSON.stringify(item.init(42)));
}
