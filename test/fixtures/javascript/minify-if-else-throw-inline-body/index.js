function fail() {
	if (globalThis.debug) {
		console.log("debug");
		throw new Error("debug");
	} else {
		throw new Error("unexpected");
	}
}
function check() {
	if (globalThis.debug) {
		console.log("debug");
		throw new Error("debug");
	} else {
		throw new Error("check");
	}
}
function warn() {
	if (globalThis.debug) console.log("warn");
	else throw new Error("warn");
}
function run(enabled) {
	if (enabled) {
		fail();
	}
	if (enabled) {
		check();
	} else {
		console.log("skip");
	}
	if (enabled) {
		warn();
	}
	console.log("ok");
}
run(false);
run(false);
