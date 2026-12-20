try {
	var x = NOT_DEFINED;
	var y = x;
	var ok = false;
} catch (e) {
	var yep = true;
	var ok = yep;
}

try {
	const b = a;
	var c = b;
	const a = 42;
	var ok2 = false;
} catch (e) {
	var ok2 = true;
}

export { x, y, c, ok, ok2 };
