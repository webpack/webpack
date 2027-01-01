try {
	var x = NOT_DEFINED;
	var y = x;
	var ok = false;
} catch (e) {
	var yep = true;
	var ok = yep;
}

export { x, y, ok };
