var log = [];
function truncated() {
	var width = 1.5;
	const whole = (width |= 0);
	log.push(String(whole));
	return width;
}
function doubled() {
	var width = 1.5;
	const twice = (width *= 2);
	return String(twice) + width;
}
function unread() {
	var width = 1.5;
	const whole = (width |= 0);
	whole;
	return width;
}
function alone() {
	var width = 1.5;
	const whole = (width |= 0);
	return String(whole);
}
log.push(truncated(), doubled(), unread(), alone());
console.log(log.join("|"));

function shown(first, second) { return [first, second]; }
console.log("OBSNAME", shown.name);
console.log("OBSTEXT", shown.toString());
