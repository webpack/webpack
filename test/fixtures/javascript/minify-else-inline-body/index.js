function notify() {
	const key = "log";
	if (console[key]) console.log("notify");
}
function update() {
	const key = "log";
	if (console[key]) {
		for (let i = 0; i < 2; i++) console.log(i);
	}
}
function run(a) {
	if (a) {
		for (let i = 0; i < 2; i++) console.log("loop");
	} else {
		notify();
	}
	if (a) {
		console.log("skip");
	} else {
		update();
	}
}
run(true);
run(false);
