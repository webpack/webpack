var log = [];
function note(value) {
	log.push(String(value));
	return value;
}
function listed() {
	let held = note("held"),
		list = 1;
	held, (list = [held]);
	note(list);
}
function named() {
	var held = note("named"),
		other = [held];
	held, (other = held);
	note(other);
}
listed();
named();
console.log(log.join());
