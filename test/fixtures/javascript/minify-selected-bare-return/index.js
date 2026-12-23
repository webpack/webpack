function choose(first, stop, second, last) {
	if (stop) return;
	if (first) {
		if (second) return;
	} else if (last) return;
	if (stop == second) return true;
	if (stop) first();
	if (second) last();
	return true;
}
console.log(choose(true, false, true, false));
console.log(choose(false, false, 1, () => console.log("skip")));
console.log(choose(false, false, false, true));
console.log(choose(true, false, false, false));
