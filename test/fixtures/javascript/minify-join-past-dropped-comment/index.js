function chosen(flag) {
	var kind;
	// The comment here prints nowhere.
	if (flag) {
		kind = "on"; /* nor this one */
	} else {
		kind = "off";
	}
	return kind;
}
function licensed(flag) {
	var kind;
	/*! a kept comment stays where it is */
	if (flag) {
		kind = "on";
	} else {
		kind = "off";
	}
	return kind;
}
console.log(chosen(1), chosen(0), licensed(1));
