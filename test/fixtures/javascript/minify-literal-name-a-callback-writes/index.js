var log = [];
function run(callback) {
	log.push("run");
	return callback();
}
function returned(value) {
	var held = { value: value };
	return (
		run(function () {
			held = "written";
		}),
		held
	);
}
function passed(value) {
	var held = [value];
	run(() => {
		held = "passed";
	}),
		log.push(held);
}
function tested(value) {
	var held = [value];
	if (
		(run(() => {
			held = null;
		}),
		held)
	)
		log.push("kept");
}
function member(value) {
	var held = { value: value };
	return run(() => {}), held;
}
passed(1);
tested(2);
console.log(returned(3), member(4).value, log.join());
