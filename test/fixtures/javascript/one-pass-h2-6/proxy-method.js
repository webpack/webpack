console.method = new Proxy(function () {}, {
	apply: function (target, receiver, args) {
		console.record(
			"proxy-call",
			receiver === void 0,
			receiver === console,
			args.join("|")
		);
	}
});
