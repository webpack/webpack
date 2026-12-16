function match(value) {
	switch (value) {
		case "bar":
			return "hit";
		default:
			return "miss";
	}
}
console.log(["bar", { toString() { throw Error(); } }].map(match));
