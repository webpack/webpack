function guarded(stop, first, second) {
	if (stop) return true;
	if (first) console.log("first");
	if (second) console.log("second");
	return true;
}
console.log(guarded(true, true, true));
console.log(guarded(false, true, true));
