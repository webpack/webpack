var events = [];
var left = {
	valueOf() {
		events.push("left conversion");
		return 3;
	}
};
var right = {
	valueOf() {
		events.push("right conversion");
		return 4;
	}
};
function unread() {
	var local = left;
	local += right;
}
function returned() {
	var local = left;
	return (local *= right);
}
unread();
console.log(returned(), events.join(","));
function captured() {
	var local = left;
	local += { valueOf: () => (console.log(local === left), 1) };
}
captured();
function evaluated() {
	var local = 1;
	return (local *= eval("local + 1"));
}
console.log(evaluated());
function retained() {
	var local = left;
	local += right;
	return local;
}
console.log(retained());
function logical() {
	var local = false;
	local &&= console.log("unreachable");
}
logical();
globalThis.snapshotLeft = left;
globalThis.snapshotRight = right;
function globalUnread() {
	var local = snapshotLeft;
	local += snapshotRight;
}
function globalReturned() {
	var local = snapshotLeft;
	return (local *= snapshotRight);
}
globalUnread();
console.log(globalReturned(), events.join(","));
