function kind(name, event) {
	switch (name) {
		case "paste":
			return null;
		case "keypress":
			if (event.char) return event.char;
			return null;
		case "compositionend":
			return event.data;
		default:
			return null;
	}
}
function unknown(name, other) {
	switch (name) {
		case "paste":
			return null;
		case other:
			return 1;
		default:
			return null;
	}
}
console.log(
	kind("paste", {}),
	kind("keypress", { char: "a" }),
	kind("compositionend", { data: "d" }),
	kind("other", {}),
	unknown("paste", "paste"),
	unknown("x", "x"),
	unknown("y", "x")
);
