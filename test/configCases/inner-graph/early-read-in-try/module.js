try {
	const b = a;
	var c = b;
	const a = 42;
	var ok = false;
} catch (e) {
	var ok = true;
}

export { c, ok };
