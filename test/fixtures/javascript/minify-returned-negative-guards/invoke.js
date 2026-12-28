for (var decision of [false, true, 1, "yes"]) {
	accepted = decision;
	for (var callback of [null, false, function callback() {}]) {
		var receiver = {};
		console.log(Events.on.call(receiver, "key", callback, 1) === receiver, !!receiver._events);
	}
}
throws = true;
try { Events.on("key", function callback() {}, 1); } catch (error) { console.log(error.message); }
console.log(calls.join(","));
