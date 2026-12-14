var events = [];
function test(value) { events.push(value); return value; }
for (var input = 0; input < 4; input++) {
	switch (test(input)) {
		case test(1): events.push("one"); break;
		default: events.push("default");
		case test(2): events.push("two"); break;
		case test(3): events.push("three");
	}
}
console.log(events.join("|"));
var value = 0;
outer: for (var index = 0; index < 3; index++) {
	switch (index) {
		case 0: value++; continue outer;
		case 1: value += 2; break outer;
	}
}
console.log(value, index);
