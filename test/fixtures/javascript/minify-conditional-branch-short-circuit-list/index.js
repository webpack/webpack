function run(useDefault, allErrors) {
	if (useDefault) {
		console.log("default");
	} else {
		console.log("start");
		if (!allErrors) console.log("guard");
		console.log("end");
	}
}
run(true, false);
run(false, false);
run(false, true);

function withExit(test, stop) {
	if (test) {
		console.log("first");
	} else {
		console.log("second");
		if (stop) return;
		console.log("third");
	}
	console.log("after");
}
withExit(false, true);
withExit(false, false);
