function attempt(run) {
	try {
		return run();
	} catch (error) {
		return "failed";
	}
}
console.log(attempt(function () { throw new Error("x"); }), attempt(function () { return "ok"; }));
