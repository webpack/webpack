var log = [];
function note(value) {
	log.push(value);
	return value;
}
function block(flag) {
	if (!flag) {
		note("first");
		note("second");
	}
}
function testOnly(flag, other) {
	if (flag) {
		if (other.checked) {
			return;
		}
		let unused = 3;
	}
}
function sequence(flag) {
	if ((note("ran"), flag)) note("matched");
}
block(0);
block(1);
testOnly(1, {
	get checked() {
		log.push("checked");
		return false;
	}
});
sequence(0);
sequence(1);
console.log(log.join());
