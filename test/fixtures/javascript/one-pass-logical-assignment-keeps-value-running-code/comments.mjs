function kept(value) {
	var fallback = 3;
	value ||= fallback;
	return /* ordinary retained named owner */ value;
}
console.log(kept(0), kept(1));
