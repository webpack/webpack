var calls = [];
function events(name) {
	switch (name) {
		case "paste":
			return null;
		case "keypress":
			calls.push(name);
			break;
		default:
			return null;
	}
	return calls.length;
}
console.log(events("paste"), events("keypress"), events("x"), calls.join());
