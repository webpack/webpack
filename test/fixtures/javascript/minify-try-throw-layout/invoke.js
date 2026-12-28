var events = [];
for (const condition of [false, true]) {
	for (var mode = 0; mode < 3; mode++) {
		events.length = 0;
		try {
			console.log(tryExit(condition, function () {
				events.push("run");
				if (mode) throw new Error("run");
				return 7;
			}, function () { events.push("fail"); return new Error("fail"); }, function (value) {
				events.push(value);
				if (mode === 2 && value === "finally") throw new Error("finally");
			}));
		} catch (error) { console.log(error.message); }
		console.log(events.join(","));
	}
}
