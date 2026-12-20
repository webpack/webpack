function empty() {
	return "";
}
console.log((1 ? "abc" : 0).length, (0 || "de").length, (empty() || "x").length);
